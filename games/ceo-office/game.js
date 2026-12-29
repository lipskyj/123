import { SOURCES, KIND, CALLS, CASE, judge, tomorrow, meaning, fallbackTwo, name } from './content.js';
const $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const TOTAL = 240, LOOK = 60, FIRST_ENDS = 92, touch = matchMedia('(hover: none)').matches;
let mode = 'start', left = TOTAL, timed = true, running = false, atDesk = false, before = null, open = null, call = null, ringing = null, gap = 0, hover = null;
const log = { opened: [], calls: [], letter: '', pick: null, why: '' };
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---- sound, made in the browser
let ac = null, muted = false;
const beep = (f, t, len, v = .08, type = 'sine') => { if (!ac || muted) return; const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .01); g.gain.setValueAtTime(v, n + len - .02); g.gain.linearRampToValueAtTime(0, n + len); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + len) };
const ring = () => { for (let i = 0; i < 16; i++) beep(i % 2 ? 1320 : 1060, i * .05 + (i > 7 ? .25 : 0), .05, .07, 'triangle') };
const rustle = () => { if (!ac || muted) return; const n = ac.sampleRate * .16, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n) ** 2; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 3200; g.gain.value = .16; s.buffer = b; s.connect(f).connect(g).connect(ac.destination); s.start() };

// ---- things in the room
$('dots').innerHTML = SOURCES.map(s => `<div class="dot" data-id="${s.id}"><i></i><span>${s.name}</span></div>`).join('');
const dots = [...document.querySelectorAll('.dot')];
window.onRoomDraw = () => { if (!window.ROOM) return; const show = !open && ['look', 'free'].includes(mode) || ringing; dots.forEach((d, i) => { const p = ROOM.project(SOURCES[i].at); d.hidden = !(show && p.seen); d.style.transform = `translate(${p.x}px,${p.y}px)`; d.p = p });
  for (const [id, side] of [['left', -1], ['right', 1]]) { const n = dots.filter(d => !d.p.seen && d.p.side === side && !d.classList.contains('seen')).length; $(id).hidden = !show || !!ringing || !n; $(id).querySelector('b').textContent = n } };
const nearest = (x, y, r) => { let best = null, m = r; dots.forEach((d, i) => { if (d.hidden) return; const k = Math.hypot(d.p.x - x, d.p.y - y); if (k < m) { m = k; best = SOURCES[i] } }); return best };
const mark = s => { if (hover === s) return; hover = s; dots.forEach(d => d.classList.toggle('on', d.dataset.id === s?.id)); $('c').style.cursor = s ? 'pointer' : '' };
$('c').addEventListener('pointermove', e => { if (!touch && !e.buttons) mark(nearest(e.clientX, e.clientY, 60)) });

async function show(s, fly = true) {
  if (open) hideDoc(false);
  open = s; if (!before) before = ROOM.pose();
  if (!log.opened.includes(s.id)) { log.opened.push(s.id); $('count').textContent = log.opened.length }
  dots.find(d => d.dataset.id === s.id).classList.add('seen'); mark(null); onRoomDraw(); rustle();
  if (fly) ROOM.toPoint(s.eye, s.at); await wait(fly ? 260 : 0);
  if (open !== s) return; $('page').innerHTML = s.html; $('doc').hidden = false; $('page').scrollTop = 0; $('say').textContent = `נפתח: ${s.name}`; if (call) drawCall();
}
function hideDoc(back = true) { open = null; $('doc').hidden = true; if (back && before) { const b = before; before = null; ROOM.toPose(b) } onRoomDraw() }
$('shut').onclick = () => hideDoc(); addEventListener('keydown', e => { if (e.key === 'Escape' && open) hideDoc() });
async function desk(v) { atDesk = v; $('stand').textContent = v ? 'לחזור לעמידה' : 'להתקרב לשולחן'; if (open) { before = null; hideDoc(false) } await (v ? ROOM.toDesk() : ROOM.toRoom()) }
$('stand').onclick = () => desk(!atDesk);
$('notebtn').onclick = () => {
  if (open) hideDoc(); before ||= ROOM.pose(); open = { id: 'list' };
  $('page').innerHTML = `<div class="list"><h2>המחברת שלי</h2>${log.opened.length ? log.opened.map(id => `<button data-open="${id}">${name(id)}</button>`).join('') : '<p>עוד לא פתחתם כלום. לוחצים על חפץ עם נקודה לבנה.</p>'}</div>`;
  $('doc').hidden = false; onRoomDraw() };
