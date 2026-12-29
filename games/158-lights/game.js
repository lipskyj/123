// The order of the game. Every stage: the student commits first, then the world answers.
import { Globe, index } from './globe.js';
import { WORLDS, ROADS, USSR, ISO, SOURCES } from './data.js';
import { JARS, JARBOX } from './jars.js';

// #tour: for showing the game to adults; the reasons are welcome but not required
const TOUR = location.hash === '#tour';
const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), KEY = 'lights158-v1';
const g = window.__g = new Globe($('globe'), $('room')), TODAY = WORLDS[2026];
const S = window.__s = { stage: 'title', pick: 0, holding: null, mode: 'look', log: {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S.log)); } catch {} };
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const lights = n => n === 1 ? 'אור אחד' : n + ' אורות';

// --- sound: small glass notes ---
let ac, on = true;
function clink(up = 1, v = .05) { if (!on) return; try { ac ||= new AudioContext(); const t = ac.currentTime, f = (1500 + Math.random() * 900) * up; for (const [m, a, d] of [[1, 1, .22], [2.76, .5, .12], [5.4, .25, .06]]) { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = f * m; e.gain.setValueAtTime(v * a, t); e.gain.exponentialRampToValueAtTime(1e-4, t + d); o.connect(e).connect(ac.destination); o.start(t); o.stop(t + d); } } catch {} }
$('sound').onclick = () => { on = !on; $('sound').textContent = on ? 'צליל פועל' : 'צליל כבוי'; $('sound').setAttribute('aria-pressed', on); };

// --- the jar on the desk ---
Object.assign($('jar').style, { left: JARBOX[0] + 'px', top: JARBOX[1] + 'px', width: JARBOX[2] + 'px', height: JARBOX[3] + 'px' });
const jars = JARS.map(n => { const i = new Image(); i.src = `jar_${n}.webp`; i.alt = ''; $('jar').append(i); return [n, i]; });
function jar(n) { let best = null; if (n > 0) for (const j of jars) if (!best || Math.abs(j[0] - n) < Math.abs(best[0] - n)) best = j; for (const j of jars) j[1].classList.toggle('on', j === best); }

const stage = s => { S.stage = s; document.body.dataset.stage = s; };
const year = (n, t) => { $('yearN').innerHTML = `<bdi dir="ltr">${n}</bdi>`; $('yearT').textContent = t; };
const task = t => { $('task').textContent = t; };
function card(html) { const c = $('card'); c.hidden = !html; c.innerHTML = html || ''; c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; c.scrollTop = 0; return c; }
const on1 = (id, f) => { $(id).onclick = f; };
const tall = () => innerWidth < innerHeight; const look = (x, y, z) => { g.goal = tall() ? { x: .275, y: .47, z: 1 } : { x, y, z }; }; // on a phone the whole globe stays in the middle, above the card
const PLAY = [.44, .455, 1.16];

