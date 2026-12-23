# Socratic Live Tutor — Minimal Starter (`socratic-tutor-example`)

[![Open in Antigravity](https://img.shields.io/badge/Open%20in-Antigravity-4f46e5?style=for-the-badge)](https://ghchinoy.github.io/open-in-antigravity/?heading=Launch+Socratic+Live+Tutor+Starter&label=Open+in+Antigravity&context=https%3A%2F%2Fgithub.com%2Fghchinoy%2Fsocratic-tutor-example&prompt=Clone+this+repository%2C+read+.agents%2Fskills%2Flive-tutor-bootstrap%2FSKILL.md%2C+help+me+set+up+.env+with+my+GEMINI_API_KEY%2C+verify+make+build-fe+lint+test%2C+and+launch+.%2Fstart-tutor.sh+-topic+cognitive-biases)

A clean, single-binary **Gemini Live (`gemini-live-1`)** starter repository designed for building your own personal voice tutor step-by-step with **Google Antigravity** and reusable Agent Skills.

Built around the **Three-Component System**:

1. **Technical (`tutor/`):** Go 1.27 + [`github.com/ghchinoy/livebridge`](https://github.com/ghchinoy/livebridge) (`v0.11.0`) — 24 kHz bidirectional audio, `ProactiveAudio`, `GoodbyePrompt` end-of-session checkpointing, zero-PII `SessionStats`, `livebridge/auth.ServerGuard` (`127.0.0.1` loopback binding, `HostGuard`, one-time bootstrap cookie), and `os.OpenRoot`-confined local tools.
2. **Environment (`web/` + `starters/`):** Embedded Lit 3 + [`@ghchinoy/lustrous-lit`](https://github.com/ghchinoy/lustrous-lit) (`v0.5.0`) UI with tree-shakeable icons, `role="log"` transcript, and clean separation between read-only repo templates (`starters/`) and your mutable personal data directory (`TUTOR_DATA_DIR`, default git-ignored `./.tutor/`).
3. **Didactic (`.agents/skills/`):** Verbatim Jane Street MIT [`socratic-tutor/SKILL.md`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) layered with a thin voice/tool `LIVE_ADAPTER.md` + a `live-tutor-bootstrap` initiation skill for Antigravity.

---

## Quickstart (60 Seconds)

**Prerequisites:** Go 1.27+, Node 22+, and a [Google AI Studio `GEMINI_API_KEY`](https://aistudio.google.com/) (or Vertex AI ADC).

```bash
git clone https://github.com/ghchinoy/socratic-tutor-example.git
cd socratic-tutor-example

cp .env.example .env
# Add your GEMINI_API_KEY to .env

cd web && npm install && cd ..
make run
# Open the one-time loopback bootstrap URL printed in your terminal:
# http://127.0.0.1:8095/?bootstrap=<token>
```

> **Local security by default (`livebridge/auth.ServerGuard`):** The server binds to `127.0.0.1:<PORT>`, enforces `Host` header validation (`HostGuard`), and prints a one-time bootstrap URL on startup that sets an `HttpOnly` `SameSite=Strict` session cookie. Bare `http://localhost:8095` returns `401` until you open that startup link once per server run. For hosted deployments (Cloud Run / IAP / HMAC), see `.env.example` and [docs/architecture.md](docs/architecture.md).

Or run with your own isolated data directory:

```bash
# Launch with the approachable Cognitive Biases demo topic (default is ontologies):
./start-tutor.sh -topic cognitive-biases
# Or run with your own isolated data directory:
TUTOR_DATA_DIR=~/.local/share/socratic-tutor ./start-tutor.sh -topic cognitive-biases
```

---

## Launch Skills Directly in Antigravity

Click any badge below (powered by [`@ghchinoy/open-in-antigravity`](https://github.com/ghchinoy/open-in-antigravity)) to open a pre-filled prompt in **Google Antigravity** desktop or web — with an inline confirmation step and copyable `agy` CLI fallback:

| Workflow | Skill Used | One-Click Launch |
| --- | --- | --- |
| **Clone, Verify & Launch Demo** | `live-tutor-bootstrap` | [![Open in Antigravity](https://img.shields.io/badge/Open%20in-Antigravity-4f46e5)](https://ghchinoy.github.io/open-in-antigravity/?heading=Setup+%26+Launch+Starter&context=https%3A%2F%2Fgithub.com%2Fghchinoy%2Fsocratic-tutor-example&prompt=Clone+this+repository%2C+read+.agents%2Fskills%2Flive-tutor-bootstrap%2FSKILL.md%2C+check+prerequisites+%28Go+1.27%2B%2C+Node+22%2B%29%2C+run+make+build-fe+lint+test%2C+and+guide+me+to+launch+.%2Fstart-tutor.sh+-topic+cognitive-biases) |
| **Seed Your Own Starter Topic** | `seed-starter-topic` | [![Open in Antigravity](https://img.shields.io/badge/Seed%20Topic-in%20Antigravity-1d4ed8)](https://ghchinoy.github.io/open-in-antigravity/?heading=Seed+a+New+Socratic+Topic&context=https%3A%2F%2Fgithub.com%2Fghchinoy%2Fsocratic-tutor-example&prompt=Use+.agents%2Fskills%2Fseed-starter-topic%2FSKILL.md+to+help+me+create+a+new+Socratic-ready+starter+topic+under+starters%2F%3Cslug%3E%2Fconcepts.md.+Ask+me+what+subject+or+Wikipedia+URL+I+want+to+master+first.) |
| **Add Settings & 2,000+ Voice Discovery** | `live-tutor-bootstrap` + `livebridge` | [![Open in Antigravity](https://img.shields.io/badge/Add%20Voices-in%20Antigravity-137333)](https://ghchinoy.github.io/open-in-antigravity/?heading=Add+Settings+%26+Voice+Discovery&context=https%3A%2F%2Fgithub.com%2Fghchinoy%2Fsocratic-tutor-example&prompt=Read+.agents%2Fskills%2Flive-tutor-bootstrap%2FSKILL.md+and+web%2Fnode_modules%2F%40ghchinoy%2Flivebridge%2F.agents%2Fskills%2Flivebridge%2FSKILL.md%2C+then+add+a+Lustrous+Settings+side+panel+%28%3Cdata-dir%3E%2Fconfig.json%29+and+a+Discover+Voices+modal+backed+by+client.Voices.List+%28type%3Dprebuilt%29+with+cached+WAV+previews.) |
| **Add Graphviz Concept Carousel** | `live-tutor-bootstrap` | [![Open in Antigravity](https://img.shields.io/badge/Add%20Graphviz-in%20Antigravity-4f46e5)](https://ghchinoy.github.io/open-in-antigravity/?heading=Add+Visual+Graphviz+Concept+Carousel&context=https%3A%2F%2Fgithub.com%2Fghchinoy%2Fsocratic-tutor-example&prompt=Following+.agents%2Fskills%2Flive-tutor-bootstrap%2FSKILL.md%2C+add+an+os.OpenRoot-confined+render_concept_graph+Go+tool+using+graphviz-style+%28light+%26+dark+webp%29+and+display+generated+concept+diagrams+in+an+interactive+Lustrous+carousel+in+the+sidebar.) |

---

## Where to Go Next? (Ranked Easiest → Hardest)

Once the starter is running, use **Antigravity** (`.agents/skills/live-tutor-bootstrap/SKILL.md` + the bundled `livebridge` skill) to level up across all three pillars — starting with features from the live demo and progressing into open-ended extensions:

| Tier | Effort | Pillar | Challenge | How to Build It |
| --- | --- | --- | --- | --- |
| **1** | ★☆☆☆ | **Didactic** | **Your Own Subject & Rubric Tuning** | Calibrate a new topic via *"Correct me if I'm wrong…"* into `starters/<my-topic>/concepts.md`, launch with `./start-tutor.sh -topic <my-topic>`, and tailor pacing or domain drills in `LIVE_ADAPTER.md` (keeping `SKILL.md` verbatim). |
| **2** | ★★☆☆ | **Environment** | **Multi-Topic Switcher & In-UI Context Upload** | Add `GET/POST /api/topics` with topic cards, voice-first `?intake=1` calibration for blank topics, and a `+ Add Context` (`PUT /api/doc`) drawer so learners can paste/upload new notes mid-journey. |
| **3** | ★★☆☆ | **Environment + Technical** | **Settings Panel + 2,000+ Voice Discovery & Previews** | Add `<lustrous-side-panel>` for global & per-topic voice/language/thinking overrides (`config.json` ← `state.json`), a Discover Voices `<lustrous-modal>` backed by `client.Voices.List` (`type=["prebuilt"]`), and cached one-shot WAV previews. |
| **4** | ★★★☆ | **Didactic** | **Longitudinal Session History & Spaced Repetition** | Wire `livebridge v0.11.0`'s `SessionHooks.OnSessionEnd(SessionStats)` so abrupt exits (`Ctrl-C` / tab close) still log sessions; feed the last 3–5 summaries + mastery trajectory + per-subskill `lastReviewedAt` timestamps into `<prior_session_context>` for automated spaced review. |
| **5** | ★★★☆ | **Environment** | **Visual Knowledge Tools (Graphviz Concept Carousel)** | Add a `render_concept_graph` Go tool using [`graphviz-style`](https://github.com/ghchinoy/graphviz-style) (`theme/lustrous.gvpr`, light & dark `.webp`) so concept diagrams generated during the dialogue stream into an interactive carousel/lightbox alongside their `.dot` source. |
| **6** | ★★★☆ | **Technical** | **>10-Minute Rollover + Live Vision / Screen Share** | Handle `onGoAway` + `onSessionResumptionUpdate` on `LiveSessionController` to roll over past Gemini Live's 10-minute transport cap seamlessly, or wire `VisionCapture` so the tutor critiques diagrams or code on screen in real time. |
| **7** | ★★★★ | **Technical** | **Deploy Multi-User to Cloud Run + Managed Database** | Swap local `.tutor/` JSON files for Firestore or Cloud SQL (and Cloud Storage for notes/diagrams), add `livebridge/auth` (`auth.ServerGuard`, IAP or `TicketStore`), enable Cloud Run session affinity, and store `GEMINI_API_KEY` in Secret Manager. |

---

## Workspace Layout

```text
.
├── .agents/skills/
│   ├── socratic-tutor/
│   │   ├── SKILL.md               # Verbatim upstream Jane Street Socratic Tutor (MIT)
│   │   └── LIVE_ADAPTER.md        # Voice pacing & local workspace tool rules
│   ├── live-tutor-bootstrap/
│   │   └── SKILL.md               # Antigravity initiation & extension skill
│   └── seed-starter-topic/
│       └── SKILL.md               # Seed new starters/<slug>/concepts.md from Wikipedia/notes
├── starters/
│   ├── cognitive-biases/
│   │   └── concepts.md            # Accessible demo starter (survivorship, base rates, sunk cost)
│   └── ontologies/
│       └── concepts.md            # Technical starter (taxonomies, OWL vs. SHACL)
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
