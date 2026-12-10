# Build plan and status

This follows the `make-game` loop from wharton-generative-ai-labs/gamedev-skillset: greybox the feel
first, then build one vertical slice per milestone with screenshot checks and a broken-check, and
finish with a human-path gate that only a person can sign off.

The brief said not to keep asking for permission, so each loop below was signed off by
automated checks (unit tests, headless playtests, screenshots I reviewed). These sign-offs are
**provisional**. The human-path gate at the end is for you.

## Loop status

| # | Slice | Evidence | Sign-off |
|---|---|---|---|
| 1 | Valley, town, movement, camera, game shell (title, pause, settings) | `m1` playtest: walk, run, jump, wall stop; screenshots of the title, town and ledge | provisional (automated) |
| 2 | Real sun (NOAA) and mountain shadow | `solar.test.ts`; town shaded and ledge sunlit in the screenshots | provisional (automated) |
| 3 | Mirrors: carry, place, rotate, stands, sockets | `m3`: pick up → place → adjust → attach | provisional (automated) |
| 4 | Light simulation: materials, relays, blocking, heat, lens, prism | `optics`/`lightsim` tests; `beam`, `block` and `cafeback` playtests | provisional (automated) |
| 5 | Living town: routines, reactions, Hebrew dialogue, gifts | `nav.test.ts`, dialogue-fact tests; `m5` playtest | provisional (automated) |
| 6 | Notebook rules, hints, opportunities (validated), save/load, telemetry | `rules.test.ts`; `m6`: every opportunity solved by building it; save → reload → continue | provisional (automated) |
| 7 | Atmosphere, polish, single-file build, README, acceptance run | `accept` playtest: 12/12 pass, 0 errors; single file boots, published as an artifact | provisional (automated) |

## Human-path gate (please do these yourself; automation cannot judge them)

1. **Feel**: walk around for two minutes. Do the speed, camera and jump feel good for a child?
2. **Discovery without help**: give the game to an 11-year-old with no explanation. Do they find
   the sunlit ledge within ~5 minutes? Do they understand that the mirror sends the light?
3. **Hebrew**: read the dialogue lines and notebook entries. Are they natural for an 11-year-old?
   Is anything stiff or wrong?
4. **Reading the light**: is the beam easy enough to see from the ledge and from the town? Is the
   patch on the wall clear?
5. **Aiming**: is aiming with A/D and W/S plus the mouse frustrating or fun? Is it easy to land
   the light on a window?
6. **People**: do the reactions (thanks, "you're dazzling me", Kari's shadow) feel alive or
   repetitive?
7. **Speech**: turn on speech in settings. Is there a Hebrew voice, and does it sound acceptable?
8. **Performance**: does it run smoothly on the computer the children will use? If not, set
   graphics to low.
9. **Save**: close the tab in the middle of play and reopen it. Does "Continue" bring you back?
