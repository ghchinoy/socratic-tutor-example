package main

import (
	"bytes"
	"compress/gzip"
	"context"
	"encoding/json"
	"errors"
	"io"
	"io/fs"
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

func newTestTutorMux(t *testing.T) *http.ServeMux {
	t.Helper()
	dataDir := t.TempDir()
	topicDir := filepath.Join(dataDir, topicsDirName, "ontologies")
	if err := os.MkdirAll(topicDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(topicDir, "concepts.md"), []byte("# Concepts\nOntologies define shared vocabularies and constraints.\n"), 0o644); err != nil {
		t.Fatal(err)
	}
	store := newStateStore(dataDir)
	return newTutorMux(&mockConnector{}, dataDir, store, "# Socratic Tutor", defaultTutorModel, defaultTutorVoice, "ontologies", "gemini-api-key")
}

func gunzipBytes(t *testing.T, compressed []byte) []byte {
	t.Helper()
	gr, err := gzip.NewReader(bytes.NewReader(compressed))
	if err != nil {
		t.Fatalf("gzip.NewReader: %v", err)
	}
	defer func() { _ = gr.Close() }()
	out, err := io.ReadAll(gr)
	if err != nil {
		t.Fatalf("gunzip read: %v", err)
	}
	return out
}

func hasVaryToken(h http.Header, token string) bool {
	for _, v := range h.Values("Vary") {
		for part := range strings.SplitSeq(v, ",") {
			if strings.EqualFold(strings.TrimSpace(part), token) {
				return true
			}
		}
	}
	return false
}

func TestAcceptsGzip(t *testing.T) {
	cases := []struct {
		name   string
		header string
		want   bool
	}{
		{name: "empty", header: "", want: false},
		{name: "gzip", header: "gzip", want: true},
		{name: "br and gzip", header: "br, gzip", want: true},
		{name: "gzip with positive q", header: "deflate, gzip;q=0.5", want: true},
		{name: "gzip q=0", header: "gzip;q=0", want: false},
		{name: "gzip q=0.000", header: "deflate, gzip;q=0.000", want: false},
		{name: "br only", header: "br, deflate", want: false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(http.MethodGet, "/", nil)
			if tc.header != "" {
				req.Header.Set("Accept-Encoding", tc.header)
			}
			if got := acceptsGzip(req); got != tc.want {
				t.Fatalf("acceptsGzip(%q) = %v, want %v", tc.header, got, tc.want)
			}
		})
	}
}