$('page').addEventListener('click', e => { const id = e.target.dataset?.open; if (id) show(SOURCES.find(s => s.id === id), false) });
$('mute').onclick = () => { muted = !muted; $('mute').textContent = muted ? 'צליל כבוי' : 'צליל פועל'; $('mute').setAttribute('aria-pressed', muted) };
for (const [id, side] of [['left', -1], ['right', 1]]) $(id).onclick = () => { const d = dots.filter(d => !d.p.seen && d.p.side === side && !d.classList.contains('seen')).sort((a, b) => a.p.turn - b.p.turn)[0]; if (d) ROOM.face(SOURCES[dots.indexOf(d)].at) };
const ready = () => { ROOM.onTap = (x, y) => {
  if (open) return hideDoc(); if (!['look', 'free'].includes(mode) && !ringing) return;
  const s = nearest(x, y, touch ? 46 : 60); if (ringing && (!s || s.id === 'phone')) { if (s) answer(); return }
  if (s) show(s); else if (!atDesk) { const p = ROOM.project([.3, .55, .78]); if (p.seen && Math.abs(x - p.x) < innerWidth * .3 && Math.abs(y - p.y) < innerHeight * .25) desk(true) } }; onRoomDraw() };
window.READY ? ready() : addEventListener('room-ready', ready);

// ---- the clock: 4 minutes for everything. It stops when the page is hidden.
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let last = performance.now(), sec = -1, rang = 0;
function tick() {
  const now = performance.now(), dt = Math.min(3, (now - last) / 1000); last = now;
  if (!running || document.hidden) return;
  if (ringing) { rang += dt; if (rang > 9) return answer() }
  if (gap > 0) { gap -= dt; if (gap <= 0) startRing(1) }
  if (!timed) return;
  left = Math.max(0, left - dt); const s = Math.ceil(left); if (s === sec) return; sec = s;
  $('time').textContent = mmss(s); $('clock').classList.toggle('hot', s <= 30 || !!call && call.i === 0 && s - FIRST_ENDS <= 15);
  $('phase').textContent = call || ringing ? call?.i === 0 ? `לדניאל: ${Math.max(0, s - FIRST_ENDS)} שנ׳` : 'עד סוף הזמן' : log.calls.length ? 'עוד רגע שיחה' : `עד השיחה: ${Math.max(0, s - (TOTAL - LOOK))} שנ׳`;
  if (s <= 10 && s > 0) beep(880, 0, .05, .06);
  if (!log.calls.length && !call && !ringing && s <= TOTAL - LOOK) startRing(0);
  if (call?.i === 0 && s <= FIRST_ENDS) tooLate();
  else if (s <= 0) { if (ringing) answer(); if (call) tooLate() }
}
setInterval(tick, 100);

// ---- the two calls
let ringer = 0;
function startRing(i) { ringing = { i }; rang = 0; $('ready').hidden = true; $('answer').hidden = false; const ph = dots.find(d => d.dataset.id === 'phone'); ph.classList.add('ring', 'on'); ph.lastElementChild.textContent = 'מצלצל!'; ring(); ringer = setInterval(ring, 1900); $('say').textContent = 'הטלפון מצלצל'; onRoomDraw() }
$('answer').onclick = () => answer();
function answer() {
  if (!ringing) return; const i = ringing.i; ringing = null; clearInterval(ringer); $('answer').hidden = true; const ph = dots.find(d => d.dataset.id === 'phone'); ph.classList.remove('ring', 'on'); ph.lastElementChild.textContent = name('phone');
  call = { i, c: CALLS[i], lines: [], asked: [], step: 'talk', split: { cloud: 0, search: 0 }, proof: [], small: false, seenBefore: log.opened.length };
  document.body.classList.add('oncall'); $('task').textContent = i ? 'נשארו 80. מה חייב לקרות השבוע?' : 'כמה שבבים באמת צריך כל צד?';
  if (open) hideDoc(); beep(500, 0, .05); drawCall(); say(call.c.open) }
