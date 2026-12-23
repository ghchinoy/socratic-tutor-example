// Command socratic-tutor-example is a minimal, single-binary Gemini Live
// Socratic tutor demonstrating the Three-Component System:
//   - Technical:   gemini-live-1 + github.com/ghchinoy/livebridge v0.11.0
//   - Environment: Lit 3 + @ghchinoy/lustrous-lit v0.4.0 + starters/ vs TUTOR_DATA_DIR
//   - Didactic:    verbatim Jane Street MIT SKILL.md + thin LIVE_ADAPTER.md
package main

import (
	"bufio"
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"path"
	"path/filepath"
	"strings"
	"syscall"
	"time"

	"github.com/ghchinoy/livebridge"
)

const (
	skillRelPath         = ".agents/skills/socratic-tutor/SKILL.md"
	adapterRelPath       = ".agents/skills/socratic-tutor/LIVE_ADAPTER.md"
	defaultTutorModel    = livebridge.DefaultGeminiAPIModel
	defaultTutorVoice    = "Fola"
	defaultLanguageCode  = "en-US"
	defaultThinkingLevel = "MINIMAL"
)

func main() {
	workspace := flag.String("workspace", detectWorkspaceRoot(), "Repo workspace root containing .agents/skills/ and starters/")
	dataDirFlag := flag.String("data-dir", "", "Personal data directory (defaults to TUTOR_DATA_DIR or <workspace>/.tutor)")
	portFlag := flag.String("port", "", "HTTP listen port (defaults to PORT or 8095)")
	modelFlag := flag.String("model", "", "Gemini Live model override (defaults to gemini-live-1 on GEMINI_API_KEY)")
	voiceFlag := flag.String("voice", "", "Gemini Live voice name (defaults to TUTOR_VOICE or Fola)")
	topicFlag := flag.String("topic", "", "Active topic slug (defaults to ontologies)")
	flag.Parse()

	absWorkspace, err := filepath.Abs(*workspace)
	if err != nil {
		log.Fatal(err)
	}
	loadDotEnv(filepath.Join(absWorkspace, ".env"))
	loadDotEnv(filepath.Join(absWorkspace, "tutor", ".env"))

	dataDirRaw := firstNonEmpty(*dataDirFlag, os.Getenv("TUTOR_DATA_DIR"), filepath.Join(absWorkspace, stateDirName))
	absDataDir, err := filepath.Abs(expandHomeDir(dataDirRaw))
	if err != nil {
		log.Fatal(err)
	}
	if err := bootstrapDataDir(absWorkspace, absDataDir); err != nil {
		log.Fatalf("bootstrapping data dir %s: %v", absDataDir, err)
	}

	clients, backendLabel, err := newTutorClientPool()
	if err != nil {
		log.Fatal(err)
	}

	baseInstruction, err := loadSkillInstruction(absWorkspace)
	if err != nil {
		log.Fatalf("loading socratic-tutor skill: %v", err)
	}

	listenPort := firstNonEmpty(*portFlag, os.Getenv("PORT"), "8095")
	model := firstNonEmpty(*modelFlag, os.Getenv("GEMINI_LIVE_MODEL"), livebridge.DefaultModelFromEnvForBackend(clients.Backend()))
	voice := firstNonEmpty(*voiceFlag, os.Getenv("TUTOR_VOICE"), defaultTutorVoice)
	topicSlug, err := normalizeTopicSlug(firstNonEmpty(*topicFlag, os.Getenv("TUTOR_TOPIC"), defaultTopicSlug))
	if err != nil {
		log.Fatal(err)
	}

	store := newStateStore(absDataDir)
	mux := newTutorMux(clients, absDataDir, store, baseInstruction, model, voice, topicSlug, backendLabel)

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	addr := ":" + listenPort
	slog.Info("Socratic Live Tutor (starter) listening",
		"url", "http://localhost"+addr,
		"workspace", absWorkspace,
		"dataDir", absDataDir,
		"backend", backendLabel,
		"model", model,
		"voice", voice,
		"topic", topicSlug,
	)

	srv := livebridge.NewHTTPServer(addr, mux)
	srv.BaseContext = func(net.Listener) context.Context { return ctx }

	go func() {
		<-ctx.Done()
		stop()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		defer cancel()
		_ = srv.Shutdown(shutdownCtx)
	}()

	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatal(err)
	}
}

