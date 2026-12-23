# Architecture, Minimalism Boundaries & Decisions (`socratic-tutor-example`)

`socratic-tutor-example` is intentionally designed as a **minimal, readable, single-binary starter** for building a personal **Gemini Live (`gemini-live-1`)** Socratic voice tutor with **Google Antigravity** and reusable Agent Skills.

Every change to this repository should preserve a clear educational signal: a developer should be able to read `tutor/main.go`, `tutor/tools.go`, and `web/src/tutor-app.ts` in 15 minutes and understand the entire Three-Component loop.

---

## The Three-Component System

1. **Technical (`tutor/`):** Single Go 1.27 binary wrapping [`github.com/ghchinoy/livebridge`](https://github.com/ghchinoy/livebridge) (`v0.11.0`) for full-duplex 24 kHz PCM audio, `ProactiveAudio`, `SessionResumption`, `GoodbyePrompt` end-of-session checkpointing, and local workspace tools.
2. **Environment (`web/` + `starters/`):** Embedded Lit 3 + [`@ghchinoy/lustrous-lit`](https://www.npmjs.com/package/@ghchinoy/lustrous-lit) (`v0.4.0`) UI compiled into `tutor/webdist/` via `//go:embed`. Read-only curriculum templates live in `starters/<slug>/`; mutable user state and edited notes live in `TUTOR_DATA_DIR` (default git-ignored `./.tutor/`).
3. **Didactic (`.agents/skills/`):** Verbatim MIT-licensed Jane Street [`socratic-tutor/SKILL.md`](https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md) layered with a thin voice/tool `LIVE_ADAPTER.md`, plus Antigravity initiation skills (`live-tutor-bootstrap`, `seed-starter-topic`).

---

## Non-Negotiable Invariants

- **Server-owned prompt & tool assembly:** `livebridge.ClientOverridePolicy` never allows browser clients to override `SystemInstruction` or `ToolCalling`.
- **Confined local file tools:** Every document read/write validates paths via `filepath.IsLocal` + extension allowlists, blocks raw edits to `state.json`, bounds reads via `io.LimitReader`, and runs inside Go's `os.OpenRoot` so symlinks cannot escape the active topic workspace.
- **Zero-dependency simplicity:** Avoid introducing heavyweight middleware, external databases, or build-time ceremony into the core starter unless it fixes a genuine correctness, security, or accessibility defect with low surface area.
- **Strict Lustrous & WCAG 2.2 AA hygiene:** Use `--lustrous-*` CSS tokens, zero inline `style="..."` CSP violations, explicitly registered icons in `web/src/icons.ts`, and semantic landmarks/labels.

---

## Architectural Decisions Log

### ADR-001: Layer `LIVE_ADAPTER.md` over verbatim `SKILL.md` instead of forking
- **Decision:** Keep Jane Street's `socratic-tutor/SKILL.md` byte-for-byte intact and append `.agents/skills/socratic-tutor/LIVE_ADAPTER.md` at startup.
- **Rationale:** Preserves clean MIT attribution and makes upstream pedagogy updates trivial to diff, while isolating voice-specific rules (2-to-3-sentence barge-in pacing, visual tool offloading instead of spoken ASCII progress bars, diagnostic calibration, non-defensive correction, and Level 0–1 `"explain first"` scaffolding).

### ADR-002: Separate read-only `starters/` from mutable `TUTOR_DATA_DIR`
- **Decision:** Ship curriculum starters read-only under `starters/<slug>/` and bootstrap user state (`state.json`, `progress.md`, edited notes) into `TUTOR_DATA_DIR` (default `./.tutor/`).
- **Rationale:** Prevents everyday study sessions from dirtying `git status` and lets learners point `TUTOR_DATA_DIR` at a private folder or Obsidian vault.

### ADR-003: Decline custom in-process HTTP gzip/ETag middleware in the localhost starter (PR #2)
- **Decision:** Closed [PR #2](https://github.com/ghchinoy/socratic-tutor-example/pull/2) rather than adding ~290 lines of custom `http_compression.go` middleware (`sync.Pool` gzip writer, `Accept-Encoding` `q`-value parser, weak SHA-256 ETag framing) to the starter.
- **Rationale:** `socratic-tutor-example` runs primarily on `localhost` loopback where the embedded bundle is already compact (`~280 kB` JS / `~70 kB` gzipped) and served from memory. Keeping the Go HTTP surface minimal prioritizes readability for learners extending the server.
- **Production guidance:** When promoting a fork to public hosting (Cloud Run, Fly.io, Cloud Load Balancing, Cloudflare), let the platform ingress, reverse proxy, or CDN handle gzip/Brotli compression and edge caching rather than maintaining custom compression middleware inside the starter binary.

### ADR-004: Accept surgical concurrency & request-guard hardening (PR #1 & PR #3)
- **Decision:** Merged [PR #1](https://github.com/ghchinoy/socratic-tutor-example/pull/1) (split `cacheMu`/`writeMu` locks + `os.CreateTemp` rollback in `stateStore`) and [PR #3](https://github.com/ghchinoy/socratic-tutor-example/pull/3) (tool-scoped sidebar refresh planner, 30 ms burst coalescing, and `AbortController` + sequence guards in `web/src/sidebar-refresh.ts`).
- **Rationale:** Both eliminate real runtime races and wasted network churn with clean, focused code, zero new dependencies, and strong unit/race tests.

### ADR-005: Default to loopback binding with `livebridge/auth.ServerGuard` & uniform workspace confinement (PR #4, PR #5, PR #6)
- **Decision:** Merged [PR #4](https://github.com/ghchinoy/socratic-tutor-example/pull/4) (uniform dot-segment, case-insensitive blocked-dir, and extension checks across reads, writes, and listing), [PR #5](https://github.com/ghchinoy/socratic-tutor-example/pull/5) (explicit `variant="multiple"` on `<lustrous-elicitation>` quick commands, paired with `@ghchinoy/lustrous-lit v0.4.1`), and [PR #6](https://github.com/ghchinoy/socratic-tutor-example/pull/6) (`livebridge/auth.ServerGuard` binding `127.0.0.1:<PORT>` by default with `HostGuard`, `SessionCap`, and one-time `?bootstrap=<token>` session cookie auth).
- **Rationale:** Protects local study workspaces and API quota from LAN peers and DNS rebinding with minimal Go code (~34 net LOC), while providing a built-in upgrade path to `IAP_AUDIENCE` / `TICKET_HMAC_SECRET` for hosted Cloud Run deployments.

---

## Future-Facing Extension Notes

Features intentionally kept **out of the minimal starter** (and ideal next steps via Antigravity + `.agents/skills/live-tutor-bootstrap/SKILL.md`):

- **Environment:** Multi-topic switcher, `<tutor-settings>` global/per-topic preferences, 2,000+ Voice Discovery modal with cached WAV previews (`client.Voices.List`), and a Lustrous Graphviz concept diagram generator/carousel.
- **Didactic:** Durable per-session history & longitudinal trajectory, explicit split between **Coaching Mode** (voice scaffolding) and silent **Verification Mode** (zero-hint checks), and FSRS/SM-2 spaced-repetition scheduling.
- **Technical / Production:** Cloud Run deployment, Firestore or Cloud SQL state persistence, `livebridge/auth` authentication, and ingress/CDN compression.
