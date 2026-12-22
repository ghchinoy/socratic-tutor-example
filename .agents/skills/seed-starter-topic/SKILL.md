---
name: seed-starter-topic
description: Seed a clean, Socratic-ready starter topic under starters/<slug>/concepts.md from a topic name, Wikipedia page, URL, or user notes. Structures material with a comparison table, classic misconception traps, suggested 0-5 subskills, and Socratic scenario probes so the Gemini Live tutor can diagnose and coach immediately.
---

# Seed a New Socratic Starter Topic

Use this skill when the user wants to add a new study subject to `starters/<slug>/` (e.g., `cognitive-biases`, `coffee-extraction`, `git-internals`, `raft-consensus`).

## Target Path & Slug Rules

- **Slug:** lowercase alphanumeric with `-` or `_`, matching `^[a-z0-9][a-z0-9_-]{0,48}$`.
- **Output file:** `starters/<slug>/concepts.md` (read-only template in Git; `bootstrapDataDir()` seeds it automatically into `<data-dir>/topics/<slug>/` on startup without dirtying the repo).
- **Length budget:** Keep `concepts.md` concise (~70–130 lines, well under the 32 KiB `read_document` cap) so the Live model can read it in one fast tool call and immediately draw sharp contrasts.

## Required Structure for `starters/<slug>/concepts.md`

Every starter reference should include these **5 sections** — they are specifically designed to give Jane Street's `socratic-tutor/SKILL.md` high-leverage material for diagnostic placement and devil's-advocate probing:

1. **Title & 1-Sentence Framing** — what domain this covers and why it matters.
2. **Core Concepts Comparison Table** — 5–8 core concepts with columns for *Concept*, *Core Mechanism*, *Classic Example*, and *Often Confused With*.
3. **Classic Misconception Traps (3–5 items)** — concrete beliefs people commonly get subtly wrong (these power the tutor's diagnostic quiz and contradiction probes!).
4. **Suggested 0–5 Skill Map Subskills (4–5 items)** — clean subskill names the tutor can initialize via `update_skill_map` after placement.
5. **Socratic Scenario Prompts (3–5 items)** — short real-world vignettes where the learner has to diagnose, distinguish, or defend a claim rather than recite a definition.

## Workflow

1. Gather accurate source facts (from user notes, Wikipedia, or public references; include concise attribution when drawing from an external source).
2. Write `starters/<slug>/concepts.md` following the 5-section structure above.
3. Verify the starter loads cleanly:
   ```bash
   ./start-tutor.sh -topic <slug>
   ```
   *(Or in multi-topic mode, restart `./start-tutor.sh` and select the new `<slug>` card.)*
4. Confirm `git status` shows only `starters/<slug>/concepts.md` (never `.tutor/` personal state).