// --- choosing a country, pouring into it and taking out of it ---
function select(iso) { S.pick = iso; g.hot(iso); $('tag').hidden = !iso; if (iso) tag(); }
function tag() { if (!S.pick) return; $('tagN').textContent = g.counts()[S.pick] || 0; $('tagT').textContent = index[S.pick].name; }
const left = () => TODAY.total - Object.values(g.counts()).reduce((a, b) => a + b, 0);
function pour(iso) { if (left() <= 0) { task('הצנצנת ריקה. אפשר להחזיר אורות ממדינה אחרת.'); return false; } g.pour(iso, () => clink()); changed(); return true; }
function take(iso) { if (S.only && iso !== S.only) return false; if ((g.counts()[iso] || 0) <= (S.only ? 1 : 0)) return false; g.take(iso); clink(.6, .03); changed(); return true; }
function changed() {
  tag(); if (S.mode === 'pour') { const n = left(); jar(n); year('היום', n ? (n === 1 ? 'נשאר ' : 'נשארו ') + lights(n) : 'כל האורות על הגלובוס'); $('done').disabled = n > 10; $('done').textContent = n > 10 ? 'עוד ' + lights(n) : 'זו התשובה שלי'; $('rest').hidden = !(n > 0 && n <= 10); if (n > 0) task('פזרו את האורות במקומות שבהם יהודים חיים היום'); }
  if (S.mode === 'take') { const n = g.counts()[ISO.IL] || 0; $('ilN').textContent = n; $('done').disabled = n === TODAY.lights[ISO.IL]; }
}
function hold(iso, f) { stop(); let gap = 190, n = 0; const go = () => { if (!f(iso)) return stop(); n++; gap = Math.max(34, gap * .9); S.holding = setTimeout(go, gap); }; go(); }
const stop = () => { clearTimeout(S.holding); S.holding = null; };
for (const [id, f] of [['more', () => pour(S.pick)], ['less', () => take(S.pick)]]) { const b = $(id); b.onpointerdown = e => { e.preventDefault(); if (S.mode === 'take' && id === 'more') { if ((g.counts()[ISO.IL] || 0) < 72) { g.pour(ISO.IL, () => clink()); changed(); } return; } hold(S.pick, f); }; b.onclick = e => { if (e.detail === 0) { if (S.mode === 'take' && id === 'more') { if ((g.counts()[ISO.IL] || 0) < 72) { g.pour(ISO.IL); changed(); } } else f(); } }; }
addEventListener('pointerup', stop); addEventListener('blur', stop);

const cv = $('globe'); let P = null;
cv.onpointerdown = e => { if (S.busy || S.stage === 'title' || S.stage === 'load') return; cv.setPointerCapture(e.pointerId); const h = g.hit(e.clientX, e.clientY); P = { x: e.clientX, y: e.clientY, h, far: 0, t: performance.now() }; $('name').hidden = true;
  if (S.mode === 'pour' && h > 0) P.timer = setTimeout(() => { if (P && P.far < 8) { P.poured = true; select(h); hold(h, pour); } }, 230); };
cv.onpointermove = e => {
  if (P) { const dx = e.clientX - P.x, dy = e.clientY - P.y; P.x = e.clientX; P.y = e.clientY; P.far += Math.abs(dx) + Math.abs(dy); if (P.far > 8 && !P.poured) { clearTimeout(P.timer); cv.classList.add('drag'); P.v = Math.max(-80, Math.min(80, g.drop(dx, dy) * 60)); P.last = performance.now(); } return; }
  if (S.busy || e.pointerType === 'touch' || S.stage === 'title' || S.stage === 'load') return; const h = g.hit(e.clientX, e.clientY), n = $('name'); cv.classList.toggle('pour', h > 0); if (h > 0 && h !== S.pick) { g.hot(S.mode === 'look' || S.mode === 'road' || S.mode === 'thread' ? h : S.pick); n.hidden = false; n.textContent = label(h); n.style.transform = `translate(${e.clientX + 16}px,${e.clientY + 18}px)`; } else { n.hidden = true; g.hot(S.pick); } };
