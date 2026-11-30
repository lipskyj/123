# Merging the playground kit into rjukan-light (for the builder, after round 7 closes)

Written 2026-11-30 from the cloud session. Do this between rounds, on a frozen copy first, with the checker after.
The kit was built against the round 6 brief and the completion plan; the game source itself was not reachable,
so names below are the 23 November conventions (`W`, `W.tick`, `W.setBeam`, `gain(id)`, `open.day.*`). Check them.

## What merges and what does not
| Merges as code | Stays as documents (specs, not code) |
|---|---|
| `src/*.js` into `src/open/kit/` | The series bible, the ideas inbox, the dialogue rules v1 to v3, the systemic-model mapping |
| `data/*.json` into `src/open/kit/data/` (Vite imports JSON) | The light lab and the systemic-model document (inspiration) |
| The behaviour of the toys, drawn with the game's own cut-outs | `demo.html`, `demo.js` (developer page only) |

## Order
1. **Light adapter first.** If round 5b's light rule exists (`src/open/light.js`, or the logic behind
   `W.setBeam` / `W.aimAt`), wrap it in an object with `query(scene)` returning the shape in `light-adapter.js`.
   If it does not exist, `light-ref.js` becomes it, extended to 3D or kept as the side-view model of the valley the
   game already uses for the beam. **Never run both rules.** The adapter's contract check stays on in dev builds.
2. **Tags on what exists.** Give the game's objects tags in `entities.json` (or a sibling file keyed by the game's
   object ids): the square, the cart, the houses, the windows, the mirrors, the ice. Generic rules in `tags.json`.
3. **Toys one at a time**, each with a checker run: the cat (state machine; cut-outs `props2/cat-*`), then the
   snowman and the rink (hasIce), then the neighbour's window (botheredByLight; `props3/window-lit`), then the pigeons
   (utility), then the cart as a moving blocker (`props2/carter-cart-*`). Drawing stays in the game; the kit only
   gives positions and states.
4. **The bridge to the core.** In `day.js`, subscribe to the kit's bus. The kit's events are inputs to the core's
   existing deed rules, never deeds by themselves. A single spot change is never enough to save an idea: both
   learning audits flagged one-click credit. Examples of what a deed rule may combine: a prediction she made, then
   checked by the world (she bet where the light would land, `EVT_SPOT_MOVED` with cause `player` confirms it); a
   result she held (a target lit by her, `EVT_LIGHT_ON_TARGET` with cause `player`, kept for some seconds); the cart
   cutting a beam she had aimed, while she watched (`EVT_BEAM_BLOCKED`) as part of the 'blocks' deed. Events with
   cause `shown` are never evidence of her own deed. The kit never calls `gain`. Keep these rules in one place in
   `day.js`, reviewed like the lines.
5. **Clock, seeds and attempts.** Drive `kit.setHour(h, 'clock')` from the day clock and `kit.newDay(day)` at day
   start. Her changes go through `kit.setMirrorDeg(id, deg, 'player')`; a hint's demonstration uses cause `'shown'`.
   Call `kit.commitAttempt()` when she releases the control or presses a button: one try, one record.
6. **Teacher log.** `kit.W.attempts` holds every committed try with the hour, the angle, where the light landed and
   `help` (alone, hinted, shown).
   Merge it with the core's deeds and (from round 8) beliefs.

## Checker list after the merge
- [ ] One light rule only: grep shows no second ray tracer; the adapter wraps the game's rule.
- [ ] `node --test test/kit.test.mjs` passes inside the game repo (copy the test, point it at the game's data).
- [ ] Reflectance comes from data per object (mirror about 0.9, ice about 0.08); no global bounce factor.
- [ ] A "show me" never appears as cause `player`, and a slider drag makes one attempt.
- [ ] No event fires twice for one change (watch the bus log while standing still for 30 s: only creature choices).
- [ ] The cat leaves a missing spot within one frame and sleeps after ten seconds of searching.
- [ ] The snowman does not melt from a beam swept across it; it melts after about three seconds of steady light.
- [ ] A beam off the rink reaches the neighbour's window only where the angle allows it.
- [ ] No idea is credited by the kit; the routes 1 to 10 still pass.
- [ ] 1366x768 and 1920x1080: the toys never cover the day panel or the radar; fps on the low tier unchanged.

## Not done, and why
- The kit does not draw anything in the game; drawing belongs to the game's renderer and cut-outs.
- The dialogue engine (round 8) is not in the kit; the kit's events are its inputs.
- Real children, a Chromebook and sound: not verified.
