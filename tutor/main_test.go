package main

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/gorilla/websocket"
	"google.golang.org/genai"

	"github.com/ghchinoy/livebridge"
)

func TestBootstrapAndToolConfinement(t *testing.T) {
	repoDir := t.TempDir()
	dataDir := t.TempDir()

	starterDir := filepath.Join(repoDir, startersDirName, "ontologies")
	if err := os.MkdirAll(starterDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(starterDir, "concepts.md"), []byte("# Ontologies\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := bootstrapDataDir(repoDir, dataDir); err != nil {
		t.Fatalf("bootstrapDataDir: %v", err)
	}

	topicDir := filepath.Join(dataDir, topicsDirName, "ontologies")
	store := newStateStore(dataDir)
	reg, err := buildTutorRegistry(topicDir, "ontologies", store)
	if err != nil {
		t.Fatalf("buildTutorRegistry: %v", err)
	}

	// Seed hidden, blocked, and non-document files inside topicDir to verify confinement.
	for rel, content := range map[string]string{
		".hidden/canary.txt": "hidden-canary",
		"state.json.tmp":     "tmp-state",
		".env.local":         "SECRET=1",
		".GIT/config":        "[core]",
		".canary.txt":        "dot-canary",
		"TUTOR/secret.md":    "# Blocked Dir",
	} {
		full := filepath.Join(topicDir, filepath.FromSlash(rel))
		if err := os.MkdirAll(filepath.Dir(full), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(full, []byte(content), 0o644); err != nil {
			t.Fatal(err)
		}
	}

	// Confined read succeeds.
	res := reg.Execute(context.Background(), "read_document", map[string]any{"path": "concepts.md"})
	if res["error"] != nil || !strings.Contains(asString(res["content"]), "# Ontologies") {
		t.Fatalf("read_document failed: res=%v", res)
	}

	// Path traversal, state files, dotfiles, dot-prefixed dirs, and blocked dirs are rejected on reads.
	for _, bad := range []string{
		"../secrets.txt",
		"state.json",
		"/etc/passwd",
		".hidden/canary.txt",
		"state.json.tmp",
		".env.local",
		".GIT/config",
		".canary.txt",
		"TUTOR/secret.md",
	} {
		if r := reg.Execute(context.Background(), "read_document", map[string]any{"path": bad}); r["error"] == nil {
			t.Fatalf("expected read_document(%q) to fail, got %v", bad, r)
		}
	}

	// Nested hidden directories, blocked directories (any depth/case), and disallowed extensions are rejected on writes.
	for _, bad := range []string{
		"notes/.hidden/note.md",
		"notes/tutor/note.md",
		"notes/TUTOR/note.md",
		".canary.md",
		"notes/data.json",
	} {
		if r := reg.Execute(context.Background(), "create_document", map[string]any{"path": bad, "content": "nope"}); r["error"] == nil {
			t.Fatalf("expected create_document(%q) to fail, got %v", bad, r)
		}
		if r := reg.Execute(context.Background(), "edit_document", map[string]any{"path": bad, "mode": "overwrite", "content": "nope"}); r["error"] == nil {
			t.Fatalf("expected edit_document(%q) to fail, got %v", bad, r)
		}
	}

	// Valid nested study documents can be created, read, and listed, while hidden/blocked files are excluded.
	if r := reg.Execute(context.Background(), "create_document", map[string]any{"path": "notes/study.md", "content": "# Study\n"}); r["error"] != nil {
		t.Fatalf("create_document(notes/study.md) failed: %v", r)
	}
	if r := reg.Execute(context.Background(), "read_document", map[string]any{"path": "notes/study.md"}); r["error"] != nil || !strings.Contains(asString(r["content"]), "# Study") {
		t.Fatalf("read_document(notes/study.md) failed: %v", r)
	}
	docs, err := listWorkspaceDocs(topicDir)
	if err != nil {
		t.Fatalf("listWorkspaceDocs: %v", err)
	}
	gotPaths := make([]string, 0, len(docs))
	for _, d := range docs {
		gotPaths = append(gotPaths, d.Path)
	}
	if strings.Join(gotPaths, ",") != "concepts.md,notes/study.md" {
		t.Fatalf("listWorkspaceDocs paths = %v, want [concepts.md notes/study.md]", gotPaths)
	}

	// Verify HTTP /api/doc rejects disallowed paths with HTTP 400 and allows valid study docs with HTTP 200.
	mux := newTutorMux(&mockConnector{}, dataDir, store, "# Socratic Tutor", defaultTutorModel, defaultTutorVoice, "ontologies", "gemini-api-key")
	srv := httptest.NewServer(mux)
	defer srv.Close()

	for _, bad := range []string{".hidden/canary.txt", "state.json.tmp", ".env.local", ".GIT/config", ".canary.txt", "TUTOR/secret.md", "state.json"} {
		resp, err := http.Get(srv.URL + "/api/doc?path=" + bad)
		if err != nil {
			t.Fatalf("GET /api/doc?path=%s: %v", bad, err)
		}
		_ = resp.Body.Close()
		if resp.StatusCode != http.StatusBadRequest {
			t.Fatalf("GET /api/doc?path=%s status = %d, want %d", bad, resp.StatusCode, http.StatusBadRequest)
		}
	}
	okResp, err := http.Get(srv.URL + "/api/doc?path=concepts.md")
	if err != nil {
		t.Fatalf("GET /api/doc?path=concepts.md: %v", err)
	}
	_ = okResp.Body.Close()
	if okResp.StatusCode != http.StatusOK {
		t.Fatalf("GET /api/doc?path=concepts.md status = %d, want %d", okResp.StatusCode, http.StatusOK)
	}

	// Skill map update persists to state.json and renders progress.md without mutating starters/.
	if r := reg.Execute(context.Background(), "update_skill_map", map[string]any{
		"topic": "Ontologies",
		"subskills": []any{
			map[string]any{"name": "OWL vs SHACL", "level": float64(4), "focus": true},
		},
	}); r["error"] != nil {
		t.Fatalf("update_skill_map failed: %v", r)
	}
	if st := store.load("ontologies"); st.SkillMap.Overall != 80 {
		t.Fatalf("overall = %d, want 80", st.SkillMap.Overall)
	}
	if _, err := os.Stat(filepath.Join(starterDir, "progress.md")); !os.IsNotExist(err) {
		t.Fatal("progress.md leaked into read-only starters/")
	}
}

type mockGoodbyeSession struct {
	mu            sync.Mutex
	inbound       chan *genai.LiveServerMessage
	gotGoodbye    bool
	toolResponses int
	closed        bool
}

func (m *mockGoodbyeSession) SendRealtimeInput(p genai.LiveSendRealtimeInputParameters) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.closed {
		return nil
	}
	if strings.Contains(p.Text, "End Session") && !m.gotGoodbye {
		m.gotGoodbye = true
		m.inbound <- &genai.LiveServerMessage{
			ToolCall: &genai.LiveServerToolCall{
				FunctionCalls: []*genai.FunctionCall{
					{
						ID:   "ckpt-1",
						Name: "record_session_checkpoint",
						Args: map[string]any{
							"summary":    "Reviewed taxonomy vs ontology.",
							"next_focus": "SHACL shapes",
						},
					},
				},
			},
		}
	}
	return nil
}

func (m *mockGoodbyeSession) SendToolResponse(p genai.LiveSendToolResponseParameters) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if m.closed {
		return nil
	}
	m.toolResponses += len(p.FunctionResponses)
	if m.toolResponses >= 1 {
		m.inbound <- &genai.LiveServerMessage{
			ServerContent: &genai.LiveServerContent{TurnComplete: true},
		}
	}
	return nil
}

