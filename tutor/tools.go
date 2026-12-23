package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"

	"google.golang.org/genai"

	"github.com/ghchinoy/livebridge"
)

const (
	maxReadBytes       = 32 * 1024
	defaultTopicSlug   = "ontologies"
	topicsDirName      = "topics"
	startersDirName    = "starters"
	stateDirName       = ".tutor"
	stateFileName      = "state.json"
	maxSessionsHistory = 20

	tutorGoodbyeBackstop = 14 * time.Second
	tutorGoodbyePrompt   = `The learner clicked End Session to wrap up. Before saying goodbye:
1. Silently evaluate whether any subskill mastery levels (0-5) or focus flags changed; if so, call update_skill_map now.
2. If meaningful learning occurred, call record_session_checkpoint with a concise 1-2 sentence summary and next_focus.
3. After any tool calls finish, speak one brief, warm closing sentence and stop.`
)

var (
	topicSlugPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9_-]{0,48}$`)

	allowedDocExts = map[string]bool{
		".md": true, ".txt": true, ".ttl": true, ".owl": true,
		".rdf": true, ".jsonld": true, ".shacl": true, ".rq": true,
	}

	blockedWriteDirs = map[string]bool{
		".git": true, ".agents": true, ".tutor": true,
		"tutor": true, "web": true, "starters": true, "topics": true,
	}
)

type subskill struct {
	Name  string `json:"name"`
	Level int    `json:"level"`
	Focus bool   `json:"focus,omitempty"`
	Notes string `json:"notes,omitempty"`
}

type skillMapState struct {
	Topic     string     `json:"topic"`
	Overall   int        `json:"overall"`
	Subskills []subskill `json:"subskills"`
	UpdatedAt time.Time  `json:"updatedAt,omitempty"`
}

type sessionRecord struct {
	Timestamp    time.Time `json:"timestamp"`
	Summary      string    `json:"summary"`
	NextFocus    string    `json:"nextFocus,omitempty"`
	OverallAfter int       `json:"overallAfter"`
}

type topicState struct {
	TopicSlug      string          `json:"topicSlug"`
	SkillMap       skillMapState   `json:"skillMap"`
	Misconceptions []string        `json:"misconceptions,omitempty"`
	Sessions       []sessionRecord `json:"sessions"`
	UpdatedAt      time.Time       `json:"updatedAt,omitempty"`
}

type docEntry struct {
	Path      string    `json:"path"`
	Size      int64     `json:"size"`
	UpdatedAt time.Time `json:"updatedAt"`
}

// stateStore persists per-topic learning state atomically to
// <dataDir>/topics/<slug>/state.json.
// Lock ordering: always acquire writeMu before cacheMu to avoid deadlocks.
type stateStore struct {
	cacheMu sync.RWMutex
	writeMu sync.Mutex
	dataDir string
	cache   map[string]topicState
}

func newStateStore(absDataDir string) *stateStore {
	return &stateStore{
		dataDir: absDataDir,
		cache:   make(map[string]topicState),
	}
}

func (s *stateStore) statePath(slug string) string {
	return filepath.Join(s.dataDir, topicsDirName, slug, stateFileName)
}

func (s *stateStore) readFromDisk(slug string) topicState {
	st := topicState{TopicSlug: slug}
	if data, err := os.ReadFile(s.statePath(slug)); err == nil {
		_ = json.Unmarshal(data, &st)
		st.TopicSlug = slug
	}
	return st
}

func (s *stateStore) load(slug string) topicState {
	s.cacheMu.RLock()
	if st, ok := s.cache[slug]; ok {
		s.cacheMu.RUnlock()
		return cloneTopicState(st)
	}
	s.cacheMu.RUnlock()

	s.writeMu.Lock()
	defer s.writeMu.Unlock()

	s.cacheMu.RLock()
	if st, ok := s.cache[slug]; ok {
		s.cacheMu.RUnlock()
		return cloneTopicState(st)
	}
	s.cacheMu.RUnlock()

	st := s.readFromDisk(slug)

	s.cacheMu.Lock()
	s.cache[slug] = cloneTopicState(st)
	s.cacheMu.Unlock()
	return st
}

func (s *stateStore) update(slug string, fn func(*topicState) error) (topicState, error) {
	s.writeMu.Lock()
	defer s.writeMu.Unlock()

	s.cacheMu.RLock()
	st, ok := s.cache[slug]
	s.cacheMu.RUnlock()
	if ok {
		st = cloneTopicState(st)
	} else {
		st = s.readFromDisk(slug)
	}

	if err := fn(&st); err != nil {
		return topicState{}, err
	}
	st.UpdatedAt = time.Now().UTC()

	topicDir := filepath.Join(s.dataDir, topicsDirName, slug)
	if err := os.MkdirAll(topicDir, 0o755); err != nil {
		return topicState{}, err
	}
	data, err := json.MarshalIndent(st, "", "  ")
	if err != nil {
		return topicState{}, err
	}
	data = append(data, '\n')

	tmpFile, err := os.CreateTemp(topicDir, stateFileName+".tmp-*")
	if err != nil {
		return topicState{}, err
	}
	tmpPath := tmpFile.Name()
	cleanupTmp := true
	defer func() {
		if cleanupTmp {
			_ = os.Remove(tmpPath)
		}
	}()

	if _, err := tmpFile.Write(data); err != nil {
		_ = tmpFile.Close()
		return topicState{}, err
	}
	if err := tmpFile.Chmod(0o644); err != nil {
		_ = tmpFile.Close()
		return topicState{}, err
	}
	if err := tmpFile.Close(); err != nil {
		return topicState{}, err
	}

	target := s.statePath(slug)
	if err := os.Rename(tmpPath, target); err != nil {
		return topicState{}, err
	}
	cleanupTmp = false

	s.cacheMu.Lock()
	s.cache[slug] = cloneTopicState(st)
	s.cacheMu.Unlock()
	return st, nil
}

func cloneTopicState(st topicState) topicState {
	cp := st
	cp.SkillMap.Subskills = append([]subskill(nil), st.SkillMap.Subskills...)
	cp.Misconceptions = append([]string(nil), st.Misconceptions...)
	cp.Sessions = append([]sessionRecord(nil), st.Sessions...)
	return cp
}

func normalizeTopicSlug(raw string) (string, error) {
	slug := strings.ToLower(strings.TrimSpace(raw))
	if slug == "" {
		return defaultTopicSlug, nil
	}
	if !topicSlugPattern.MatchString(slug) {
		return "", fmt.Errorf("invalid topic slug %q", raw)
	}
	return slug, nil
}

// bootstrapDataDir seeds read-only starter topics from <workspace>/starters/
// into <dataDir>/topics/ without overwriting existing user-edited files.
func bootstrapDataDir(absWorkspace, absDataDir string) error {
	topicsRoot := filepath.Join(absDataDir, topicsDirName)
	if err := os.MkdirAll(topicsRoot, 0o755); err != nil {
		return err
	}
	startersRoot := filepath.Join(absWorkspace, startersDirName)
	entries, err := os.ReadDir(startersRoot)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return nil
		}
		return err
	}
	for _, entry := range entries {
		if !entry.IsDir() || !topicSlugPattern.MatchString(entry.Name()) {
			continue
		}
		destDir := filepath.Join(topicsRoot, entry.Name())
		if docs, err := listWorkspaceDocs(destDir); err == nil && len(docs) > 0 {
			continue
		}
		if err := copyStarterTopic(filepath.Join(startersRoot, entry.Name()), destDir); err != nil {
			return err
		}
	}
	return nil
}

func copyStarterTopic(srcDir, destDir string) error {
	if err := os.MkdirAll(destDir, 0o755); err != nil {
		return err
	}
	return filepath.WalkDir(srcDir, func(p string, d fs.DirEntry, walkErr error) error {
		if walkErr != nil || d.IsDir() {
			return nil
		}
		if !allowedDocExts[strings.ToLower(filepath.Ext(d.Name()))] {
			return nil
		}
		rel, err := filepath.Rel(srcDir, p)
		if err != nil || !filepath.IsLocal(rel) {
			return nil
		}
		if _, err := os.Stat(filepath.Join(destDir, rel)); err == nil {
			return nil
		}
		raw, err := os.ReadFile(p)
		if err != nil {
			return err
		}
		return writeFileInRoot(destDir, rel, raw, false)
	})
}

func expandHomeDir(p string) string {
	trimmed := strings.TrimSpace(p)
	if trimmed == "~" || strings.HasPrefix(trimmed, "~/") {
		if home, err := os.UserHomeDir(); err == nil && home != "" {
			if trimmed == "~" {
				return home
			}
			return filepath.Join(home, trimmed[2:])
		}
	}
	return trimmed
}

func formatPriorContext(st topicState) string {
	if len(st.SkillMap.Subskills) == 0 && len(st.Sessions) == 0 {
		return ""
	}
	var b strings.Builder
	b.WriteString("\n<prior_session_context>\n")
	fmt.Fprintf(&b, "Active topic: %s\n", st.TopicSlug)
	if len(st.SkillMap.Subskills) > 0 {
		fmt.Fprintf(&b, "Skill map (%s, overall %d%%):\n", st.SkillMap.Topic, st.SkillMap.Overall)
		for _, sk := range st.SkillMap.Subskills {
			focus := ""
			if sk.Focus {
				focus = " [focus]"
			}
			fmt.Fprintf(&b, "- %s: %d/5%s\n", sk.Name, sk.Level, focus)
		}
	}
	if len(st.Sessions) > 0 {
		last := st.Sessions[len(st.Sessions)-1]
		fmt.Fprintf(&b, "Last session (%s): %s\n", last.Timestamp.Format("2006-01-02"), last.Summary)
		if last.NextFocus != "" {
			fmt.Fprintf(&b, "Planned next focus: %s\n", last.NextFocus)
		}
	}
	b.WriteString("</prior_session_context>\n")
	return b.String()
}

func personalizedWelcome(slug string, st topicState) string {
	if len(st.Sessions) > 0 {
		last := st.Sessions[len(st.Sessions)-1]
		if last.NextFocus != "" {
			return fmt.Sprintf("Welcome back to %s! Last time we reached %d%% overall and planned to focus on %s. Ready to pick up right there?", slug, st.SkillMap.Overall, last.NextFocus)
		}
		return fmt.Sprintf("Welcome back to %s! Last time you reached %d%% overall. Ready to continue?", slug, st.SkillMap.Overall)
	}
	return fmt.Sprintf("Hi! I'm your Socratic tutor for %s. Want a quick answer from your notes, or should we start a diagnostic tutoring session?", slug)
}

func renderProgressMarkdown(st topicState) string {
	var b strings.Builder
	topic := st.SkillMap.Topic
	if topic == "" {
		topic = st.TopicSlug
	}
	fmt.Fprintf(&b, "# Progress & Skill Map: %s\n\n_Updated: %s_\n\n", topic, st.UpdatedAt.Format(time.RFC3339))
	if len(st.SkillMap.Subskills) > 0 {
		fmt.Fprintf(&b, "## Skill Map (%d%% overall)\n\n| Subskill | Level | Focus |\n| --- | --- | --- |\n", st.SkillMap.Overall)
		for _, sk := range st.SkillMap.Subskills {
			focus := ""
			if sk.Focus {
				focus = "Current"
			}
			fmt.Fprintf(&b, "| %s | %d/5 | %s |\n", sk.Name, sk.Level, focus)
		}
		b.WriteString("\n")
	}
	if len(st.Sessions) > 0 {
		b.WriteString("## Recent Sessions\n\n")
		for i := len(st.Sessions) - 1; i >= 0; i-- {
			s := st.Sessions[i]
			fmt.Fprintf(&b, "- **%s** (%d%%): %s", s.Timestamp.Format("2006-01-02"), s.OverallAfter, s.Summary)
			if s.NextFocus != "" {
				fmt.Fprintf(&b, " _Next: %s_", s.NextFocus)
			}
			b.WriteString("\n")
		}
	}
	return b.String()
}

func listWorkspaceDocs(absRoot string) ([]docEntry, error) {
	var docs []docEntry
	err := filepath.WalkDir(absRoot, func(p string, d fs.DirEntry, walkErr error) error {
		if walkErr != nil {
			return nil
		}
		if d.IsDir() {
			if p != absRoot && (strings.HasPrefix(d.Name(), ".") || blockedWriteDirs[strings.ToLower(d.Name())]) {
				return filepath.SkipDir
			}
			return nil
		}
		if strings.HasPrefix(d.Name(), ".") || !allowedDocExts[strings.ToLower(filepath.Ext(d.Name()))] {
			return nil
		}
		rel, err := filepath.Rel(absRoot, p)
		if err != nil {
			return nil
		}
		info, err := d.Info()
		if err != nil {
			return nil
		}
		docs = append(docs, docEntry{
			Path:      filepath.ToSlash(rel),
			Size:      info.Size(),
			UpdatedAt: info.ModTime().UTC(),
		})
		return nil
	})
	if err != nil && !errors.Is(err, os.ErrNotExist) {
		return nil, err
	}
	sort.Slice(docs, func(i, j int) bool { return docs[i].Path < docs[j].Path })
	return docs, nil
}

// buildTutorRegistry wires 6 os.OpenRoot-confined workspace & learning tools.
func buildTutorRegistry(topicRoot, topicSlug string, store *stateStore) (*livebridge.FuncRegistry, error) {
	absRoot, err := filepath.Abs(topicRoot)
	if err != nil {
		return nil, err
	}
	reg := livebridge.NewFuncRegistry()

	reg.Register(&genai.FunctionDeclaration{
		Name:        "list_documents",
		Description: "List study documents in the active topic workspace.",
		Parameters:  &genai.Schema{Type: genai.TypeObject},
	}, func(_ context.Context, _ map[string]any) (map[string]any, error) {
		docs, err := listWorkspaceDocs(absRoot)
		if err != nil {
			return nil, err
		}
		return map[string]any{"documents": docs, "count": len(docs)}, nil
	})

	reg.Register(&genai.FunctionDeclaration{
		Name:        "read_document",
		Description: "Read a workspace document by relative path (e.g. 'concepts.md').",
		Parameters: &genai.Schema{
			Type:       genai.TypeObject,
			Properties: map[string]*genai.Schema{"path": {Type: genai.TypeString}},
			Required:   []string{"path"},
		},
	}, func(_ context.Context, args map[string]any) (map[string]any, error) {
		cleanRel, err := cleanWorkspaceRelPath(asString(args["path"]), false)
		if err != nil {
			return nil, err
		}
		content, truncated, _, err := readBoundedFileInRoot(absRoot, cleanRel, maxReadBytes)
		if err != nil {
			return nil, err
		}
		return map[string]any{"path": filepath.ToSlash(cleanRel), "content": content, "truncated": truncated}, nil
	})

	reg.Register(&genai.FunctionDeclaration{
		Name:        "create_document",
		Description: "Create a new study note in the active topic workspace.",
		Parameters: &genai.Schema{
			Type: genai.TypeObject,
			Properties: map[string]*genai.Schema{
				"path":      {Type: genai.TypeString},
				"content":   {Type: genai.TypeString},
				"overwrite": {Type: genai.TypeBoolean},
			},
			Required: []string{"path", "content"},
		},
	}, func(_ context.Context, args map[string]any) (map[string]any, error) {
		cleanRel, err := cleanWorkspaceRelPath(asString(args["path"]), true)
		if err != nil {
			return nil, err
		}
		overwrite, _ := args["overwrite"].(bool)
		if err := writeFileInRoot(absRoot, cleanRel, []byte(asString(args["content"])), overwrite); err != nil {
			return nil, err
		}
		return map[string]any{"status": "created", "path": filepath.ToSlash(cleanRel)}, nil
	})

	reg.Register(&genai.FunctionDeclaration{
		Name:        "edit_document",
		Description: "Edit an existing study document (mode: 'replace', 'append', or 'overwrite').",
		Parameters: &genai.Schema{
			Type: genai.TypeObject,
			Properties: map[string]*genai.Schema{
				"path":        {Type: genai.TypeString},
				"mode":        {Type: genai.TypeString, Enum: []string{"replace", "append", "overwrite"}},
				"target":      {Type: genai.TypeString},
				"replacement": {Type: genai.TypeString},
				"content":     {Type: genai.TypeString},
			},
			Required: []string{"path", "mode"},
		},
	}, func(_ context.Context, args map[string]any) (map[string]any, error) {
		cleanRel, err := cleanWorkspaceRelPath(asString(args["path"]), true)
		if err != nil {
			return nil, err
		}
		mode := strings.ToLower(strings.TrimSpace(asString(args["mode"])))
		existing, _, _, err := readBoundedFileInRoot(absRoot, cleanRel, maxReadBytes)
		if err != nil {
			return nil, err
		}
		var updated string
		switch mode {
		case "replace":
			target := asString(args["target"])
			if target == "" || !strings.Contains(existing, target) {
				return nil, fmt.Errorf("target text not found in %q", filepath.ToSlash(cleanRel))
			}
			updated = strings.Replace(existing, target, asString(args["replacement"]), 1)
		case "append":
			addition := asString(args["content"])
			if addition == "" {
				addition = asString(args["replacement"])
			}
			if !strings.HasSuffix(existing, "\n") {
				existing += "\n"
			}
			updated = existing + addition
		case "overwrite":
			updated = asString(args["content"])
		default:
			return nil, fmt.Errorf("unsupported mode %q", mode)
		}
		if err := writeFileInRoot(absRoot, cleanRel, []byte(updated), true); err != nil {
			return nil, err
		}
		return map[string]any{"status": "edited", "path": filepath.ToSlash(cleanRel)}, nil
	})

	reg.Register(&genai.FunctionDeclaration{
		Name:        "update_skill_map",
		Description: "Update the learner's live 0-5 Skill Map in the sidebar and persist progress.md.",
		Parameters: &genai.Schema{
			Type: genai.TypeObject,
			Properties: map[string]*genai.Schema{
				"topic": {Type: genai.TypeString},
				"subskills": {
					Type: genai.TypeArray,
					Items: &genai.Schema{
						Type: genai.TypeObject,
						Properties: map[string]*genai.Schema{
							"name":  {Type: genai.TypeString},
							"level": {Type: genai.TypeInteger},
							"focus": {Type: genai.TypeBoolean},
							"notes": {Type: genai.TypeString},
						},
						Required: []string{"name", "level"},
					},
				},
			},
			Required: []string{"topic", "subskills"},
		},
	}, func(_ context.Context, args map[string]any) (map[string]any, error) {
		rawList, _ := args["subskills"].([]any)
		var parsed []subskill
		for _, item := range rawList {
			m, ok := item.(map[string]any)
			if !ok {
				continue
			}
			name := strings.TrimSpace(asString(m["name"]))
			if name == "" {
				continue
			}
			lvl := 0
			if f, ok := m["level"].(float64); ok {
				lvl = max(0, min(5, int(f)))
			}
			focus, _ := m["focus"].(bool)
			parsed = append(parsed, subskill{Name: name, Level: lvl, Focus: focus, Notes: strings.TrimSpace(asString(m["notes"]))})
		}
		updated, err := store.update(topicSlug, func(st *topicState) error {
			total := 0
			for _, sk := range parsed {
				total += sk.Level
			}
			overall := 0
			if len(parsed) > 0 {
				overall = (total * 100) / (len(parsed) * 5)
			}
			st.SkillMap = skillMapState{
				Topic:     strings.TrimSpace(asString(args["topic"])),
				Overall:   overall,
				Subskills: parsed,
				UpdatedAt: time.Now().UTC(),
			}
			return nil
		})
		if err != nil {
			return nil, err
		}
		_ = writeFileInRoot(absRoot, "progress.md", []byte(renderProgressMarkdown(updated)), true)
		return map[string]any{"status": "updated", "overall": updated.SkillMap.Overall}, nil
	})

	reg.Register(&genai.FunctionDeclaration{
		Name:        "record_session_checkpoint",
		Description: "Persist a concise session summary and next_focus for cross-session continuity.",
		Parameters: &genai.Schema{
			Type: genai.TypeObject,
			Properties: map[string]*genai.Schema{
				"summary":    {Type: genai.TypeString},
				"next_focus": {Type: genai.TypeString},
			},
			Required: []string{"summary"},
		},
	}, func(_ context.Context, args map[string]any) (map[string]any, error) {
		summary := strings.TrimSpace(asString(args["summary"]))
		if summary == "" {
			return nil, errors.New("summary is required")
		}
		nextFocus := strings.TrimSpace(asString(args["next_focus"]))
		updated, err := store.update(topicSlug, func(st *topicState) error {
			st.Sessions = append(st.Sessions, sessionRecord{
				Timestamp:    time.Now().UTC(),
				Summary:      summary,
				NextFocus:    nextFocus,
				OverallAfter: st.SkillMap.Overall,
			})
			if len(st.Sessions) > maxSessionsHistory {
				st.Sessions = st.Sessions[len(st.Sessions)-maxSessionsHistory:]
			}
			return nil
		})
		if err != nil {
			return nil, err
		}
		_ = writeFileInRoot(absRoot, "progress.md", []byte(renderProgressMarkdown(updated)), true)
		return map[string]any{"status": "saved", "next_focus": nextFocus}, nil
	})

	return reg, nil
}

func asString(v any) string {
	s, _ := v.(string)
	return s
}

func cleanWorkspaceRelPath(requested string, forWrite bool) (string, error) {
	trimmed := strings.TrimSpace(requested)
	if trimmed == "" {
		return "", errors.New("path is required")
	}
	if filepath.IsAbs(trimmed) || strings.HasPrefix(trimmed, "/") || strings.HasPrefix(trimmed, `\`) || filepath.VolumeName(trimmed) != "" {
		return "", fmt.Errorf("path %q escapes workspace root", requested)
	}
	clean := filepath.Clean(trimmed)
	if clean == "." || !filepath.IsLocal(clean) {
		return "", fmt.Errorf("path %q escapes workspace root", requested)
	}
	cleanSlash := filepath.ToSlash(clean)
	if strings.EqualFold(cleanSlash, stateFileName) {
		return "", fmt.Errorf("accessing %q is not permitted", cleanSlash)
	}
	for _, seg := range strings.Split(cleanSlash, "/") {
		if strings.HasPrefix(seg, ".") || blockedWriteDirs[strings.ToLower(seg)] {
			if forWrite {
				return "", fmt.Errorf("writing to %q is not permitted", cleanSlash)
			}
			return "", fmt.Errorf("reading %q is not permitted", cleanSlash)
		}
	}
	if !allowedDocExts[strings.ToLower(filepath.Ext(cleanSlash))] {
		return "", fmt.Errorf("unsupported document extension in %q", cleanSlash)
	}
	return clean, nil
}

func readBoundedFileInRoot(absRoot, cleanRel string, limit int64) (string, bool, int, error) {
	root, err := os.OpenRoot(absRoot)
	if err != nil {
		return "", false, 0, err
	}
	defer func() { _ = root.Close() }()

	f, err := root.Open(cleanRel)
	if err != nil {
		return "", false, 0, err
	}
	defer func() { _ = f.Close() }()

	data, err := io.ReadAll(io.LimitReader(f, limit+1))
	if err != nil {
		return "", false, 0, err
	}
	content := string(data)
	truncated := int64(len(data)) > limit
	if truncated {
		content = livebridge.TruncateRunes(content, int(limit)) + "\n...[truncated]"
	}
	return content, truncated, len(data), nil
}

func writeFileInRoot(absRoot, cleanRel string, data []byte, allowOverwrite bool) error {
	root, err := os.OpenRoot(absRoot)
	if err != nil {
		return err
	}
	defer func() { _ = root.Close() }()

	if !allowOverwrite {
		if _, err := root.Stat(cleanRel); err == nil {
			return fmt.Errorf("file %q already exists", filepath.ToSlash(cleanRel))
		}
	}
	if dir := filepath.Dir(cleanRel); dir != "." {
		if err := root.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	return root.WriteFile(cleanRel, data, 0o644)
}