async function say(lines) { const k = call; for (const t of [].concat(lines)) { if (call !== k) return; k.lines.push({ t }); drawCall(); await wait(900) } }
const available = k => k.c.asks.filter(a => !k.asked.includes(a) && (!a.from || a.from.some(x => log.opened.includes(x))) && !(a.until && a.until.some(x => log.opened.includes(x)))).slice(0, 4);
function drawCall() {
  const k = call; if (!k) return; const el = $('call'); el.hidden = false; el.classList.toggle('small', k.small);
  const rest = k.c.total - k.split.cloud - k.split.search;
  const talk = k.lines.map(l => `<p class="${l.me ? 'me' : ''}">${l.t}</p>`).join('');
  const act = k.step === 'talk' ? available(k).map((a, n) => `<button data-ask="${n}">${a.q}</button>`).join('') + `<button class="go" data-step="decide">לחלק את השבבים</button>`
    : k.step === 'decide' ? `<div class="chips" aria-hidden="true">${Array.from({ length: k.c.total }, (_, n) => `<i class="${n < k.split.cloud ? 'c' : n < k.split.cloud + k.split.search ? 's' : ''}"></i>`).join('')}</div>
      <label class="sl" style="color:var(--cloud)">הענן<input id="cloud" type="range" min="0" max="${k.c.total}" step="5" value="${k.split.cloud}" style="accent-color:var(--cloud)"><output>${k.split.cloud}</output></label>
      <label class="sl" style="color:var(--search)">החיפוש<input id="search" type="range" min="0" max="${k.c.total}" step="5" value="${k.split.search}" style="accent-color:var(--search)"><output>${k.split.search}</output></label>
      <p>במלאי: <b id="rest">${rest}</b>. <b>מה מוכיח את המספרים? עד 2</b></p>
      <div class="pick">${log.opened.length ? log.opened.map(id => `<button data-proof="${id}" aria-pressed="${k.proof.includes(id)}">${name(id)}</button>`).join('') : '<span>לא פתחתם שום מקור.</span>'}</div>
      <button class="go" data-step="send" ${k.split.cloud + k.split.search ? '' : 'disabled'}>${k.proof.length ? 'לתת את ההוראה' : 'לתת הוראה בלי הוכחה'}</button><button data-step="talk">עוד שאלה</button>` : '';
  el.innerHTML = `<header><b>${k.c.who}<small>${k.c.role}</small></b><button data-step="small">${k.small ? 'לחזור לשיחה' : 'רגע, בודקים במשרד'}</button></header><div id="talk">${talk}</div><div class="act">${act}</div>`;
  $('talk').scrollTop = 1e6;
}
$('call').addEventListener('input', e => { const k = call, id = e.target.id; if (!k || !['cloud', 'search'].includes(id)) return; const other = id === 'cloud' ? 'search' : 'cloud';
  k.split[id] = +e.target.value; if (k.split.cloud + k.split.search > k.c.total) k.split[other] = k.c.total - k.split[id];
  for (const n of ['cloud', 'search']) { $(n).value = k.split[n]; $(n).nextElementSibling.textContent = k.split[n] } $('rest').textContent = k.c.total - k.split.cloud - k.split.search;
  document.querySelectorAll('.chips i').forEach((x, n) => x.className = n < k.split.cloud ? 'c' : n < k.split.cloud + k.split.search ? 's' : ''); document.querySelector('.go').disabled = !(k.split.cloud + k.split.search) });
