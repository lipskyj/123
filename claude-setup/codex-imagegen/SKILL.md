---
name: codex-imagegen
description: Generate GPT images (gpt-image-2) from a cloud or desktop Claude Code session through the OpenAI Codex CLI, billed to the team ChatGPT plan. Use for game assets, film illustrations, 3D photo targets, cut-outs and image edits, and to fulfil an ASSET-REQUESTS.md batch.
---

# codex-imagegen (cloud edition)

Same script and recipes as the desktop skill, adapted so it also runs in a Claude Code cloud
container. Proven 2026-11-29: a 1024x1024 illustration in 45 s from the cloud, billed to the
team ChatGPT plan, no API key.

## How it works
- `scripts/codex_imagegen.py generate "<prompt>" -o out.png [--size WxH] [--quality low|medium|high] [-i ref.png] [--prompt-file f] [--json]`
  drives `codex exec '$imagegen ...'`. Codex's built-in image tool makes the picture and the
  script lands it at `-o`. One image takes 40 to 120 s; set the tool timeout to at least 360000 ms.
- `scripts/codex_imagegen.py check` verifies Codex, login and the image feature. Run it first in every session.
- `references/amit-recipes.md` holds the AMIT recipes (batch by ID, alpha check, photo targets, film stills, edits).

## In a cloud session (do this without being asked)
1. Codex is installed by the Default environment's setup script. If `codex --version` fails,
   run `npm install -g @openai/codex` yourself.
2. The container starts logged out, and the login does not survive the session. Run
   `codex login --device-auth` in the background, read the address and the one-time code from its
   output, and give both to the user. They open the address in a browser signed in to the team
   ChatGPT account and type the code. Wait until `codex login status` says logged in.
3. The Default environment allows the hosts Codex needs for login and image calls. If a request to
   another host is refused, propose adding only that host.
4. Then generate as on the desktop. Use `python3 -I` and Linux paths.

## The ASSET-REQUESTS.md workflow (Rjukan and other builds)
The builder session writes `ASSET-REQUESTS.md` into the project's Drive folder: batches with
short IDs (R37...), exact file names, the rules for every picture (same world, same Ingrid,
real alpha for cut-outs, cool shade light, no text), a `STATUS:` line and `DONE:` / `SKIPPED:` lines.
Fulfil a batch like this:
- Read the newest batch whose STATUS is `waiting`. Read the rules section every time.
- Reference pictures live in the same Drive folder (character turnaround, buildings, earlier
  batches). Download the ones a request names and pass them with `-i`.
- One script call per file, in the background, saved by the exact file name. Cut-outs: ask for
  a fully transparent background, then check the PNG really has alpha (recipe in amit-recipes.md).
  Look at every picture with Read before accepting it.
- Upload the files into the folder's `generated/` subfolder, then edit the batch: add the IDs to
  `DONE:`, write `SKIPPED: <ID> <why>` for anything that would be weak, and set `STATUS: complete`.
- Image turns use ChatGPT quota several times faster than text. Say how many pictures a batch is
  before starting it.

## Notes
- The readiness check accepts a Codex that bundles the imagegen skill in the binary (0.170+);
  the SKILL.md appears under `~/.codex/skills/.system/` after the first run.
- Size adherence is loose: check the printed dimensions; the script warns when they differ.
- Upstream: github.com/JHSeo-git/claude-codex-imagegen, with the three Windows fixes kept.
