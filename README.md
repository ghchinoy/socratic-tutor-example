# Socratic Live Tutor — Minimal Starter (`socratic-tutor-example`)

A clean, single-binary **Gemini Live (`gemini-live-1`)** starter repository designed for building your own personal voice tutor step-by-step with **Google Antigravity** and reusable Agent Skills.

Built around the **Three-Component System**:

1. **Technical (`tutor/`):** Go 1.27 + [`github.com/ghchinoy/livebridge`](https://github.com/ghchinoy/livebridge) (`v0.11.0`) — 24 kHz bidirectional audio, `ProactiveAudio`, `GoodbyePrompt` end-of-session checkpointing, zero-PII `SessionStats`, and `os.OpenRoot`-confined local tools.
2. **Environment (`web/` + `starters/`):** Embedded Lit 3 + [`@ghchinoy/lustrous-lit`](https://github.com/ghchinoy/lustrous-lit) (`v0.4.0`) UI with tree-shakeable icons, `role="log"` transcript, and clean separation between read-only repo templates (`starters/`) and your mutable personal data directory (`TUTOR_DATA_DIR`, default git-ignored `./.tutor/`).
3. **Didactic (`.agents/skills/`):** Verbatim Jane Street MIT [`socratic-tutor/SKILL.md`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) layered with a thin voice/tool `LIVE_ADAPTER.md` + a `live-tutor-bootstrap` initiation skill for Antigravity.

---

## Quickstart (60 Seconds)

**Prerequisites:** Go 1.27+, Node 22+, and a [Google AI Studio `GEMINI_API_KEY`](https://aistudio.google.com/) (or Vertex AI ADC).

```bash
cp .env.example .env
# Add your GEMINI_API_KEY to .env

cd web && npm install && cd ..
make run
# Open http://localhost:8095
```

Or run with your own isolated data directory:

```bash
TUTOR_DATA_DIR=~/.local/share/socratic-tutor ./start-tutor.sh
```

---

## Build Along with Antigravity (3 Prompts)

Open this repository in **Antigravity** — it automatically discovers `.agents/skills/live-tutor-bootstrap/SKILL.md`, `.agents/skills/socratic-tutor/`, and the bundled `livebridge` skill inside `web/node_modules/@ghchinoy/livebridge/.agents/skills/livebridge/SKILL.md`.

1. **Swap in your own subject:**
   > *"Correct me if I'm wrong about [your topic]… then create a clean starter reference at `starters/<my-topic>/concepts.md` and run `./start-tutor.sh -topic <my-topic>`."*
2. **Add Settings & 2,000+ Voice Discovery:**
   > *"Following `live-tutor-bootstrap`, add a Lustrous Settings side panel with global voice/language/thinking defaults persisted to `<data-dir>/config.json`, plus a Voice Discovery modal backed by `client.Voices.List` (`type=prebuilt`) and a cached WAV preview endpoint."*
3. **Add Multi-Topic Switching & >10m Rollover:**
   > *"Add `GET/POST /api/topics` with topic cards, voice-first `?intake=1` calibration for blank topics, and seamless >10-minute `SessionResumption` + `GoAway` rollover in `<tutor-app>`."*

---

## Workspace Layout

```text
.
├── .agents/skills/
│   ├── socratic-tutor/
│   │   ├── SKILL.md               # Verbatim upstream Jane Street Socratic Tutor (MIT)
│   │   └── LIVE_ADAPTER.md        # Voice pacing & local workspace tool rules
│   └── live-tutor-bootstrap/
│       └── SKILL.md               # Antigravity initiation & extension skill
├── starters/
│   └── ontologies/
│       └── concepts.md            # Read-only shipped starter topic (never mutated)
├── .tutor/                        # Git-ignored personal data dir (override: TUTOR_DATA_DIR)
│   └── topics/<slug>/             #   Seeded notes, state.json, progress.md
├── tutor/                         # Single-binary Go server + //go:embed webdist/
├── web/                           # Minimal Lit 3 + @ghchinoy/lustrous-lit v0.4.0 UI
├── Makefile
└── start-tutor.sh
```

## Development Commands

```bash
make run          # build frontend + launch http://localhost:8095
make dev          # Vite dev server (:5175) proxying /api and /ws to :8095
make build        # build webdist + verify Go binary compilation
make lint         # gofmt check, go vet, tsc --noEmit
make test         # go test -race -v ./...
make vulncheck    # govulncheck ./...
```

## Attribution

- Socratic tutoring methodology from Jane Street's [`socratic-tutor`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) skill (MIT License).
- Real-time voice switchboard and Lit controller powered by [`github.com/ghchinoy/livebridge`](https://github.com/ghchinoy/livebridge) (Apache-2.0).
- Accessible UI primitives powered by [`@ghchinoy/lustrous-lit`](https://github.com/ghchinoy/lustrous-lit) (Apache-2.0).