$('call').addEventListener('click', e => { const b = e.target.closest('button'), k = call; if (!b || !k || k.step === 'over') return; const d = b.dataset;
  if (d.ask) { const a = available(k)[+d.ask]; k.asked.push(a); k.lines.push({ me: 1, t: a.q }); drawCall(); const at = k; setTimeout(() => call === at && k.step !== 'over' && (k.lines.push({ t: a.a }), drawCall()), 500) }
  if (d.proof) { k.proof = k.proof.includes(d.proof) ? k.proof.filter(x => x !== d.proof) : [...k.proof, d.proof].slice(-2); drawCall() }
  if (d.step === 'small') { k.small = !k.small; mode = k.small ? 'look' : 'call'; if (!k.small && open) hideDoc(); drawCall(); onRoomDraw() }
  if (d.step === 'talk' || d.step === 'decide') { k.step = d.step; drawCall() }
  if (d.step === 'send') finish({ split: { ...k.split }, proof: [...k.proof], late: false }, k.c.done(k.split)) });
function tooLate() { if (!call || call.step === 'over') return; const i = call.i; finish({ split: i ? fallbackTwo(log.calls[0].split) : { ...CALLS[0].lateSplit }, proof: [], late: true }, call.c.late) }
async function finish(result, line) {
  const k = call; k.step = 'over'; k.small = false; log.calls.push({ ...result, asked: k.asked.map(a => a.q), left: Math.round(left), checked: log.opened.length - k.seenBefore });
  if (k.i) running = false; if (open) hideDoc(); k.lines.push({ t: line }); drawCall(); await wait(2600);
  call = null; $('call').hidden = true; document.body.classList.remove('oncall'); beep(320, 0, .08); mode = 'look';
  if (!k.i) { gap = timed ? 10 : 0; $('task').textContent = 'עוד רגע יש שיחה נוספת. מה עוד כדאי לבדוק?'; if (!timed) $('ready').hidden = false; onRoomDraw() } else after() }
$('ready').onclick = () => startRing(log.calls.length);

// ---- before and after
const card = html => { $('card').innerHTML = html; $('card').scrollTop = 0 };
function start() { card(`<div><h1>ארבע דקות במשרד</h1>
  <p>היום הראשון שלכם כמנכ״לים. הגיעו 100 שבבי מחשב חדשים, ושתי מחלקות רוצות אותם: <b>הענן</b>, שמוכר כוח מחשוב ללקוחות, ו<b>החיפוש</b>, שעונה לשאלות של אנשים.</p>
  <p><b>דקה אחת</b> לחפש במשרד: על השולחן, במחשב, במדף ואפילו בפח. ואז הטלפון מצלצל, ואתם מחליטים.</p>
  <div class="rules"><p><b>הצלחה</b>החלטה בזמן, שנשענת על משהו שאפשר לבדוק.</p><p><b>כישלון</b>מישהו אחר החליט במקומכם, או שהאמנתם למי שלחץ.</p></div>
  <button class="go" id="go">להתחיל את השעון</button><div class="two"><button class="alt" id="slow">לשחק בלי שעון</button><button class="alt" id="teach">למורה: מה לומדים כאן</button></div><p class="mini">גוררים כדי להסתכל סביב, לוחצים על חפץ כדי לקרוא. הסיפור והמספרים בדויים.</p></div>`);
  $('go').onclick = () => begin(true); $('slow').onclick = () => begin(false); $('teach').onclick = teacher }