func (m *mockGoodbyeSession) Receive() (*genai.LiveServerMessage, error) {
	msg, ok := <-m.inbound
	if !ok {
		return nil, io.EOF
	}
	return msg, nil
}

func (m *mockGoodbyeSession) Close() error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if !m.closed {
		m.closed = true
		close(m.inbound)
	}
	return nil
}

type mockConnector struct{ sess livebridge.Session }

func (c *mockConnector) Connect(_ context.Context, _, _ string, _ *genai.LiveConnectConfig) (livebridge.Session, error) {
	return c.sess, nil
}

func TestEndSessionGoodbyeCheckpoint(t *testing.T) {
	dataDir := t.TempDir()
	topicDir := filepath.Join(dataDir, topicsDirName, "ontologies")
	if err := os.MkdirAll(topicDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(topicDir, "concepts.md"), []byte("# Concepts\n"), 0o644); err != nil {
		t.Fatal(err)
	}

	store := newStateStore(dataDir)
	ch := make(chan *genai.LiveServerMessage, 4)
	ch <- &genai.LiveServerMessage{SetupComplete: &genai.LiveServerSetupComplete{}}
	sess := &mockGoodbyeSession{inbound: ch}

	mux := newTutorMux(&mockConnector{sess: sess}, dataDir, store, "# Socratic Tutor", defaultTutorModel, defaultTutorVoice, "ontologies", "gemini-api-key")
	srv := httptest.NewServer(mux)
	defer srv.Close()

	// Verify /api/info reports gemini-live-1.
	resp, err := http.Get(srv.URL + "/api/info")
	if err != nil {
		t.Fatal(err)
	}
	defer func() { _ = resp.Body.Close() }()
	var info map[string]string
	if err := json.NewDecoder(resp.Body).Decode(&info); err != nil {
		t.Fatal(err)
	}
	if info["model"] != livebridge.ModelGeminiLive1 {
		t.Fatalf("/api/info model = %q, want %q", info["model"], livebridge.ModelGeminiLive1)
	}

	// Connect WS and send control:terminate -> goodbye tool call persists checkpoint.
	wsURL := "ws" + strings.TrimPrefix(srv.URL, "http") + "/ws/live"
	ws, _, err := websocket.DefaultDialer.Dial(wsURL, nil)
	if err != nil {
		t.Fatalf("dial: %v", err)
	}
	defer func() { _ = ws.Close() }()
	_ = ws.WriteJSON(map[string]any{})
	_ = ws.WriteJSON(map[string]any{"type": "control", "action": "terminate"})

	_ = ws.SetReadDeadline(time.Now().Add(5 * time.Second))
	var cleanClose bool
	for {
		if _, _, err := ws.ReadMessage(); err != nil {
			var ce *websocket.CloseError
			if errors.As(err, &ce) && ce.Code == websocket.CloseNormalClosure {
				cleanClose = true
			}
			break
		}
	}
	if !sess.gotGoodbye || !cleanClose {
		t.Fatalf("gotGoodbye=%v cleanClose=%v, want both true", sess.gotGoodbye, cleanClose)
	}
	if st := store.load("ontologies"); len(st.Sessions) != 1 || st.Sessions[0].NextFocus != "SHACL shapes" {
		t.Fatalf("persisted sessions = %+v", st.Sessions)
	}
}