func newTutorClientPool() (*livebridge.ClientPool, string, error) {
	apiKey := firstNonEmpty(os.Getenv("GEMINI_API_KEY"), os.Getenv("GOOGLE_API_KEY"))
	if apiKey != "" && !strings.EqualFold(strings.TrimSpace(os.Getenv("GOOGLE_GENAI_USE_VERTEXAI")), "true") {
		return livebridge.NewGeminiAPIClientPool(apiKey, ""), "gemini-api-key", nil
	}
	pool, err := livebridge.NewClientPoolFromEnv()
	if err != nil {
		return nil, "", err
	}
	return pool, "vertex-ai", nil
}

func newTutorMux(
	connector livebridge.Connector,
	absDataDir string,
	store *stateStore,
	baseInstruction, model, voice, topicSlug, backendLabel string,
) *http.ServeMux {
	origins := livebridge.NewOriginPolicyFromEnv()
	mux := http.NewServeMux()
	topicDir := filepath.Join(absDataDir, topicsDirName, topicSlug)

	webFS, err := embeddedWebFS()
	if err != nil {
		panic(fmt.Sprintf("embedded webdist: %v", err))
	}
	precompressed, err := buildPrecompressedAssets(webFS)
	if err != nil {
		panic(fmt.Sprintf("precompress embedded webdist: %v", err))
	}
	indexAsset, ok := precompressed["index.html"]
	if !ok {
		panic("embedded index.html missing")
	}
	staticServer := http.FileServerFS(webFS)

	mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
		rel := strings.TrimPrefix(path.Clean(r.URL.Path), "/")
		if rel == "" || rel == "." {
			w.Header().Set("Cache-Control", "no-cache")
			servePrecompressedAsset(w, r, indexAsset, true)
			return
		}
		if info, err := fs.Stat(webFS, rel); err == nil && !info.IsDir() {
			if strings.HasPrefix(rel, "assets/") {
				w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
			}
			if asset, ok := precompressed[rel]; ok {
				checkETag := rel == "index.html"
				if checkETag {
					w.Header().Set("Cache-Control", "no-cache")
				}
				servePrecompressedAsset(w, r, asset, checkETag)
				return
			}
			staticServer.ServeHTTP(w, r)
			return
		}
		http.NotFound(w, r)
	})

	mux.HandleFunc("GET /api/info", origins.WithCORS(withGzip(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"model":   model,
			"voice":   voice,
			"topic":   topicSlug,
			"backend": backendLabel,
			"dataDir": absDataDir,
		})
	})))

	mux.HandleFunc("GET /api/state", origins.WithCORS(withGzip(func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(store.load(topicSlug))
	})))

	mux.HandleFunc("GET /api/docs", origins.WithCORS(withGzip(func(w http.ResponseWriter, _ *http.Request) {
		docs, err := listWorkspaceDocs(topicDir)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(docs)
	})))

	mux.HandleFunc("GET /api/doc", origins.WithCORS(withGzip(func(w http.ResponseWriter, r *http.Request) {
		cleanRel, err := cleanWorkspaceRelPath(r.URL.Query().Get("path"), false)
		if err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return
		}
		content, _, _, err := readBoundedFileInRoot(topicDir, cleanRel, maxReadBytes)
		if err != nil {
			http.Error(w, err.Error(), http.StatusNotFound)
			return
		}
		payload, err := json.Marshal(map[string]string{
			"path":    filepath.ToSlash(cleanRel),
			"content": content,
		})
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		etag := weakETag(payload)
		w.Header().Set("ETag", etag)
		if ifNoneMatchMatches(r.Header.Values("If-None-Match"), etag) {
			w.WriteHeader(http.StatusNotModified)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write(payload)
	})))

	mux.Handle("GET /ws/live", livebridge.NewDynamicHandler(livebridge.DynamicHandlerConfig{
		Connector:    connector,
		OriginPolicy: origins,
		ClientOverridePolicy: livebridge.ClientOverridePolicy{
			AllowSessionResumption: true,
			AllowThinking:          true,
		},
		Bridge: livebridge.BridgeConfig{
			EmitTurnComplete: true,
			GoodbyePrompt:    tutorGoodbyePrompt,
			Timings: livebridge.Timings{
				GoodbyeBackstop: tutorGoodbyeBackstop,
			},
		},
		Defaults: livebridge.SessionSpec{
			Mode:                     livebridge.ModeAudio,
			Model:                    model,
			VoiceName:                voice,
			LanguageCode:             defaultLanguageCode,
			ThinkingLevel:            defaultThinkingLevel,
			ProactiveAudio:           livebridge.Bool(true),
			ContextWindowCompression: livebridge.Bool(true),
			SessionResumption:        livebridge.Bool(true),
		},
		TransformSpec: func(_ *http.Request, spec livebridge.SessionSpec) (livebridge.SessionSpec, error) {
			st := store.load(topicSlug)
			docs, _ := listWorkspaceDocs(topicDir)
			names := make([]string, 0, len(docs))
			for _, d := range docs {
				names = append(names, d.Path)
			}
			var instr strings.Builder
			instr.WriteString(baseInstruction)
			fmt.Fprintf(&instr, "\n\nActive topic workspace: %s\nAvailable documents: %s\n", topicSlug, strings.Join(names, ", "))
			if prior := formatPriorContext(st); prior != "" {
				instr.WriteString(prior)
			}
			spec.SystemInstruction = instr.String()
			spec.WelcomeMessage = personalizedWelcome(topicSlug, st)
			return spec, nil
		},
		SessionSetup: func(_ context.Context, _ *http.Request, _ livebridge.SessionSpec) (livebridge.SessionHooks, error) {
			reg, err := buildTutorRegistry(topicDir, topicSlug, store)
			if err != nil {
				return livebridge.SessionHooks{}, err
			}
			return livebridge.SessionHooks{Registry: reg}, nil
		},
	}))

	return mux
}