function teacher() { card(`<div><h1>למורה</h1>
  <h2>הנושא</h2><p>איך מחלקים משאב שאין ממנו מספיק לכולם. מוצע לכיתות ט עד יב, בכלכלה, באזרחות או בשיעור חשיבה.</p>
  <h2>המיומנות</h2><p>להחליט כשאין זמן ואין את כל המידע: לבחור מה לקרוא קודם, להבדיל בין טענה לבין דבר שאפשר לבדוק, לנמק, ולעדכן כשהמצב משתנה.</p>
  <h2>הטעות שהמשחק חושף</h2><p>לחשוב שמי שמדבר חזק ובטוח צריך יותר, ושחלוקה שווה היא תמיד הוגנת. כאן חלוקה של חצי חצי לא מספיקה.</p>
  <div class="rules"><p><b>הצלחה: 4 מתוך 4</b>החליטו בזמן. צירפו מקור שמוכיח. המספרים כיסו את הצורך האמיתי. עדכנו נכון כשנשארו 80.</p><p><b>כישלון: 0 או 1 מתוך 4</b>או ששתי השיחות נגמרו בלי החלטה. 2 או 3 הם הצלחה חלקית.</p></div>
  <h2>איפה רואים את החשיבה</h2><p>בסוף יש סיכום להעתקה: אילו מקורות נפתחו ובאיזה סדר, מה נשאל, על מה נשענו, מה כתבו למי שקיבל פחות, ומה היה משנה את דעתם במקרה חדש. המשחק לא נותן ציון ולא בודק את המשפטים הכתובים. זה נשאר לכם.</p>
  <h2>שאלה לכיתה</h2><p>מה פתחתם ראשון, ומה זה גרם לכם לא לראות?</p>
  <button class="go" id="home">חזרה</button></div>`); $('home').onclick = start }
function begin(t) { timed = t; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume() } catch { } card(''); mode = 'look'; running = true; last = performance.now();
  $('clock').hidden = !t; $('task').hidden = $('bar').hidden = false; $('ready').hidden = t; $('task').textContent = t ? 'דקה אחת. מה כדאי לקרוא קודם?' : 'מה כדאי לקרוא קודם?'; onRoomDraw() }
function after() { mode = 'end'; $('clock').hidden = $('task').hidden = $('bar').hidden = true; onRoomDraw(); const s = log.calls[1].split;
  card(`<div><h1>לפני העיתון של מחר</h1><h2>${s.cloud} שבבים לענן, ${s.search} לחיפוש.</h2><p>עכשיו אין שעון. מישהו קיבל פחות ממה שביקש. כתבו לו משפט אחד: כמה הוא מקבל, ולמה.</p><textarea id="letter" rows="4" aria-label="המשפט שלכם"></textarea><button class="go" id="next">לראות את העיתון של מחר</button></div>`);
  $('next').onclick = () => { log.letter = $('letter').value.trim(); ending() } }
function ending() { $('say').textContent = ''; const j = judge(log), [h, sub] = tomorrow(log, j), unseen = SOURCES.filter(s => s.kind === 'fact' && !log.opened.includes(s.id));
  const title = { good: 'הצלחתם: החלטה שאפשר להגן עליה', part: 'חלק מההחלטה עמד, וחלק לא', fail: 'הפעם מישהו אחר החליט' }[j.level === 'fail' && !log.calls.some(c => c.late) ? 'x' : j.level] || 'הפעם ההחלטה נשענה על מה שנאמר, לא על מה שנבדק';
  card(`<div class="end"><section><div class="paper news"><small>מהדורת מחר</small><h1>כלכלת הבוקר</h1><h2>${h}</h2><p class="lead">${sub}</p><img src="outside.webp" alt=""></div>
    <details><summary>מה כל מקור באמת אמר לכם</summary><dl>${SOURCES.map(s => `<dt>${s.name} · ${KIND[s.kind]}${log.opened.includes(s.id) ? '' : ' · לא פתחתם'}</dt><dd>${s.says}</dd>`).join('')}</dl></details></section>
    <section><h2>${title}</h2><div class="mean"><b>מה זה אומר על ההחלטה שלכם</b><p>${meaning(log, j)[0]}</p><p>${meaning(log, j)[1]}</p></div><p><b>${j.n} מתוך 4</b> סימנים של החלטה טובה:</p><ul>${j.signs.map(x => `<li class="${x.ok ? '' : 'no'}">${x.ok ? x.yes : x.no}</li>`).join('')}</ul>
    ${unseen.length ? `<p>היה במשרד ולא פתחתם: <b>${unseen.map(s => s.name).join(', ')}</b>.</p>` : ''}
    <p>דניאל ביקש פי שניים ממה שהיה חתום. פרייה ביקשה פחות ממה שהיא צריכה. מי שמדבר חזק לא תמיד צריך יותר, ומי ששותק לא תמיד מסתדר.</p>
    <button class="go" id="case">מקרה חדש, בלי עזרה</button><div class="row"><button id="again">לשחק שוב</button><button id="stay">לחזור למשרד בלי שעון</button></div></section></div>`);
  $('case').onclick = newCase; $('again').onclick = () => location.reload(); $('stay').onclick = () => { card(''); mode = 'free'; $('bar').hidden = false; $('ready').hidden = false; $('ready').textContent = 'לחזור לעיתון'; $('ready').onclick = () => { if (open) hideDoc(); mode = 'end'; $('bar').hidden = true; onRoomDraw(); ending() }; onRoomDraw() } }
