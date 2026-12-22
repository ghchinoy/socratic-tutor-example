---
name: live-tutor-bootstrap
description: Initiation skill for building and extending a Three-Component Gemini Live Socratic Tutor (Technical: gemini-live-1 + livebridge v0.11.0, Environment: Lit 3 + @ghchinoy/lustrous-lit v0.4.0 + starters/ vs TUTOR_DATA_DIR, Didactic: verbatim SKILL.md + LIVE_ADAPTER.md). Use when adding a new learning topic, adding safe Go tools, extending the Lit UI (Settings, Voice Discovery, Multi-Topic), or wiring a fresh Gemini Live tutor project in Antigravity.
---

# Live Tutor Bootstrap & Extension Skill

Use this skill when working in `socratic-tutor-example` (or scaffolding a new personal Gemini Live voice tutor) so every addition preserves the **Three-Component System** and its security/accessibility guardrails.

## Companion Skills (Read First When Touching Each Pillar)

1. **Technical (`livebridge`):** Read `web/node_modules/@ghchinoy/livebridge/.agents/skills/livebridge/SKILL.md` (bundled with `@ghchinoy/livebridge@^0.11.0`) before changing WebSocket handlers, `SessionSpec`, `ClientOverridePolicy`, `GoodbyePrompt`, or `LiveSessionController`.
2. **Environment (`lustrous-lit`):** Follow `@ghchinoy/lustrous-lit v0.4.0` rules: use `--lustrous-*` CSS tokens only (zero hardcoded hex colors, zero inline `style="..."` CSP violations), and register every new icon name in `web/src/icons.ts` via `registerLustrousIcons({ ... })` from `@ghchinoy/lustrous-lit/icons`.
3. **Didactic (`socratic-tutor`):** Keep `.agents/skills/socratic-tutor/SKILL.md` **verbatim** (upstream MIT attribution). Put all voice pacing, domain adaptations, and tool-use rules in `.agents/skills/socratic-tutor/LIVE_ADAPTER.md`.

## Architectural Invariants (Never Break These)

- **Model defaulting:** Use `livebridge.DefaultModelFromEnvForBackend(clients.Backend())` (`gemini-live-1` on `GEMINI_API_KEY`, `gemini-3.8-live` on Vertex AI, overridden by `-model` / `GEMINI_LIVE_MODEL`). Keep `ProactiveAudio: livebridge.Bool(true)` and `SessionResumption: livebridge.Bool(true)`.
- **Strict `ClientOverridePolicy`:** Only permit opt-in overrides (`AllowSessionResumption`, `AllowThinking`, and optionally `AllowVoiceAndLanguage`). **Never** allow client `SystemInstruction` or `ToolCalling` overrides.
- **Read-only starters vs. personal data dir:** Shipped example topics live under `starters/<slug>/` and are never mutated at runtime. All mutable notes, `state.json`, and `progress.md` live under `TUTOR_DATA_DIR` (default git-ignored `./.tutor/`).
- **Tool path confinement:** Every local file read/write tool must pass `cleanWorkspaceRelPath` (`filepath.IsLocal`, extension allowlist, explicit `state.json` block) and execute inside `os.OpenRoot` with `io.LimitReader` (32 KiB cap).

## Common Build-Along Workflows

### 1. Add a New Starter Topic
1. Create `starters/<slug>/concepts.md` (lowercase slug matching `^[a-z0-9][a-z0-9_-]{0,48}$`) — or calibrate with the user first via *"Correct me if I'm wrong..."*.
2. Launch with `./start-tutor.sh -topic <slug>` (or set `TUTOR_TOPIC=<slug>` in `.env`). `bootstrapDataDir()` seeds `.tutor/topics/<slug>/` automatically without dirtying Git.

### 2. Add a New Workspace Tool
1. Register the tool on `livebridge.FuncRegistry` inside `buildTutorRegistry()` (`tutor/tools.go`).
2. Confine all file access with `cleanWorkspaceRelPath` + `os.OpenRoot`.
3. Mention the tool's trigger rule in `.agents/skills/socratic-tutor/LIVE_ADAPTER.md`.
4. Add a hermetic unit test in `tutor/main_test.go` covering both valid calls and path-escape rejection.

### 3. Extend the Lit 3 + Lustrous UI
Recommended build-along progression (each fits cleanly into one Antigravity prompt):
- **Multi-Topic Switcher:** Add `GET/POST /api/topics` + `<tutor-topic-bar>` cards and `?intake=1` voice calibration.
- **Settings & 2,000+ Voice Discovery:** Add `GET/PUT /api/config`, `GET /api/voices/catalog` (`client.Voices.List` `type=["prebuilt"]`), `GET /api/voices/preview` (one-shot WAV sample), `<lustrous-side-panel>`, and `<lustrous-modal>`.
- **>10-Minute Seamless Rollover:** Listen to `onGoAway` and `onSessionResumptionUpdate` on `LiveSessionController` to reconnect cleanly after `onTurnComplete`.

## Required Verification Gates

After every change, run:
```bash
make build-fe && make lint && make test
```
All gates (`gofmt`, `go vet`, `tsc --noEmit`, `vite build`, `go test -race`) must pass with zero errors.
