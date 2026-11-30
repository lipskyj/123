# Rjukan playground kit

The interactive layer around the scripted core of the Rjukan light game: toys, a mischief and creatures that react
to light, built the "systemic" way. Few rules, data tables, one light rule, events between systems.

- **Scripted core** (in the game, unchanged): missions, the order of the five ideas, the characters' lines, when an
  idea is named. Ideas are saved only by the core's deed logic.
- **Systemic playground** (this kit): the cat chasing the light patch, the snowman that melts under sustained
  light, the ice rink that bounces a beam, the neighbour dazzled by a stray beam, pigeons drifting into the warm patch,
  the carter's cart cutting the beam. Each uses the same light rule as the missions, so play is practice.

Plain ES modules, no dependencies, no build step. Nothing imports three.js.

## Try it
```
cd rjukan-kit && python3 -m http.server 8731     # then open http://localhost:8731/demo.html
node --test test/kit.test.mjs                     # 17 tests
```

## Files
| File | What it is |
|---|---|
| `src/light-adapter.js` | The one light-rule contract every system reads. |
| `src/light-ref.js` | Reference light rule: straight rays, equal angles, opaque blockers, one more bounce off anything reflective. |
| `src/world.js` | The playground: builds the scene from data, publishes events on change only, runs the toys and creatures. |
| `src/bus.js` | Event bus and change-only flags. |
| `src/state-machine.js`, `src/utility.js` | Generic mechanisms; behaviour comes from data. |
| `src/rng.js` | Seeded randomness, so a day replays exactly. |
| `data/tags.json` | Generic rules per tag (opaque, reflective, hasIce, botheredByLight, seeksWarmth, ground, target, mobile). |
| `data/entities.json` | The valley, the mirror, the things and creatures, with tags, traits and the cat's state machine. |
| `data/factors.json` | Utility factor rows for the pigeons, in the "planilla" style. |
| `data/events.json` | Event codes, meaning, and which idea each could be evidence for. |
| `demo.html`, `demo.js` | Developer demo page (side view). |
| `MERGE.md` | How the builder merges this into `C:\Dev\rjukan-light` after round 7. |

## Rules the kit keeps
1. One light rule. Systems read light only through the adapter.
2. Events, never calls between systems. Published only when something changes.
3. Evidence, never credit. Events say which idea they could support; the core decides what she learned.
4. Randomness only for the town and creatures, seeded per day. Nothing that teaches is random.
5. Honest physics: equal angles, straight lines, blocking; each surface reflects as much as its data says (mirror
   about 0.9, smooth ice about 0.08); ice melts slowly and only under sustained light.
6. Help is recorded honestly: her own tries, hinted ones and demonstrations are kept apart; one try is one record.

The side view is a simplification: only the sun's altitude matters in it, and the sun curve for 20 January is
approximate (noon about 9.9 degrees at 59.9 N).