function newCase() { const draw = () => { const done = log.pick !== null && log.whySent;
  card(`<div><h1>מקרה חדש</h1><p>${CASE.text}</p><h2>איזו שאלה תשאלו?</h2><div class="opts">${CASE.asks.map((a, n) => `<button data-n="${n}" aria-pressed="${log.pick === n}" ${done ? 'disabled' : ''}>${a.q}</button>${done ? `<p>${a.kind}</p>` : ''}`).join('')}</div>
    <h2>איזו תשובה תגרום לכם לשנות את דעתכם?</h2><textarea id="why" rows="3" ${done ? 'readonly' : ''}>${esc(log.why)}</textarea>
    ${done ? `<button class="go" id="copy">להעתיק את הסיכום למורה</button><textarea id="sum" rows="5" readonly dir="rtl" aria-label="סיכום למורה">${esc(summary())}</textarea><div class="row"><button id="again">לשחק שוב</button><button id="back">לעיתון של מחר</button></div>` : `<button class="go" id="send">לשלוח</button><p class="mini" id="miss" role="status"></p>`}</div>`);
  document.querySelectorAll('.opts button').forEach(b => b.onclick = () => { log.why = $('why').value; log.pick = +b.dataset.n; draw() });
  if (!done) $('send').onclick = () => { log.why = $('why').value.trim(); if (log.pick === null || !log.why) { $('miss').textContent = 'בחרו שאלה וכתבו משפט קצר.'; return } log.whySent = true; draw() };
  else { $('again').onclick = () => location.reload(); $('back').onclick = ending; $('copy').onclick = async () => { try { await navigator.clipboard.writeText(summary()); $('copy').textContent = 'הסיכום הועתק' } catch { $('sum').select(); $('copy').textContent = 'סמנו את הטקסט והעתיקו' } } } };
  draw() }
function summary() { const j = judge(log), L = c => c.map(name).join(', ') || 'כלום'; return ['ארבע דקות במשרד: סיכום למורה', timed ? 'שיחק עם שעון' : 'שיחק בלי שעון', `מקורות שנפתחו, לפי הסדר: ${L(log.opened)}`,
  ...log.calls.flatMap((c, i) => [`שיחה ${i + 1} (${CALLS[i].who}): ${c.split.cloud} לענן, ${c.split.search} לחיפוש, ${CALLS[i].total - c.split.cloud - c.split.search} במלאי${c.late ? ' (לא הוחלט בזמן)' : ''}`, `  נשען על: ${L(c.proof)}`, `  שאל: ${c.asked.join(' | ') || 'לא שאל'}`, `  מקורות חדשים שנפתחו בזמן השיחה: ${c.checked}`]),
  `סימני החלטה טובה: ${j.n} מתוך 4`, ...j.signs.map(s => `  ${s.ok ? '✓' : '✗'} ${s.ok ? s.yes : s.no}`), `למי שקיבל פחות: ${log.letter || 'לא כתב'}`, `מקרה חדש, השאלה: ${CASE.asks[log.pick]?.q || ''}`, `מה ישנה את דעתו: ${log.why}`].join('\n') }
start();
