# Method guide for the Rjukan game (adapted 2026-11-30 from Jonatan's Spanish guide)

The original guide ("Guía para aplicar los mecanismos de diseño del juego de Rjukan", 30 Nov) was written for a 2D
prototype with its own 18-sheet spreadsheet and its own cast. Its method is right for this game; its world is not.
This file keeps the method, maps the names, and lists where the real plan overrides it.

## Layers (they add up; the only real choice is how each character decides)
| Layer | Mechanisms | Question it answers |
|---|---|---|
| Data | Data-driven design | Where do values live and who changes them? |
| World | Tags and rules, events, emergent systems | How do things affect each other? |
| Characters | Utility, state machines; recorded lines chosen by rules | What does each one do and say? |
| Experience | The loop, predict then test, feedback, progression, rewards, learning | Why does she keep playing, and what does she learn? |
| Process | Debug panel, tests with children, AI for drafting data | How do we improve it fast? |

## Rules for everything
1. Fun even without the lesson. If a choice turns the game into a disguised lesson, revisit it.
2. Every system serves one of the ideas (straight lines, blocking and shadow, reflection and equal angles, the sun
   moving, making versus returning light) or the fun. Otherwise it goes.
3. Physics is its own layer: the sun for 20 January at 59.9 N and the beam do not depend on the visuals.
4. Program rules, not results. If you are writing a scene case by case, look for a tag or an event.
5. Data decides: no new design number in code. Values live in data files, loaded and validated at start.
6. Simple before complete: choose what a small team can maintain.

## IDs
Use the prefixes from the original guide in all new data: LUG_ places, VAR_ variables, SIS_ systems, ETQ_ tags,
OBJ_ objects, REG_ rules, EVT_ events, REA_ reactions, PER_ characters, ACC_ actions, RUT_ routines, FAC_ utility
factors, ALE_ random events, OBV_ goals, PIS_ hints. Existing game ids and `open.day.*` text keys stay; map them.

## Names: the guide's cast against this game's (no new characters)
| Guide | This game | Role carried over |
|---|---|---|
| Solveig, grandmother without sun in her window | The grandfather | Wants sun in his window; the emotional goal |
| Lars, the baker | The baker | Light on the loaves; rewards and humour |
| Kari, the teacher who asks | The grandfather's questioning voice; Thor names ideas after a deed | Asks, never lectures |
| Emil and Astrid, the friend and the girl | The children at break | Challenges, play, the child who asks her to explain |
| Per, the neighbour bothered by light | The neighbour | Dazzled by a stray beam; mischief |
| Bjørn, the dog who guides | The cat | Runs toward the right mirror as the level-1 hint |
| Mons, the cat | The cat | Sleeps in the sun, flees a beam in the face |
| Henrik, the operator and tutorial | Thor at the ledge; the cable-car operator for history | Fixed sequence (state machine) |
| Pigeons | Birds as props | Drift to the warm patch |

## How characters decide
- **Utility** for people who move and react (villagers, the baker, the children, birds): factor rows with points,
  scaled by a trait (trait / 50, 50 neutral); routines add points at their hours and can be broken by something more
  important; re-decide every few seconds or on a relevant event, never every frame. Seeded randomness per day.
- **State machine** for the cat and fixed sequences (Thor's gate), fewer than five states, defined in data.
- **Recorded lines** for anyone who teaches: chosen by the dialogue rules (filters first, then a deterministic score,
  then the first matching line). No randomness. This is the one addition to the guide's two mechanisms, and it
  governs words only, not movement.
- Sleep and routines follow the clock, not the sun: in Rjukan in January the sun is behind the mountain most of the day.

## World: tags, rules, events, emergence
- Rules act on tags, never on names: whatever has ice melts under steady light; whatever is reflective sends light on
  at the same angle; whatever is opaque blocks and shadows. A new object is a data row with tags; if it needs new code,
  the design is wrong.
- One event bus. Each system publishes and listens to what its data says. Reactions carry a condition, a chance and a
  delay. A developer log shows every event with its code; the child never sees codes.
- Emergence: no scripted scene where rules and events can produce the effect. Prefer chains the child can see from her
  camera. If a chain becomes annoying or breaks a goal, change chances in data before touching code.

## Experience (the weakest layer, the most valuable work)
The loop, written in code and docs: observe, predict, act, see the result, understand and be rewarded.
- **Predict before testing** (the existing bet is the start): optional, more reward; compare guess and result in
  words ("you thought the bakery, it landed on the square"); track the hit rate per idea as the main learning measure.
- **Clear feedback**: under half a second, in the world (beam, glint, sound); explanation through characters, not
  text; show the angles in and out at the mirror in the first goals.
- **Progression**: a data map of what each goal unlocks; an unlock brings a new possibility (a second mirror teaches
  bounces), not just an object.
- **Difficulty**: three or four goals per level, one new idea per step, then a goal that combines it with an earlier
  one. Every goal has at least hint levels 1 and 2. If most children need level 3, the goal is misplaced.
- **Rewards**: the town changes and stays changed (more people in the square, the grandfather in his window light,
  the café's table outside). Reward curiosity: toys, mischief, secrets. No abstract points as the main prize.
- **Learning built in**: after a deed, one short "why did it work?" by a character; no text to read before playing;
  the idea is named after she used it. Validate the physics with a teacher.

## Process
- A hidden debug panel in the real game: hour, dial month, mirror angles, a character's traits and weights; jump to
  any goal, force any event. What works in the panel goes back to the data.
- AI drafts rows (lines, objects with tags, hints) for review by a person; never decides logic, goals or physics.
- Test with three to five 11-year-olds as soon as two toys are in: watch without helping; cross what you see with the
  attempt log.

## Not to do
No design numbers in code. No scripted scenes where rules suffice. No third way of moving characters. No AI in the
logic, goals or physics, and none speaking to the child this round. No codes or long text shown to the child. No
change of a data value without a note of who and why.
