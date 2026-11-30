# Project notes for Claude

## About the user
At the start of every non-trivial task, load the `orchestrator` skill and follow it.
The user is not a professional developer and does not want to remember
commands, workflows or checklists. **You are responsible for the process.**
Do all of the steps below automatically, without being asked, and without
telling the user to run slash commands. Explain things in plain language.

## What's here
- `cave-world/` — "Cave Field Work", a first-person educational cave game.
  Plain HTML + ES modules, no build step. Three.js and Spark (Gaussian splats,
  `cave.spz`) are vendored in `cave-world/vendor/` via an import map.
  - `index.html` — UI, styles, game loop, controls (desktop + touch)
  - `pois.js` — tools, points of interest, "wrong tool" feedback (science must stay accurate)
  - `audio.js` — procedural Web Audio music and SFX (no audio files)
- `index.html` (root) — "Helios Breach", a single-file WebGL arena shooter (exported from a Claude artifact; ~2.2 MB, self-contained). Served at the GitHub Pages root.
- `problem-solver/index.html` — older "Educational Problem Solver" React demo (moved from root), unrelated.
- `rjukan-kit/` — the Rjukan light game's "playground kit": data-driven toys (cat, snowman, ice rink, neighbour, pigeons, cart) on one light-rule contract with events. Plain ES modules; `node --test test/kit.test.mjs`; demo at `rjukan-kit/demo.html`. Merged into the real game (`C:\Dev\rjukan-light`, on Jonatan's PC) by the builder per `rjukan-kit/MERGE.md`, between rounds only.

## How to run
Serve the repo statically, e.g. `python3 -m http.server 8000`, then open
`http://localhost:8000/cave-world/`. Opening the file directly won't work (ES modules).

## Automatic workflow (do this every time, unprompted)
1. **Before building anything non-trivial**, follow `.claude/skills/kickoff`:
   ask the 3–7 questions an expert would ask, each with a recommended default,
   and list "things you might not have considered". If the user says "you
   decide" or doesn't care, pick the defaults and go.
2. **Plan** briefly for anything touching more than one area.
3. **Use expert judgment the user doesn't have**: when you notice a better
   approach, a risk, a missing feature players would expect, or a mistake in
   the user's idea, say so in one or two lines — don't silently comply.
4. **Verify for real** before saying done — follow `.claude/skills/ship-check`:
   run the game in headless Chromium, check console errors, screenshot desktop
   and phone, look at the screenshots, exercise the changed feature.
5. **Review your own diff** for bugs before committing. For larger changes,
   consult the advisor (if available) before declaring done.
6. **Report honestly**: what was verified, what wasn't, what's left.
7. **Learn**: when the user corrects you or a gotcha appears, add one line to
   "Lessons" below yourself, and mention you did.
8. **Proactively suggest the next most valuable improvement** at the end of a
   task (one line). Every few sessions, run a `.claude/skills/blindspots`
   review on your own initiative and share the top 3 findings.

## Rules
- Keep it dependency-free and buildless; vendor any new library with an exact version.
- Must work on phones (touch joystick + USE button) and desktop (mouse/keys).
- Game science (geology, archaeology, cave conservation) must be correct.
- Keep `cave.spz` and other large assets as they are unless asked.
- Ask before anything destructive or irreversible (deleting work, force pushes).

## Lessons
<!-- One line each: what went wrong / what to always do. Newest at the bottom. -->
- In the cloud container, headless Chromium loads the game with no console errors, but `page.screenshot` hangs (software WebGL + 32 MB splat), even with rAF frozen. Check load + console errors there and report "visuals not verified"; real visual checks need a GPU machine or the user's phone.
- The Rjukan game (protagonist Ingrid, a light/optics open-world sandbox) lives outside this repo, on Jonatan's PC; only `rjukan-kit/` is here. The published preview ("השמש של ריוקן") is compiled output: never edit it, build standalone and merge into the source. The cave game's phone calls, POI data model, notebook and debrief are the pieces meant to transfer to it.
- GPT images in the cloud: `claude-setup/codex-imagegen/` (Codex CLI + device login, team ChatGPT plan). Each session needs a fresh `codex login --device-auth`; hand the user the code. The Rjukan builder orders pictures through `ASSET-REQUESTS.md` in the game's Drive folder.
- The Google Drive connector can create files but cannot edit, rename or trash existing ones (OAuth scope). To "mark a batch done", upload the updated file under a new name (e.g. `ASSET-REQUESTS.batch4-done.md`) and tell the user to replace the original. Batch 4 (19 pictures) was made this way on 2026-11-29 in ~25 min, 3 in parallel, all with real alpha.
- The Rjukan build plan lives in the Drive folder with `round6-brief.md` and `open-world-completion-plan.md` (rounds 5–9, refused ideas, decisions). Read it before proposing design: on 2026-11-30 the first bible draft contradicted it (first-person camera, new characters, a late-October day were already refused; the light model was already planned as round 5b). Design docs go in as drafts in that folder; game code is only touched between rounds.
- New Rjukan building waits for the next released version and is generated on top of it, not built ahead in parallel. When Jonatan writes "X or wait", he means wait: confirm before building (2026-11-30, the playground kit was built too early and is parked in `rjukan-kit/`).
