# ריוקן — עולם של אור · Rjukan — A Living World of Light

A browser 3D learning game. You are **Ingrid**, 11, in Rjukan, Norway, December 1913. The town
lies at the bottom of a deep valley, and from September to March the sun never reaches its
streets. High on the north slope, the sun still shines. There is no puzzle list. There is a sun
that moves correctly across the sky, real mountains that shade the town, mirrors and other things
you can carry and build with, and people who notice what you do. What you try is up to you.

Interface and dialogue are in Hebrew (RTL), written for 11-year-olds.

## Launch

Requirements: Node 20+ and a modern browser (Chrome, Edge, Firefox or Safari with WebGL2).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. Choose a different world with `?seed=anything`, or type a seed on the
title screen.

Other commands:

| command | what it does |
|---|---|
| `npm test` | unit tests (optics, solar position, light simulation, navigation, rules, dialogue facts, seeds) |
| `npm run typecheck` | TypeScript strict check |
| `npm run build` | production build in `dist/` |
| `npm run build:single` | the whole game as one self-contained HTML file in `dist-single/index.html` |
| `npm run playtest <scenario>` | headless-browser playtests (`scripts/scenarios/*.mjs`), screenshots in `playtest-out/` |

## Controls

| key | action |
|---|---|
| W A S D | walk · **Shift** run · **Space** jump |
| mouse | look around (click the game to capture the mouse) · wheel = camera distance |
| **E** | interact: pick up, talk, adjust a placed mirror, attach the held item to a stand/frame/hinge |
| **G** | pick up a placed object · give the held item to a person |
| **F** | place the held item (a green ghost shows where; it snaps onto stands and frames) · lantern on/off |
| **R** | put the held item into the bag · **I** bag · **Tab** notebook · **H** hint · **Esc** pause |
| adjusting | **A/D** turn · **W/S** tilt · drag with the mouse · **Shift** fine control · **E/Esc** done |
| in dialogue | **1–9** choose · **E** goodbye |
| <code>`</code> | developer overlay (simulation numbers, verified opportunity solutions, telemetry export) |

## What is in the game (all tested, see "Verification")

**World**
- A seeded valley (`src/config/world.ts`): fixed geography and landmarks (church, Sigrid's café,
  Ole's shop, Grandma Astrid's house, Gunnar's workshop, Kari's house, school, hydroelectric power
  station, the ledge hut, the town square, streets, two bridges, the frozen river, the zig-zag path
  to the sunlit ledge). Procedural details vary with the seed: the extra houses (count, size,
  colour), trees, rocks, where loose items lie, and extra townsfolk. The config sets how much varies.
- The sun's position comes from the NOAA solar equations for Rjukan's latitude and longitude, the
  date and the time of day. Mountain shadow is real geometry, so on 10 December the town is in
  shade all day while the ledge gets sun for about three and a half hours around noon.

**Light**
- Light is ray-traced against the real scene meshes. Reflection follows r = d − 2(d·n)n. The
  materials are mirrors (one-sided), metal (blurred reflection), glass, window glass, water and ice
  (Fresnel, angle-dependent), snow, white and black cloth (absorb and heat), wood, stone and
  lenses (focus), plus prisms (dispersion into a spectrum) and a lantern (an emitter).
- Beams are visible shafts. Where light lands there are bright patches that grow with distance
  (the sun's disc is 0.53° wide) and stretch at grazing angles. Mirrors glint when you stand in
  their reflected beam. Windows that receive light glow from inside.
- Nothing is a pre-set target. Any surface the light really reaches is "lit", and the systems
  around it react: windows brighten, ice melts into a puddle, black cloth melts the snow under it
  (white cloth does so more slowly), people react.
- Chains of mirrors (relays), blocking (put a crate or a person in the beam and the light stops;
  move it and the light returns) and lit/unlit events with hysteresis.

**Building and objects**: big and small mirrors, mirror stands (±80° tilt), wooden frames,
hinges, crates (you can stack things on them), metal sheets, glass panes, white screens, black
and white cloth, a lens, a prism, a lantern, ice blocks and rope. Objects are composed from
reusable capabilities (carryable, socket host, adjustable, optical, heat receiver, emitter,
NPC-usable). Assemblies are free-form: a mirror on a stand on a crate, a hinge on a frame, and so on.

**People** (`src/npc/`): Sigrid (café), Ole (shop), Grandma Astrid, Gunnar (the engineer, who
tells of Sam Eyde's 1913 idea of mirrors on the mountain), Kari (Ingrid's friend), plus seeded
townsfolk.
- Each person keeps a daily schedule and walks the town on a navigation grid built from the real
  colliders, river and bridges. Indoors at night, outside by day.
- They react to real light events. Light into a person's windows makes them come out and thank
  you. A person caught in a beam says it dazzles them. Someone standing in your beam apologises
  and steps aside. People walk over to warm themselves in sunlit patches, and Kari stands right
  in the patch and delights in her shadow. They also notice relays and rainbows.
- Dialogue lines are filled from a `Facts` object built from the simulation (what they really
  saw, whether their window is lit right now, the angle your mirror really makes, when the ledge
  really gets sun). Each person has three layers of hints.
- Gifts: give Kari a small mirror and she carries it and sweeps it around, so any light that
  reaches it really bounces on. Give Sigrid the lantern and she sets it by her door and lights it
  at dusk.
- Optional speech: Settings → speech (browser text-to-speech, he-IL voice if the system has one).

**Goals that emerge**
- The notebook (Tab) runs on a data-driven rules engine over simulation events. Observations
  record only what happened, never why. Experiments log your own measured angles. Principles
  unlock only after you have gathered evidence: the reflection law needs three different measured
  angles and quotes your numbers back to you, and the heat principle needs both cloths tested.
- World opportunities: per seed, people's needs (Ole's dark shop window, the café, Grandma's
  window, the square, …) become ideas in the notebook when you hear about them. Each one is offered
  only after real ray casts prove at least one solution: a sunlit ledge spot that sees the target,
  or a ledge spot plus a second mirror in town. Success is detected from real light receipts. You
  can also light anything else; nothing has to be done in any order.
- Hints (H): the stage comes from what you have actually achieved, and each stage has three
  layers, from a nudge to a concrete suggestion. After four minutes without progress a quiet
  "need an idea? press H" appears.

**Shell**: title screen with story, Continue and New game; pause menu; settings (mouse
sensitivity, invert Y, volume, music, time speed, freeze time, speech, large subtitles, reduced
motion, graphics quality, telemetry); autosave every minute, on pause and on closing the tab; a
manual save button. Procedural Web Audio covers wind, footsteps, pickups, a shimmer when light
lands, and a music box.

**Telemetry** (optional, on by default, local only): counts of event types and the play time until
each first milestone, stored in `localStorage`. There are no names or identifiers, and nothing is
sent anywhere. You can export it as JSON from the developer overlay.

## Verification

- `npm test`: unit tests for the reflection law (500 random cases), Snell's law, total internal
  reflection, Fresnel, energy conservation, solar position (December noon ≈ 7° at Rjukan, day
  lengths, equinox), the light simulation (predicted hit point, rotation moves the patch, one
  mirror lights an unplanned target, shade and back side give no beam, a crate blocks, a two-mirror
  relay forms and breaks when turned, glass transmits, black cloth heats more than white, the lens
  focuses), navigation (A* through gaps, string-pulled segments stay free), dialogue only stating
  true facts, rule-engine state transitions, hint stages, and seeds changing lots but never
  landmarks.
- Headless-browser playtests (`scripts/scenarios/`) drive the real game:
  - `m1`: movement, running, jumping, wall collision.
  - `m3`: find a mirror, pick it up, place it, rotate it, attach it to a stand.
  - `beam`: lighting a café window, a relay into the shop window.
  - `block`: crate in the beam → `beam.blocked`, removed → `beam.restored`.
  - `m5`: routines, no one inside walls, dialogue, a gift to Kari, reactions to light on windows
    and people, seeking sunlit patches.
  - `m6`: every generated opportunity solved by building its recorded solution, notebook, hints,
    save → reload → continue.
  - `seek`: people walk into a sunlit patch on the square; a relay into Ole's window.
  - `accept`: all 12 acceptance tests. Last run: **12/12 pass, 0 console errors** (43 unit tests pass).
  - `scripts/single-smoke.mjs`: the single-file build boots from `file://`, lights a window, 0 errors.
- Published single-file build: https://claude.ai/artifact/SDkvBhJXC9LtLA4a384hpk

## Known limitations

- The optional LLM dialogue layer is **not included**. Dialogue is rules-based and
  fact-checked. `NPCSystem.factsFor()` is the place where a model could be given true game state.
- People have no indoor scenes; "inside" means they enter their door and are hidden.
- Melted-ice puddles and melted snow under cloth are not saved; they reset on load.
- Speech depends on the browser and the operating system having a Hebrew voice. It was not
  verified audibly in the automated tests.
- Touch controls are not implemented; a keyboard and mouse are required.
- Only one day is modelled. The clock runs past midnight and the date advances, but there is no
  weather or seasons.
- Inside the Claude artifact viewer, telemetry "Export" (a file download) does nothing; use
  "Copy" in the dev panel (the ` key) instead. Saves use browser storage, which the viewer may not keep.
- A relay beam seen end-on, right next to its mirror, can look like a bright shaft.
- Performance has been checked in headless software rendering only. On low-end laptops choose
  Settings → graphics: low.