cv.onpointerup = cv.onpointercancel = e => { if (!P) return; clearTimeout(P.timer); stop(); cv.classList.remove('drag'); const p = P; P = null; if (p.far > 8) { if (!p.poured) g.spin = performance.now() - p.last < 90 ? p.v || 0 : 0; return; } if (p.poured) return; if (p.h > 0) click(p.h); };
cv.onpointerleave = () => { $('name').hidden = true; };
function label(iso) { if (S.mode === 'pour' || S.mode === 'take') return index[iso].name; if (S.year < 2000 && USSR.includes(iso)) { const c = g.counts(); return 'ברית המועצות: ' + lights(USSR.filter(k => S.year < 1940 ? k !== ISO.LT && k !== ISO.LV : true).reduce((a, k) => a + (c[k] || 0), 0)); } const n = g.counts()[iso] || 0; const s = WORLDS[S.year]?.small?.[iso]; return index[iso].name + ': ' + (s ? 'פחות מאור אחד' : n ? lights(n) : 'פחות מאור אחד'); }
function click(iso) { if (S.mode === 'pour') { select(iso); pour(iso); } else if (S.mode === 'take') { if (iso === ISO.IL) take(iso); } else if (S.mode === 'road') road(iso); else if (S.mode === 'thread') thread(iso); }
g.onframe = () => { if (!S.pick || $('tag').hidden) return; const p = g.where(S.pick), t = $('tag'), n = g.counts()[S.pick] || 0; t.style.visibility = p.away ? 'hidden' : 'visible'; const w = t.offsetWidth, x = Math.max(8, Math.min(innerWidth - w - 8, p.x - w / 2)), y = Math.max(8, p.y - t.offsetHeight - 14 - 5.5 * Math.cbrt(n) * g.view.z * innerHeight / 768); t.style.transform = `translate(${x}px,${y}px)`; };
const names = Object.values(index).filter(c => c.name && c.iso !== 275 && c.iso !== 10).sort((a, b) => a.name.localeCompare(b.name, 'he')); $('names').innerHTML = names.map(c => `<option value="${esc(c.name)}">`).join('');
const go = () => { const c = names.find(c => c.name === $('q').value.trim()); if (c) { $('q').value = ''; g.faceTo(c.iso, .9); if (S.mode === 'pour') select(c.iso); else click(c.iso); } }; $('q').oninput = go; $('find').onsubmit = e => { e.preventDefault(); const v = $('q').value.trim(), c = v && names.find(c => c.name.startsWith(v)); if (c) { $('q').value = c.name; go(); } };
$('src').onclick = () => { $('sources').innerHTML = `<h2>מאיפה המספרים</h2><p>כל מספר כאן הוא הערכה, מעוגלת לאורות של 100,000 איש. המפה (Natural Earth) מראה את גבולות היום גם כשהשנה היא 1948 או 1939, והמספר של ישראל כולל את היהודים שחיים ביהודה ושומרון. בין 1939 ל-1945 הסכום ירד ב-56 אורות ולא ב-60, כי באותן שנים גם נולדו ילדים, והמספרים הם הערכות. אור קטן אומר: פחות מ-100,000. בברית המועצות הסכום מהמקור, והחלוקה בין הרפובליקות משוערת.</p><ul>${SOURCES.map(([t, u]) => `<li>${t}<br><a href="${u}">${u.split('/')[2]}</a></li>`).join('')}</ul><button class="go" type="button">סגירה</button>`; $('sources').showModal(); $('sources').querySelector('.go').onclick = () => $('sources').close(); };