func TestStateStoreLoadUnblockedDuringUpdate(t *testing.T) {
	store := newStateStore(t.TempDir())
	const slug = "ontologies"

	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap = skillMapState{
			Topic:   "Ontologies",
			Overall: 40,
			Subskills: []subskill{
				{Name: "RDF", Level: 2},
			},
		}
		return nil
	}); err != nil {
		t.Fatalf("seed update: %v", err)
	}

	inUpdate := make(chan struct{})
	releaseUpdate := make(chan struct{})
	updateDone := make(chan error, 1)

	go func() {
		_, err := store.update(slug, func(st *topicState) error {
			// Mutate slices in place while update is in flight; readers must not observe this.
			st.SkillMap.Overall = 95
			st.SkillMap.Subskills[0].Level = 5
			close(inUpdate)
			<-releaseUpdate
			return nil
		})
		updateDone <- err
	}()

	<-inUpdate

	loadDone := make(chan topicState, 1)
	go func() {
		loadDone <- store.load(slug)
	}()

	select {
	case st := <-loadDone:
		if st.SkillMap.Overall != 40 || len(st.SkillMap.Subskills) != 1 || st.SkillMap.Subskills[0].Level != 2 {
			t.Fatalf("cached load observed partial mutation: %+v", st.SkillMap)
		}
	case <-time.After(2 * time.Second):
		close(releaseUpdate)
		t.Fatal("cached load() blocked while update() was in progress")
	}

	close(releaseUpdate)
	if err := <-updateDone; err != nil {
		t.Fatalf("update failed: %v", err)
	}
	if st := store.load(slug); st.SkillMap.Overall != 95 || st.SkillMap.Subskills[0].Level != 5 {
		t.Fatalf("post-update load = %+v, want overall=95 level=5", st.SkillMap)
	}
}

