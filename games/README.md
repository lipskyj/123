# The Game Shelf

Learning games in Hebrew (some also in English and Spanish), each in its own folder, with one home page.
Live: https://lipskyj.github.io/123/games/

| Game | What students practise | Where their thinking shows |
|---|---|---|
| [Rjukan · The Game of Light](rjukan/) | Scientific inquiry, reasoning from evidence, light and reflection | The guess before each experiment against the explanation after it, and whether the townspeople were convinced. |
| [Masada · The Water Journey](masada/) | Energy and work, planning with a limited resource, history and geography | The jars that are left, and the law each student chose to explain an experiment. |
| [Caesarea · The Game of Sound](caesarea/) | Sound waves, controlled experiments, listening | What the student changed in each trial, and what they expected before pressing. |
| [Yitzhak in Odessa · 1881](odessa-1881/) | Historical thinking, judgement when loyalties clash | The answer in March against the answer in May, and what they write to the person they let down. |
| [1881 · Go Forth](1881/) (English) | Historical thinking, seeing other points of view, identity and belonging | How the student moves the belonging meter after each stop, and how they sort the pros and cons of each path. |
| [CEO for a Day](ceo-day/) | Curiosity, giving reasons, owning a decision | The day ends with a mirror: what you asked, what it uncovered, and which decisions had a reason. |
| [Four Minutes in the Office](ceo-office/) | Telling claims from evidence, deciding against the clock | Which source backs each decision, and a summary to copy for the teacher. |
| [Prime Minister for a Day](pm-for-a-day/) | Civics, competing interests, public responsibility | What made the agenda, who heard it from you first, and which front page you earned. |
| [What Did Your Words Do?](talk/) | Listening, empathy, open questions | What the student saw in the face, how they explained it, and what they expected from someone new. |
| [Seven Days to the Seder](seven-days/) | Reading sources critically, combining clues, geography | Where they flew first, and which two clues they chose as proof. |

## How it is built
- Static files, no build step to play. Serve the repository (`python3 -m http.server 8000`) and open `/games/`.
- `build/games.json` holds every text of the home page. After a change run `python3 games/build/hub.py` and `python3 games/build/make.py`.
- `shared/cast/` holds the people used by Rjukan, Masada and Caesarea. The games need it next to them.
- `ceo-day/js/script.js` holds the written answers used when the game runs outside Claude. Inside Claude the people answer freely.
- `1881/index.html` only loads `1881/game.html` together with its pictures, so the back link and the counting sit in `game.html` (`"page"` in `build/games.json`).
- A game marked `"alone": true` in `build/games.json` shows no link back to the other games (Seven Days, by request).
- `shared/count.js` counts visits and playing time for the maker's stats page, with no names, and tells players so on the opening screen. It uses the `id` and `he` name from `build/games.json`. Seven Days has its own copy, because it also reports steps. To leave your own visits out, open a game once with `?nostats=1`.

## Credits
People: Microsoft Rocketbox (MIT, see `shared/cast/LICENSE-characters.txt`). Some movement data: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217. Fonts: Heebo, Secular One and others under the SIL Open Font License. 3D: three.js (MIT).