// --- 1. today: the guess ---
async function guess() {
  stage('guess'); $('top').hidden = false; $('find').hidden = false; look(...PLAY); g.clear(); jar(158); S.mode = 'pour'; S.year = 2026; S.only = 0;
  card(`<h2>איפה חיים היהודים?</h2><p>לחיצה על מדינה מוסיפה אור. לחיצה ארוכה ממשיכה להוסיף.</p><p>גרירה מסובבת את הגלובוס.</p><p class="small" id="rest" hidden>אפשר לסיים גם עכשיו. מה שנשאר בצנצנת ייחשב "שאר העולם".</p><button class="go" id="done" type="button" disabled></button>`); changed(); on1('done', reveal); g.face(8, 30, 1.6);
}
// --- 2. today: the answer ---
async function reveal() {
  const mine = g.counts(), jarLeft = left(); S.log.guess = mine; S.mode = 'look'; S.busy = true; select(0); $('find').hidden = true; task(''); card(''); stage('reveal'); year('היום', 'איפה הם באמת');
  const real = TODAY.lights, rows = Object.keys({ ...real, ...mine }).map(k => ({ k: +k, m: mine[k] || 0, r: real[k] || 0 })); const other = rows.filter(r => !r.r).reduce((a, r) => a + r.m, 0) + jarLeft, hit = rows.reduce((a, r) => a + Math.min(r.m, r.r), 0) + Math.min(6, other);
  S.log.hit = hit; save(); const big = rows.sort((a, b) => Math.abs(b.r - b.m) - Math.abs(a.r - a.m))[0]; S.log.big = big;
  g.face(-22, 34, 1.4); jar(0); const m = g.morph(TODAY); const c = setInterval(() => clink(1, .025), 90); await m; clearInterval(c); S.busy = false;
  if (Math.abs(big.r - big.m) > 2) g.faceTo(big.k, 1.4);
  const top = [ISO.IL, ISO.US, ISO.FR, ISO.CA]; if (!top.includes(big.k)) top.push(big.k);
  const gap = Math.abs(big.r - big.m) > 2;
  card(`<p class="big">${hit}</p><p><b>מתוך 158 אורות כבר היו במקום הנכון.</b> השאר עברו למקומם.</p><table><tr><th></th><th>שלכם</th><th>היום</th></tr>${top.map(k => `<tr class="${k === big.k && gap ? 'top' : ''}"><td>${index[k].name}</td><td>${mine[k] || 0}</td><td>${real[k] || 0}</td></tr>`).join('')}<tr><td>שאר העולם</td><td>${158 - top.reduce((a, k) => a + (mine[k] || 0), 0)}</td><td>${158 - top.reduce((a, k) => a + (real[k] || 0), 0)}</td></tr></table><p><b>ישראל וארצות הברית: 135 מתוך 158.</b></p>
  <label for="why">${gap ? `ההפתעה הגדולה: ${index[big.k].name}. מה גרם לכם לחשוב אחרת?` : 'קרוב מאוד. איך ידעתם?'}</label><textarea id="why" maxlength="220"></textarea><button class="go" id="next" type="button" ${TOUR ? "" : "disabled"}>המשך</button>`);
  $('why').oninput = () => { $('next').disabled = !TOUR && $('why').value.trim().length < 3; }; on1('next', () => { S.log.why = $('why').value.trim(); save(); back(); });
}
// --- 3. Israel in 1948: the guess with the hands ---
async function back() {
  stage('take'); S.mode = 'take'; S.only = ISO.IL; await g.faceTo(ISO.IL, 1.2); look(.43, .445, 1.3); year('היום', 'בישראל 72 אורות'); select(ISO.IL);
  task('הוציאו מישראל אורות, עד שיישאר מה שהיה בה בסוף\u00a01948');
  card(`<h2>סוף 1948. המדינה בת כמה חודשים.</h2><p>כמה אורות היו בה?</p><p class="big" id="ilN">72</p><p class="small">כל אור הוא 100,000 יהודים. לחיצה ארוכה על המינוס ממשיכה להוציא.</p><button class="go" id="done" type="button" disabled>זו התשובה שלי</button>`); changed(); on1('done', y1948);
}
async function y1948() {
  const n = g.counts()[ISO.IL]; S.log.il = n; save(); S.mode = 'look'; S.only = 0; S.busy = true; select(0); task(''); card(''); stage('y1948'); look(...PLAY); year(1948, ''); S.year = 1948; g.face(8, 34, 2); const c = setInterval(() => clink(.8, .02), 120); await g.morph(WORLDS[1948]); clearInterval(c); S.busy = false; year(1948, '114 אורות בעולם');
  card(`<p class="big">8</p><p><b>בסוף 1948 חיו בישראל כ-750,000 יהודים.</b> ${n === 8 ? 'בדיוק כמו שהשארתם.' : `אתם השארתם ${lights(n)}.`}</p><p>כמעט חצי מיהודי העולם חיו אז בארצות הברית.</p><p class="small">ערב הקמת המדינה היו כאן כ-630,000. גם העלייה כבר התחילה.</p><button class="go" id="next" type="button">תשע שנים קודם</button>`); on1('next', y1939);
}
// --- 4. 1939: no guess, no score, nothing to click on the globe ---
const say = async (t, b) => { const q = $('quiet'); q.classList.remove('on'); await wait(q.textContent ? 1300 : 50); q.innerHTML = t + (b ? `<br><button type="button" id="qb">${b}</button>` : ''); q.classList.add('on'); if (b) await new Promise(r => { $('qb').onclick = r; }); };
async function y1939() {
  stage('y1939'); S.busy = true; card(''); S.year = 1939; g.nightGoal = 1; year(1939, ''); look(.36, .455, 1.16); g.face(18, 42, 2.4); await g.morph(WORLDS[1939], { spread: 2, dur: 1.4 }); year(1939, '166 אורות');
  await say('166 אורות.<br>יותר מאי פעם.', 'להמשיך'); await say('');
  const keep = WORLDS[1945].keep, out = []; for (const k in keep) { const l = g.of(+k); if (!keep[k] && l[0]) l[0].left = true; out.push(...l.slice(keep[k])); } out.sort(() => Math.random() - .5); year('1939–1945', '');
  out.forEach((b, i) => { b.wait = i * .17; b.slow = 1.4; if (b.left) b.sizeG = .42; else b.litG = 0; }); g.dirty = true; await wait(out.length * 170 + 1800);
  year(1945, '110 אורות'); await say('בשואה נרצחו כשישה מיליון יהודים.<br>כל אור הוא 100,000 בני&nbsp;אדם.'); await wait(3600);
  await say('עד היום לא חזרנו ל-166.', 'להמשיך'); const q = $('quiet'); q.classList.remove('on'); await wait(900); q.textContent = ''; g.nightGoal = 0; dark();
}
// --- 5. where did the lights go? ---
const FREE = [ISO.MA, ISO.IQ, ISO.RO, ISO.RU];
const done = () => Object.keys(S.log.roads).length, from = k => k === ISO.RU ? [ISO.RU, ISO.UA, ISO.BY] : [k], land = k => k === ISO.RU ? 'ברית המועצות' : index[k].name;
async function dark() {
  stage('dark'); S.busy = true; look(...PLAY); year(1948, '114 אורות'); S.year = 1948; g.beads.forEach(b => { if (b.litG === 0) { b.gone = true; b.sizeG = 0; b.slow = 1; } }); await g.morph(WORLDS[1948], { spread: 1.2, dur: 1 }); S.busy = false; S.log.roads = {}; S.from = 0; S.mode = 'road'; g.face(20, 36, 1); pickDark();
}
function pickDark() {
  year(1948, '114 אורות'); S.from = 0; select(0); $('find').hidden = true;
  if (S.log.roads[ISO.DZ] && !S.more) return why();
  // one community of the student's choice, then Algeria, which breaks the pattern
  const list = done() && !S.log.roads[ISO.DZ] ? [ISO.DZ] : FREE.filter(k => !S.log.roads[k]); S.open = list; S.more = false; g.ring(list); task(list.length > 1 ? 'בחרו קהילה אחת' : '');
  card(`<h2>${list[0] === ISO.DZ ? 'ועכשיו אלג׳יריה' : 'לאן הלכו האורות?'}</h2><p>${list[0] === ISO.DZ ? 'גם כאן נשארו היום מעט מאוד יהודים.' : 'ב-1948 היו כאן קהילות גדולות. היום רוב האורות האלה במקום אחר.'}</p><div class="row">${list.map(k => `<button class="${list.length > 1 ? 'pick' : 'go'}" type="button" data-k="${k}">${list.length > 1 ? land(k) : 'לאן הם הלכו?'}</button>`).join('')}</div>`); $('card').querySelectorAll('[data-k]').forEach(b => { b.onclick = () => { g.faceTo(+b.dataset.k); road(+b.dataset.k); }; });
}
async function road(iso) {
  if (S.busy) return;
  if (!S.from) { if (iso === ISO.UA || iso === ISO.BY) iso = ISO.RU; if (!S.open.includes(iso)) return; S.from = iso; g.ring([iso]); select(iso); $('tagN').textContent = from(iso).reduce((a, k) => a + g.of(k).length, 0); $('tagT').textContent = land(iso); $('tag').classList.add('look'); $('find').hidden = false; task(`לאן עברו רוב העוזבים מ${land(iso)}? לחצו על המדינה`); card(`<h2>${land(iso)}, 1948</h2><p>${lights(from(iso).reduce((a, k) => a + (WORLDS[1948].lights[k] || 0), 0))}. לאן הם הלכו?</p><p class="small">סובבו את הגלובוס ולחצו על המדינה שאליה, לדעתכם, הגיעו רובם.</p>`); return; }
  if (from(S.from).includes(iso)) return; const f = S.from, R = ROADS[f]; S.busy = true; S.log.roads[f] = iso; save(); $('find').hidden = true; task(''); g.ring([]); select(0); const mid = (a, b, d) => { const p = index[a], q = index[b], dl = ((q.lo - p.lo) % 360 + 540) % 360 - 180; return g.face(p.lo + dl / 2, (p.la + q.la) / 2 + 2, d); }; await mid(f, iso, .8); g.arc(f, iso, { w: .0035, color: 0xffffff, grow: .7 }); clink(.7); await wait(1000);
  g.arc(f, R.main, { w: .0055, color: 0xffc04a, grow: 1.8 }); const l = from(f).reverse().flatMap(k => g.of(k)); let i = 0; for (const k in R.to) for (let n = 0; n < R.to[k]; n++) { const b = l[l.length - 1 - i]; if (!b) break; const to = g.slot(+k, g.of(+k).length); Object.assign(b, { iso: +k, from: b.to.clone(), to, t: 0, d: 2, wait: i * Math.min(.35, 2 / l.length), land: () => clink() }); i++; } g.glowDirty = true; mid(f, R.main, 1.6); await wait(3400); S.busy = false; year(R.year, '');
  const same = iso === R.main; card(`<h2>${land(f)} ← ${index[R.main].name}</h2><p class="small"><bdi dir="ltr">${R.when}</bdi></p><p>${same ? 'לשם חשבתם שהלכו, ולשם אכן הגיעו רובם.' : `הקו הלבן שלכם הוביל ל${index[iso].name}. רוב העוזבים הגיעו ל${index[R.main].name}.`}</p><p>${R.text}</p>${R.doubt ? `<p class="small">${R.doubt}</p>` : ''}<div class="row"><button class="go" id="next" type="button">המשך</button>${f === ISO.DZ || (S.log.roads[ISO.DZ] && done() < 5) ? '<button class="quiet" id="another" type="button">עוד קהילה</button>' : ''}</div>`); const on2 = () => { g.noArcs(); $('tag').classList.remove('look'); pickDark(); }; on1('next', on2); if ($('another')) on1('another', () => { S.more = true; on2(); });
}
function why() {
  stage('why'); g.ring([]); S.mode = 'look'; task(''); g.face(18, 38, 1.4); for (const k of [...FREE, ISO.DZ]) g.arc(k, ROADS[k].main, { w: .0055, grow: 1.4 });
  card(`<h2>ארבע דרכים לישראל, אחת לצרפת</h2><label for="hyp">למה דווקא יהודי אלג׳יריה הגיעו ברובם לצרפת? כתבו השערה.</label><textarea id="hyp" maxlength="220"></textarea><button class="go" id="next" type="button" ${TOUR ? "" : "disabled"}>לבדוק את ההשערה</button>`); $('hyp').oninput = () => { $('next').disabled = !TOUR && $('hyp').value.trim().length < 3; };
  on1('next', () => { S.log.hyp = $('hyp').value.trim(); save(); card(`<h2>רמז משנת 1870</h2><p>ב-1870 נתנה צרפת אזרחות לרוב יהודי אלג׳יריה. כשעזבו ב-1962, הם היו אזרחים צרפתים כבר כמעט מאה שנה.</p>${S.log.hyp ? `<p class="small">ההשערה שלכם:</p><blockquote>${esc(S.log.hyp)}</blockquote>` : ''}<label>ההשערה שלכם מול הרמז:</label><div class="row">${['מתחזקת', 'משתנה', 'נופלת'].map(t => `<button class="pick" type="button">${t}</button>`).join('')}</div>`); $('card').querySelectorAll('.pick').forEach(b => { b.onclick = () => { S.log.hyp2 = b.textContent; save(); together(); }; }); });
}
// --- 6. today again: a thread between Israel and one community ---
async function together() {
  stage('together'); g.noArcs(); card(''); S.busy = true; S.year = 2026; year('היום', '158 אורות'); g.face(0, 34, 2.4); await g.morph(TODAY); S.busy = false; S.mode = 'thread'; $('find').hidden = false; task('בחרו מקום אחד בעולם שיש בו אור');
  card(`<h2>עם אחד, 158 אורות</h2><p>כמעט חצי בישראל, קצת יותר מחצי במקומות אחרים.</p><p>סובבו את הגלובוס ולחצו על מקום אחד שהייתם רוצים להכיר מישהו בגילכם שחי בו.</p>`);
}
function thread(iso) {
  if (iso === ISO.IL || S.busy) return; if (!g.of(iso).length && !g.beads.some(b => b.iso === iso && !b.gone)) { task('ב' + index[iso].name + ' יש פחות מ-5,000 יהודים, או שאין עליה נתון כאן. בחרו מקום אחר'); return; }
  const had = $('ask')?.value || ''; S.log.to = iso; task(''); g.noArcs(); g.arc(ISO.IL, iso, { w: .006, color: 0xffc04a, grow: 1.1 }); clink(.7); const a = index[iso], b = index[ISO.IL], dl = ((a.lo - b.lo) % 360 + 540) % 360 - 180; g.face(b.lo + dl / 2, (a.la + b.la) / 2 + 2, 1.4);
  card(`<h2>ישראל – ${index[iso].name}</h2><p>${{ [ISO.US]: '63 אורות', [ISO.FR]: '4 אורות', [ISO.CA]: '4 אורות', [ISO.GB]: '3 אורות', [ISO.AR]: '2 אורות' }[iso] || (TODAY.lights[iso] ? 'אור אחד' : 'קהילה קטנה מאור אחד')}.</p><label for="ask">מה הייתם שואלים שם מישהו בגילכם?</label><textarea id="ask" maxlength="220"></textarea><button class="go" id="next" type="button" ${TOUR ? '' : 'disabled'}>סיום</button>`); $('ask').value = had; const f = () => { $('next').disabled = !TOUR && $('ask').value.trim().length < 3; }; f(); $('ask').oninput = f; on1('next', () => { S.log.ask = $('ask').value.trim(); save(); end(); });
}
async function end() {
  stage('end'); S.mode = 'look'; $('find').hidden = true; task(''); const L = S.log;
  card(`<h2>הדף שלכם</h2><dl><dt>אורות במקום, בניחוש הראשון</dt><dd>${L.hit} מתוך 158</dd><dt>ההפתעה הגדולה, ${index[L.big.k].name}</dt><dd class="hand">${esc(L.why || 'לא כתבתם')}</dd><dt>ישראל ב-1948</dt><dd>ניחשתם ${L.il}, היו 8</dd><dt>למה אלג׳יריה וצרפת. אחרי הרמז ההשערה ${L.hyp2}</dt><dd class="hand">${esc(L.hyp || 'לא כתבתם')}</dd><dt>השאלה שלכם ל${index[L.to].name}</dt><dd class="hand">${esc(L.ask || 'לא כתבתם')}</dd></dl><p class="small">שאלה לכיתה: אם סופרים את כל מי שזכאי לעלות לפי חוק השבות, יש היום 247 אורות ולא 158. את מי הייתם סופרים?</p><button class="go" id="next" type="button">לשחק שוב</button>`); on1('next', () => { S.log = {}; save(); guess(); });
}
// --- start ---
let n = 0; const ready = g.load(() => { n++; }); const night = new Image(); night.src = 'room_night.webp';
Promise.all([ready, $('r-day').decode().catch(() => {}), night.decode().catch(() => {}), ...jars.map(j => j[1].decode().catch(() => {}))]).then(() => { $('r-night').src = night.src; jar(158); stage('title'); look(.60, .5, 1); if (tall()) g.goal = { x: .262, y: .50, z: 1 }; g.view = { ...g.goal }; g.frame(); g.lo = -30; g.la = 24; g.dirty = true; const b = $('start'); b.disabled = false; b.textContent = 'להתחיל'; b.onclick = () => { try { ac ||= new AudioContext(); ac.resume(); } catch {} S.log = {}; guess(); };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) (function drift() { if (S.stage === 'title') { g.lo += .05; g.dirty = true; if (!window.__step) requestAnimationFrame(drift); } })();
}).catch(e => { $('start').textContent = 'הגלובוס לא נטען. רעננו את הדף'; console.error(e); });