func TestStateStoreConcurrentLoadAndUpdate(t *testing.T) {
	dataDir := t.TempDir()
	store := newStateStore(dataDir)
	const slug = "ontologies"

	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap = skillMapState{
			Topic:     "Ontologies",
			Subskills: []subskill{{Name: "OWL", Level: 1}},
		}
		return nil
	}); err != nil {
		t.Fatalf("seed update: %v", err)
	}

	const writers = 4
	const updatesPerWriter = 15
	const readers = 8

	var writeWG sync.WaitGroup
	var readWG sync.WaitGroup
	stopReaders := make(chan struct{})

	for r := 0; r < readers; r++ {
		readWG.Add(1)
		go func() {
			defer readWG.Done()
			for {
				select {
				case <-stopReaders:
					return
				default:
				}
				st := store.load(slug)
				if st.TopicSlug != slug {
					t.Errorf("unexpected TopicSlug %q", st.TopicSlug)
					return
				}
				// Mutate returned copy to verify callers cannot alias cache internals.
				if len(st.SkillMap.Subskills) > 0 {
					st.SkillMap.Subskills[0].Name = "mutated-by-reader"
				}
			}
		}()
	}

	for w := 0; w < writers; w++ {
		writeWG.Add(1)
		go func() {
			defer writeWG.Done()
			for i := 0; i < updatesPerWriter; i++ {
				if _, err := store.update(slug, func(st *topicState) error {
					st.SkillMap.Overall++
					st.Misconceptions = append(st.Misconceptions, "m")
					return nil
				}); err != nil {
					t.Errorf("update failed: %v", err)
					return
				}
			}
		}()
	}

	writeWG.Wait()
	close(stopReaders)
	readWG.Wait()

	wantUpdates := writers * updatesPerWriter
	got := store.load(slug)
	if got.SkillMap.Overall != wantUpdates {
		t.Fatalf("final overall = %d, want %d", got.SkillMap.Overall, wantUpdates)
	}
	if len(got.Misconceptions) != wantUpdates {
		t.Fatalf("final misconceptions len = %d, want %d", len(got.Misconceptions), wantUpdates)
	}
	if got.SkillMap.Subskills[0].Name != "OWL" {
		t.Fatalf("subskill name corrupted by reader: %q", got.SkillMap.Subskills[0].Name)
	}

	// Reload from a fresh store to verify disk matches cache.
	fresh := newStateStore(dataDir).load(slug)
	if fresh.SkillMap.Overall != wantUpdates || len(fresh.Misconceptions) != wantUpdates {
		t.Fatalf("disk state mismatch: got overall=%d misconceptions=%d, want %d", fresh.SkillMap.Overall, len(fresh.Misconceptions), wantUpdates)
	}
}

func TestStateStoreColdCacheRace(t *testing.T) {
	const slug = "ontologies"

	for iter := 0; iter < 20; iter++ {
		dataDir := t.TempDir()
		seed := newStateStore(dataDir)
		if _, err := seed.update(slug, func(st *topicState) error {
			st.SkillMap = skillMapState{Topic: "Ontologies", Overall: 10}
			return nil
		}); err != nil {
			t.Fatalf("seed update: %v", err)
		}

		// Fresh store with cold cache.
		store := newStateStore(dataDir)
		start := make(chan struct{})
		var wg sync.WaitGroup

		for r := 0; r < 8; r++ {
			wg.Add(1)
			go func() {
				defer wg.Done()
				<-start
				st := store.load(slug)
				if st.SkillMap.Overall != 10 && st.SkillMap.Overall != 20 {
					t.Errorf("unexpected overall %d", st.SkillMap.Overall)
				}
			}()
		}

		wg.Add(1)
		go func() {
			defer wg.Done()
			<-start
			if _, err := store.update(slug, func(st *topicState) error {
				st.SkillMap.Overall = 20
				return nil
			}); err != nil {
				t.Errorf("update failed: %v", err)
			}
		}()

		close(start)
		wg.Wait()

		// A stale cold disk read must never overwrite the newer state written by update().
		if got := store.load(slug); got.SkillMap.Overall != 20 {
			t.Fatalf("iter %d: cached overall = %d, want 20 (stale cold read overwrote update)", iter, got.SkillMap.Overall)
		}
	}
}