func TestStaticGzipAndWireSizes(t *testing.T) {
	mux := newTestTutorMux(t)
	webFS, err := embeddedWebFS()
	if err != nil {
		t.Fatalf("embeddedWebFS: %v", err)
	}

	var jsPath, cssPath, woffPath string
	err = fs.WalkDir(webFS, ".", func(p string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		switch {
		case strings.HasPrefix(p, "assets/") && strings.HasSuffix(p, ".js"):
			jsPath = "/" + p
		case strings.HasPrefix(p, "assets/") && strings.HasSuffix(p, ".css"):
			cssPath = "/" + p
		case strings.HasPrefix(p, "assets/") && strings.HasSuffix(p, ".woff2") && woffPath == "":
			woffPath = "/" + p
		}
		return nil
	})
	if err != nil {
		t.Fatalf("walk webFS: %v", err)
	}
	if jsPath == "" || cssPath == "" || woffPath == "" {
		t.Fatalf("missing embedded assets: js=%q css=%q woff=%q", jsPath, cssPath, woffPath)
	}

	// Verify static text assets (/, JS, CSS) with and without gzip.
	getRawAndGzip := func(urlPath string, wantCacheControl string) (rawBody, gzipBody []byte, respGzip *httptest.ResponseRecorder) {
		t.Helper()

		// Without Accept-Encoding.
		reqPlain := httptest.NewRequest(http.MethodGet, urlPath, nil)
		recPlain := httptest.NewRecorder()
		mux.ServeHTTP(recPlain, reqPlain)
		if recPlain.Code != http.StatusOK {
			t.Fatalf("GET %s (plain) status = %d, want 200", urlPath, recPlain.Code)
		}
		if ce := recPlain.Header().Get("Content-Encoding"); ce != "" {
			t.Fatalf("GET %s (plain) Content-Encoding = %q, want empty", urlPath, ce)
		}
		if !hasVaryToken(recPlain.Header(), "Accept-Encoding") {
			t.Fatalf("GET %s (plain) missing Vary: Accept-Encoding", urlPath)
		}
		if wantCacheControl != "" && recPlain.Header().Get("Cache-Control") != wantCacheControl {
			t.Fatalf("GET %s (plain) Cache-Control = %q, want %q", urlPath, recPlain.Header().Get("Cache-Control"), wantCacheControl)
		}

		// With Accept-Encoding: gzip;q=0 -> uncompressed.
		reqQ0 := httptest.NewRequest(http.MethodGet, urlPath, nil)
		reqQ0.Header.Set("Accept-Encoding", "gzip;q=0")
		recQ0 := httptest.NewRecorder()
		mux.ServeHTTP(recQ0, reqQ0)
		if ce := recQ0.Header().Get("Content-Encoding"); ce != "" {
			t.Fatalf("GET %s (gzip;q=0) Content-Encoding = %q, want empty", urlPath, ce)
		}
		if !bytes.Equal(recQ0.Body.Bytes(), recPlain.Body.Bytes()) {
			t.Fatalf("GET %s (gzip;q=0) body mismatch", urlPath)
		}

		// With Accept-Encoding: gzip -> compressed.
		reqGzip := httptest.NewRequest(http.MethodGet, urlPath, nil)
		reqGzip.Header.Set("Accept-Encoding", "gzip")
		recGzip := httptest.NewRecorder()
		mux.ServeHTTP(recGzip, reqGzip)
		if recGzip.Code != http.StatusOK {
			t.Fatalf("GET %s (gzip) status = %d, want 200", urlPath, recGzip.Code)
		}
		if ce := recGzip.Header().Get("Content-Encoding"); ce != "gzip" {
			t.Fatalf("GET %s (gzip) Content-Encoding = %q, want gzip", urlPath, ce)
		}
		if !hasVaryToken(recGzip.Header(), "Accept-Encoding") {
			t.Fatalf("GET %s (gzip) missing Vary: Accept-Encoding", urlPath)
		}
		if wantCacheControl != "" && recGzip.Header().Get("Cache-Control") != wantCacheControl {
			t.Fatalf("GET %s (gzip) Cache-Control = %q, want %q", urlPath, recGzip.Header().Get("Cache-Control"), wantCacheControl)
		}
		decompressed := gunzipBytes(t, recGzip.Body.Bytes())
		if !bytes.Equal(decompressed, recPlain.Body.Bytes()) {
			t.Fatalf("GET %s decompressed body does not match plain body", urlPath)
		}
		return recPlain.Body.Bytes(), recGzip.Body.Bytes(), recGzip
	}

	indexRaw, indexGzip, indexRec := getRawAndGzip("/", "no-cache")
	if etag := indexRec.Header().Get("ETag"); !strings.HasPrefix(etag, `W/"`) {
		t.Fatalf("GET / ETag = %q, want weak ETag W/\"...\"", etag)
	}
	jsRaw, jsGzip, _ := getRawAndGzip(jsPath, "public, max-age=31536000, immutable")
	cssRaw, cssGzip, _ := getRawAndGzip(cssPath, "public, max-age=31536000, immutable")

	rawBundle := len(jsRaw) + len(cssRaw)
	gzipBundle := len(jsGzip) + len(cssGzip)
	reduction := 100.0 * float64(rawBundle-gzipBundle) / float64(rawBundle)
	t.Logf("JS+CSS wire size: %d B raw -> %d B gzipped (%.1f%% reduction)", rawBundle, gzipBundle, reduction)
	t.Logf("index.html wire size: %d B raw -> %d B gzipped", len(indexRaw), len(indexGzip))
	if reduction < 70.0 {
		t.Fatalf("JS+CSS gzip reduction = %.1f%%, want >= 70%%", reduction)
	}
	if len(indexGzip) >= len(indexRaw) {
		t.Fatalf("index.html gzipped (%d B) not smaller than raw (%d B)", len(indexGzip), len(indexRaw))
	}

	// Verify .woff2 font is NOT gzipped even when Accept-Encoding: gzip is requested.
	reqWoff := httptest.NewRequest(http.MethodGet, woffPath, nil)
	reqWoff.Header.Set("Accept-Encoding", "gzip")
	recWoff := httptest.NewRecorder()
	mux.ServeHTTP(recWoff, reqWoff)
	if recWoff.Code != http.StatusOK {
		t.Fatalf("GET %s status = %d, want 200", woffPath, recWoff.Code)
	}
	if ce := recWoff.Header().Get("Content-Encoding"); ce != "" {
		t.Fatalf("GET %s Content-Encoding = %q, want empty for .woff2", woffPath, ce)
	}
	if cc := recWoff.Header().Get("Cache-Control"); cc != "public, max-age=31536000, immutable" {
		t.Fatalf("GET %s Cache-Control = %q, want immutable", woffPath, cc)
	}
	wantWoff, err := fs.ReadFile(webFS, strings.TrimPrefix(woffPath, "/"))
	if err != nil {
		t.Fatal(err)
	}
	if !bytes.Equal(recWoff.Body.Bytes(), wantWoff) {
		t.Fatalf("GET %s body mismatch", woffPath)
	}
}