func detectWorkspaceRoot() string {
	for _, c := range []string{".", ".."} {
		if _, err := os.Stat(filepath.Join(c, skillRelPath)); err == nil {
			return c
		}
	}
	return "."
}

func loadSkillInstruction(absWorkspace string) (string, error) {
	raw, err := os.ReadFile(filepath.Join(absWorkspace, skillRelPath))
	if err != nil {
		return "", err
	}
	combined := stripFrontmatter(string(raw))
	if adapterRaw, err := os.ReadFile(filepath.Join(absWorkspace, adapterRelPath)); err == nil {
		combined += "\n\n" + stripFrontmatter(string(adapterRaw))
	}
	return combined, nil
}

func stripFrontmatter(md string) string {
	trimmed := strings.TrimSpace(md)
	if !strings.HasPrefix(trimmed, "---") {
		return trimmed
	}
	if end := strings.Index(trimmed[3:], "\n---"); end >= 0 {
		return strings.TrimSpace(trimmed[3+end+4:])
	}
	return trimmed
}

func loadDotEnv(p string) {
	f, err := os.Open(p)
	if err != nil {
		return
	}
	defer func() { _ = f.Close() }()
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := strings.TrimSpace(sc.Text())
		if line == "" || strings.HasPrefix(line, "#") {
			continue
		}
		k, v, ok := strings.Cut(line, "=")
		if !ok {
			continue
		}
		k = strings.TrimSpace(k)
		v = strings.Trim(strings.TrimSpace(v), `"'`)
		if k != "" && os.Getenv(k) == "" {
			_ = os.Setenv(k, v)
		}
	}
}

func firstNonEmpty(vals ...string) string {
	for _, v := range vals {
		if s := strings.TrimSpace(v); s != "" {
			return s
		}
	}
	return ""
}
