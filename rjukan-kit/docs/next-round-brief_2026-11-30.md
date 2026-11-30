# Rjukan open valley: brief for the next round (written 2026-11-30, after the round files call "round 8")

Read this first, then only what you need. Owner: Jonatan. Short answers; Claude decides and builds; quota only.
Everything below the "Decisions" section is a default you may adjust with a reason; the decisions are his.

## The goal, in two lines
The learning path stays scripted: missions, the order of the five ideas, the characters' lines, when an idea is named.
Around it, the valley becomes systemic: objects with tags, one light rule everyone reads, events between systems, and
toys and mischief that use the same light. Events carry evidence for an idea, never credit; only the core's deed logic
saves an idea.

## Where the game stands (Jonatan's report of the last round, 30 Nov)
The full, current state is in the game repo: `docs/round6-brief.md` (updated after the last round; the copy in this
Drive folder is older). Read it before step 1; where it and this brief differ on facts, it wins; on decisions, this
brief wins.
- Won the blind comparison against the old build 14 to 1, one even. All routes pass at both sizes; the hint-taker wins
  on day 1; no errors; speed unchanged.
- New: the warm pool of light with long shadows on the square; the ending starts low among the people; the cellar is
  a real photo room; the journal is Ingrid's notebook; the game opens on the dark square; the season control is a real
  dial; no pink snow; real cable and mirrors; Thor keeps his cartoon look inside a storybook frame.
- Still weak: from the mountain the beam looks like a yellow stick and the lit square like a tiny dot; the walking-tip
  bubble covers map names.

## Decisions (Jonatan, 30 Nov)
1. **The day stays fixed on 20 January.** Other months are seen only through the season dial. No date control.
2. **No weather yet.** Snow is the first candidate later.
3. **No live AI model in play this round.** Every line is recorded and reviewed. AI helps only to draft lines and
   data before the game, and a person reviews them.
4. **First build the plumbing: one light rule, tags on objects, events between systems.**
Standing decisions kept: no new characters; ideas saved only by deeds; people who teach stay predictable (no
randomness), villagers and birds may vary with seeded randomness; computers first, 1366x768.

## The work, in order (checker after each step, critic before the preview, short report)
1. **The light rule, tags, events (plumbing, no visible change intended).**
   - One light rule module. Every existing beam, aim, shadow and lit check goes through it. No second ray tracer
     anywhere. Physics apart from visuals: the sun for 20 January at 59.9 N computed once, the beam from it.
   - Tags on the objects that exist, in a data file, not in code: reflective, opaque, ground, target, has ice,
     bothered by light, seeks warmth, mobile. Rules act on tags, never on object names.
   - An event bus with a developer log. Events fire only when something changes. Each carries `cause`
     (player, shown, clock, world) and `evidence` (which idea it could support). The existing deed logic and `gain()`
     stay the only place that saves an idea; routes 1 to 10 must still pass unchanged.
   - Data loaded at start and validated: every referenced ID exists, or a clear error names the file and row.
   - Pattern to copy, not code to merge: the playground kit (`rjukan-kit_2026-11-30_v2.zip`, `MERGE` v2) shows the
     light contract, the bus with change-only events and the tag rules, with 17 tests. Regenerate on top of the game.
2. **The two weak views**, now cheap because the beam comes from one place: a beam that reads as light from the
   mountain (width and glow by distance, the lit patch visible as a pool, not a dot), and the walking-tip bubble moved
   off the map names.
3. **The playground, one toy at a time**: the cat chasing the patch (state machine), the snowman and the rink melting
   only under steady light (has ice), the neighbour dazzled by a stray beam (bothered by light), the carter's cart
   cutting the beam (mobile, opaque), birds drifting to the warm patch (utility). Each uses only the light rule.
4. **The dialogue engine** replacing the hint ladder: recorded lines chosen from the situation, the child's act and
   her stated belief; silence allowed; help logged as alone, hinted or shown. Spec: `dialogue-rules-v3_planilla`.
5. **The experience layer**: prediction tracked per idea (the existing bet is the start), feedback through
   characters not codes, the town that stays changed, one short "why did it work?" asked by a character after a deed.

## Method
Follow `rjukan-method-guide_2026-11-30.md` (this folder): Jonatan's guide to the mechanisms, adapted to this game,
with the name mapping and the overrides above.

## Links, and when to open them
- The series bible, for the why, the characters, the rules, the grids: https://claude.ai/artifact/WgRcdEArkhkdzBufQ8CHGX
  (open before any step that touches characters or learning; its grids are the November baseline).
- Learning audits 1 and 2 (this folder), before touching what saves an idea.
- `dialogue-rules-v3_planilla_2026-11-30.md`, at step 4.
- `systemic-model-vs-plan_2026-11-30.md`, for what was adopted from the systemic model and what was reconciled.
- The playground kit and its demo (https://claude.ai/artifact/34kYFLdmhuSJb9PdmUvH9g), at steps 1 and 3, as a pattern.
- Ignore as superseded: `dialogue-rules_bench-and-workshop`, `dialogue-rules-v2_utility`, `round8-brief-draft`,
  the kit files without v2.

## What to hand over after each step
1. A short summary: which mechanism, where in the game.
2. The data changes (files and rows, with their IDs).
3. The updated build and preview.
4. How to test it: what to do in the game and what should happen.
5. Open questions that need a person, in a separate list.

## Not verified anywhere yet
Real children, a Chromebook, sound. The first test with three to five 11-year-olds should come as soon as step 3 has
two toys in the game.