func TestStateStoreUpdateRollback(t *testing.T) {
	dataDir := t.TempDir()
	store := newStateStore(dataDir)
	const slug = "ontologies"

	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap = skillMapState{
			Topic:   "Ontologies",
			Overall: 50,
			Subskills: []subskill{
				{Name: "SHACL", Level: 3},
			},
		}
		st.Misconceptions = []string{"initial"}
		st.Sessions = []sessionRecord{{Summary: "s1", OverallAfter: 50}}
		return nil
	}); err != nil {
		t.Fatalf("seed update: %v", err)
	}

	// Verify file permissions are 0o644.
	info, err := os.Stat(store.statePath(slug))
	if err != nil {
		t.Fatalf("stat state.json: %v", err)
	}
	if perm := info.Mode().Perm(); perm != 0o644 {
		t.Fatalf("state.json perm = %o, want 644", perm)
	}

	// 1. Callback returns an error after mutating slices in place: cache and disk must remain unchanged.
	sentinel := errors.New("boom")
	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap.Overall = 99
		st.SkillMap.Subskills[0].Level = 5
		st.Misconceptions[0] = "corrupted"
		st.Sessions[0].Summary = "corrupted"
		return sentinel
	}); !errors.Is(err, sentinel) {
		t.Fatalf("expected sentinel error, got %v", err)
	}
	got := store.load(slug)
	if got.SkillMap.Overall != 50 || got.SkillMap.Subskills[0].Level != 3 || got.Misconceptions[0] != "initial" || got.Sessions[0].Summary != "s1" {
		t.Fatalf("cache mutated after failed callback: %+v", got)
	}

	// 2. Disk rename failure: replace state.json with a non-empty directory so os.Rename fails.
	statePath := store.statePath(slug)
	if err := os.Remove(statePath); err != nil {
		t.Fatalf("remove state.json: %v", err)
	}
	if err := os.Mkdir(statePath, 0o755); err != nil {
		t.Fatalf("mkdir at state.json: %v", err)
	}
	if err := os.WriteFile(filepath.Join(statePath, "blocker"), []byte("x"), 0o644); err != nil {
		t.Fatalf("write blocker: %v", err)
	}

	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap.Overall = 88
		return nil
	}); err == nil {
		t.Fatal("expected update to fail when state.json is a non-empty directory")
	}

	// Cache must still hold the previous committed state.
	if got := store.load(slug); got.SkillMap.Overall != 50 {
		t.Fatalf("cache updated despite failed rename: overall=%d, want 50", got.SkillMap.Overall)
	}

	// No temporary files should be left behind in the topic directory.
	topicDir := filepath.Join(dataDir, topicsDirName, slug)
	entries, err := os.ReadDir(topicDir)
	if err != nil {
		t.Fatalf("readdir topicDir: %v", err)
	}
	for _, e := range entries {
		if strings.HasPrefix(e.Name(), stateFileName+".tmp") {
			t.Fatalf("leaked temp file: %s", e.Name())
		}
	}
}

func BenchmarkStateStoreConcurrentLoadDuringUpdate(b *testing.B) {
	store := newStateStore(b.TempDir())
	const slug = "ontologies"

	if _, err := store.update(slug, func(st *topicState) error {
		st.SkillMap = skillMapState{
			Topic:   "Ontologies",
			Overall: 60,
			Subskills: []subskill{
				{Name: "OWL vs SHACL", Level: 3, Focus: true},
			},
		}
		return nil
	}); err != nil {
		b.Fatalf("seed update: %v", err)
	}
	// Warm the cache.
	_ = store.load(slug)

	stop := make(chan struct{})
	started := make(chan struct{})
	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		first := true
		for i := 0; ; i++ {
			select {
			case <-stop:
				return
			default:
			}
			_, err := store.update(slug, func(st *topicState) error {
				st.SkillMap.Overall = i % 101
				return nil
			})
			if err != nil {
				return
			}
			if first {
				first = false
				close(started)
			}
		}
	}()

	<-started
	b.ResetTimer()
	b.RunParallel(func(pb *testing.PB) {
		for pb.Next() {
			_ = store.load(slug)
		}
	})
	b.StopTimer()
	close(stop)
	wg.Wait()
}