func TestAPIGzipCompression(t *testing.T) {
	mux := newTestTutorMux(t)
	endpoints := []string{
		"/api/info",
		"/api/state",
		"/api/docs",
		"/api/doc?path=concepts.md",
	}

	for _, ep := range endpoints {
		t.Run(ep, func(t *testing.T) {
			// Plain request.
			reqPlain := httptest.NewRequest(http.MethodGet, ep, nil)
			recPlain := httptest.NewRecorder()
			mux.ServeHTTP(recPlain, reqPlain)
			if recPlain.Code != http.StatusOK {
				t.Fatalf("GET %s (plain) status = %d, want 200", ep, recPlain.Code)
			}
			if ce := recPlain.Header().Get("Content-Encoding"); ce != "" {
				t.Fatalf("GET %s (plain) Content-Encoding = %q, want empty", ep, ce)
			}
			if !hasVaryToken(recPlain.Header(), "Accept-Encoding") {
				t.Fatalf("GET %s (plain) missing Vary: Accept-Encoding", ep)
			}

			// gzip;q=0 request.
			reqQ0 := httptest.NewRequest(http.MethodGet, ep, nil)
			reqQ0.Header.Set("Accept-Encoding", "gzip;q=0")
			recQ0 := httptest.NewRecorder()
			mux.ServeHTTP(recQ0, reqQ0)
			if ce := recQ0.Header().Get("Content-Encoding"); ce != "" {
				t.Fatalf("GET %s (gzip;q=0) Content-Encoding = %q, want empty", ep, ce)
			}
			if !bytes.Equal(recQ0.Body.Bytes(), recPlain.Body.Bytes()) {
				t.Fatalf("GET %s (gzip;q=0) body mismatch", ep)
			}

			// gzip request.
			reqGzip := httptest.NewRequest(http.MethodGet, ep, nil)
			reqGzip.Header.Set("Accept-Encoding", "gzip")
			recGzip := httptest.NewRecorder()
			mux.ServeHTTP(recGzip, reqGzip)
			if recGzip.Code != http.StatusOK {
				t.Fatalf("GET %s (gzip) status = %d, want 200", ep, recGzip.Code)
			}
			if ce := recGzip.Header().Get("Content-Encoding"); ce != "gzip" {
				t.Fatalf("GET %s (gzip) Content-Encoding = %q, want gzip", ep, ce)
			}
			if !hasVaryToken(recGzip.Header(), "Accept-Encoding") {
				t.Fatalf("GET %s (gzip) missing Vary: Accept-Encoding", ep)
			}
			decompressed := gunzipBytes(t, recGzip.Body.Bytes())
			if !bytes.Equal(decompressed, recPlain.Body.Bytes()) {
				t.Fatalf("GET %s decompressed body mismatch:\ngot:  %s\nwant: %s", ep, decompressed, recPlain.Body.Bytes())
			}
			var decoded any
			if err := json.Unmarshal(decompressed, &decoded); err != nil {
				t.Fatalf("GET %s decompressed body is not valid JSON: %v", ep, err)
			}
		})
	}
}

func TestWeakETagConditionalRequests(t *testing.T) {
	mux := newTestTutorMux(t)

	for _, ep := range []string{"/", "/api/doc?path=concepts.md"} {
		t.Run(ep, func(t *testing.T) {
			req1 := httptest.NewRequest(http.MethodGet, ep, nil)
			req1.Header.Set("Accept-Encoding", "gzip")
			rec1 := httptest.NewRecorder()
			mux.ServeHTTP(rec1, req1)
			if rec1.Code != http.StatusOK {
				t.Fatalf("initial GET %s status = %d, want 200", ep, rec1.Code)
			}
			etag := rec1.Header().Get("ETag")
			if !strings.HasPrefix(etag, `W/"`) || !strings.HasSuffix(etag, `"`) {
				t.Fatalf("GET %s ETag = %q, want weak ETag W/\"...\"", ep, etag)
			}

			// Matching weak ETag -> 304 Not Modified.
			req304 := httptest.NewRequest(http.MethodGet, ep, nil)
			req304.Header.Set("Accept-Encoding", "gzip")
			req304.Header.Set("If-None-Match", etag)
			rec304 := httptest.NewRecorder()
			mux.ServeHTTP(rec304, req304)
			if rec304.Code != http.StatusNotModified {
				t.Fatalf("conditional GET %s status = %d, want 304", ep, rec304.Code)
			}
			if gotETag := rec304.Header().Get("ETag"); gotETag != etag {
				t.Fatalf("304 ETag = %q, want %q", gotETag, etag)
			}
			if !hasVaryToken(rec304.Header(), "Accept-Encoding") {
				t.Fatalf("304 missing Vary: Accept-Encoding")
			}
			if ce := rec304.Header().Get("Content-Encoding"); ce != "" {
				t.Fatalf("304 Content-Encoding = %q, want empty", ce)
			}
			if rec304.Body.Len() != 0 {
				t.Fatalf("304 body len = %d, want 0", rec304.Body.Len())
			}

			// Non-matching ETag -> 200 OK with body.
			reqMiss := httptest.NewRequest(http.MethodGet, ep, nil)
			reqMiss.Header.Set("Accept-Encoding", "gzip")
			reqMiss.Header.Set("If-None-Match", `W/"deadbeef"`)
			recMiss := httptest.NewRecorder()
			mux.ServeHTTP(recMiss, reqMiss)
			if recMiss.Code != http.StatusOK {
				t.Fatalf("non-matching GET %s status = %d, want 200", ep, recMiss.Code)
			}
			if recMiss.Body.Len() == 0 {
				t.Fatalf("non-matching GET %s returned empty body", ep)
			}
		})
	}
}
