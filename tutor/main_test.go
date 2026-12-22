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

	// Confined read succeeds.
	res := reg.Execute(context.Background(), "read_document", map[string]any{"path": "concepts.md"})
	if res["error"] != nil || !strings.Contains(asString(res["content"]), "# Ontologies") {
		t.Fatalf("read_document failed: res=%v", res)
	}

	// Path traversal and state.json reads are blocked.
	for _, bad := range []string{"../secrets.txt", "state.json", "/etc/passwd"} {
		if r := reg.Execute(context.Background(), "read_document", map[string]any{"path": bad}); r["error"] == nil {
			t.Fatalf("expected read_document(%q) to fail, got %v", bad, r)
		}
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
