// Two acts. 1: chance gives you a place, by the real numbers. 2: you decide for everyone before you know who you are.
import { Drum } from './drum.js';
import { PLACES, NEEDS, TOTAL } from './people.js';

const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), COINS = 10, FULL = 4, CLASS = location.hash === '#class'; // #class: a written reason is needed
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const CB = [2232, 408, 306, 792]; Object.assign($('crank').style, { left: CB[0] + 'px', top: CB[1] + 'px', width: CB[2] + 'px', height: CB[3] + 'px' });
const d = window.__d = new Drum($('drum'), $('room'), $('crank'), PLACES.flatMap((p, k) => Array.from({ length: p.n }, () => ({ c: p.c, k }))));
{ const f = d.frame.bind(d); d.frame = () => { f(); $('crankroom').style.transform = $('room').style.transform; }; }
const S = window.__s = { met: [], known: [], guess: null, ten: [], first: null, second: null };

// --- sound ---
let ac, on = true, lastTick = 0;
const tone = (f, v, t = .08, type = 'sine') => { if (!on || !ac) return; try { const n = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(1e-4, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t); } catch {} };
d.onhit = () => { const n = performance.now(); if (n - lastTick < 42) return; lastTick = n; tone(700 + Math.random() * 900, .025, .035, 'triangle'); };
const ding = c => { tone([523, 659, 784][c], .09, .5); tone([1046, 1318, 1568][c], .04, .35); };
$('sound').onclick = () => { on = !on; $('sound').textContent = on ? 'צליל פועל' : 'צליל כבוי'; };

// --- the panel, and the room it leaves for the drum ---
const wide = () => innerWidth > 900;
function free() { const p = $('panel').getBoundingClientRect(); d.fit(wide() ? { x0: 20, y0: 40, x1: p.left - 10, y1: innerHeight - 24 } : { x0: 0, y0: 50, x1: innerWidth, y1: p.top - 6 }); }
function show(html, bare) { $('panel').innerHTML = `<div ${bare ? 'id="bare"' : 'class="sheet"'}>${html}</div>`; $('panel').scrollTop = 0; free(); }
addEventListener('resize', free);
const stage = s => { S.stage = s; document.body.dataset.stage = s; };

// a ball becomes a person; people already met come back only when the place has run out
function person(b) { const p = PLACES[b.k], L = p.people.filter(x => !S.met.includes(x.name + x.city)); const q = (L.length ? L : p.people)[Math.floor(Math.random() * (L.length || p.people.length))]; S.met.push(q.name + q.city); const who = { ...q, place: p, c: p.c, ball: b }; S.known.push(who); return who; }
async function spinFor(ms) { d.spin(true); await wait(ms); d.spin(false); }

// --- act 1: the guess ---
function guess() {
  stage('guess'); show(`<h2>מה הסיכוי שתתעוררו בישראל?</h2><p>בתוף 158 כדורים. כל כדור הוא 100,000 יהודים שחיים היום בעולם.</p><p><b>נוציא עשרה. כמה מהם יהיו מישראל?</b></p><ul id="ten">${Array.from({ length: 10 }, (_, i) => `<li><button type="button" aria-label="${i + 1}"></button></li>`).join('')}</ul><p id="g" class="small" style="min-height:1.4em">לחצו על עיגול. לחיצה נוספת עליו מורידה אחד.</p><div class="row"><button class="go" id="next" type="button" disabled>זה הניחוש שלי</button></div>`);
  const L = [...document.querySelectorAll('#ten button')]; L.forEach((b, i) => { b.onclick = () => { S.guess = S.guess === i + 1 ? i : i + 1; L.forEach((x, j) => x.classList.toggle('on', j < S.guess)); $('g').textContent = S.guess === 1 ? 'אחד מעשרה' : S.guess ? S.guess + ' מעשרה' : 'אף אחד'; $('next').disabled = false; tone(420 + 40 * i, .05); }; });
  $('next').onclick = () => turn('סובבו את התוף', born, 'מי שייצא, זה אתם. אפשר להחזיק את הכפתור ולעזוב מתי שרוצים.');
}
// hold or click: the drum turns, then one ball comes out
function turn(text, then, note = 'אפשר להחזיק את הכפתור, ולעזוב כשתרצו.') {
  stage('turn'); show(`<h2>${text}</h2><p>${note}</p><div class="row"><button class="go" id="spin" type="button">לסובב את התוף</button></div>`);
  const b = $('spin'); let t0 = 0, busy = false; const start = () => { if (busy || t0) return; t0 = performance.now(); d.spin(true); b.textContent = 'מסתובב'; };
  const end = async () => { if (!t0 || busy) return; busy = true; await wait(Math.max(0, 1300 - (performance.now() - t0))); d.spin(false); b.disabled = true; await wait(450); const ball = d.pick(); await d.drop(ball, 1.7); ding(ball.c); await wait(350); then(person(ball)); };
  b.onpointerdown = start; b.onpointerup = b.onpointercancel = b.onpointerleave = end; b.onclick = e => { if (e.detail === 0) { start(); end(); } };
}
const head = q => `<header><b>${q.place.name}</b><span>${q.place.few ? 'שישה כדורים לכל הקהילות הקטנות יחד. זה אחד מהם.' : q.place.n === 1 ? 'כדור אחד מתוך 158' : q.place.n + ' כדורים מתוך 158'}</span></header>`;
function born(q) {
  stage('born'); S.ten = [q]; show(`${head(q)}<div><p>התעוררתם ${q.place.at}.</p><blockquote><b>${q.name}, ${q.age}, ${q.city}.</b> ${q.say}</blockquote><div class="row"><button class="go" id="next" type="button">להוציא עוד תשעה</button></div></div>`); who(q); $('next').onclick = nine;
}
const who = q => { $('panel').firstElementChild.className = 'sheet who c' + q.c; free(); };
async function nine() {
  stage('nine'); const dots = () => Array.from({ length: 10 }, (_, i) => `<li><span class="dot ${S.ten[i] ? 'c' + S.ten[i].c : ''}"></span></li>`).join('');
  show(`<h2 id="nm">${S.ten[0].name}, ${S.ten[0].city}</h2><ul id="ten">${dots()}</ul>`, true); const put = i => { const e = document.querySelectorAll('.dot')[i]; e.classList.add('c' + S.ten[i].c); $('nm').textContent = `${S.ten[i].name}, ${S.ten[i].city}`; };
  const f = S.ten[0].ball; f.show = 0; d.spin(true); await wait(500);
  for (let i = 1; i < 10; i++) { const b = d.pick(), q = person(b); await d.drop(b, .62); ding(b.c); S.ten.push(q); put(i); b.show = 0; await wait(90); }
  d.spin(false); await wait(700); compare();
}
function compare() {
  stage('compare'); const il = S.ten.filter(q => q.c === 0).length, us = S.ten.filter(q => q.c === 1).length, n = k => k === 1 ? 'אחד' : k; S.runs = [...(S.runs || []), il];
  show(`<h2>${il === 0 ? 'אף אחד לא מישראל' : il === 1 ? 'אחד מישראל' : il + ' מישראל'}. ניחשתם ${S.guess || 'אפס'}.</h2><ul id="ten">${[...S.ten].sort((a, b) => a.c - b.c).map(q => `<li><span class="dot c${q.c}" title="${esc(q.name + ', ' + q.city)}"></span></li>`).join('')}</ul><p class="small">כחול: ישראל. אדום: ארצות הברית${us ? '' : ' (הפעם אף אחד)'}. צהוב: כל שאר העולם.</p>${S.runs.length > 1 ? `<p><b>מישראל, בכל הגרלה: ${S.runs.join(', ')}.</b></p>` : ''}<p>${S.runs.length > 1 ? 'כל הגרלה קצת אחרת. אז מה המספר האמיתי?' : 'אבל עשרה זה מעט. אולי סתם יצא כך?'}</p><div class="row"><button class="go" id="all" type="button">לרוקן את התוף</button><button class="alt" id="more" type="button">להגריל עוד עשרה</button></div>`, true);
  $('all').onclick = all; $('more').onclick = async () => { $('more').disabled = $('all').disabled = true; back(S.ten.map(q => q.ball)); await wait(1300); S.ten = []; again(); };
}
const back = L => L.forEach((b, i) => { b.show = 1; if (!b.w) return; d.home(b, { wait: i * .014 }); });
async function again() { const b = d.pick(); d.spin(true); await wait(500); await d.drop(b, .62); ding(b.c); S.ten = [person(b)]; nine(); }
// --- the whole people, out of the drum ---
async function all() {
  stage('all'); show(`<h2 class="hidephone">כל 158 הכדורים</h2><div id="piles">${[['ישראל', 0], ['ארצות הברית', 1], ['כל שאר העולם', 2]].map(([t, c]) => `<div><div class="hole"></div><b data-c="${c}">0</b><span>${t}</span></div>`).join('')}</div><div id="after" style="min-height:${wide() ? 128 : 146}px"></div>`, true); await wait(700);
  S.ten.forEach(q => { q.ball.show = 1; }); const H = [...document.querySelectorAll('.hole')], cnt = [0, 0, 0], land = [0, 0, 0]; const jobs = []; const order = [...d.balls].sort((a, b) => a.p.y - b.p.y + (Math.random() - .5) * .4); d.spin(true); let i = 0;
  for (const b of order) { const r = H[b.c].getBoundingClientRect(), cell = Math.min(r.width / 6, r.height / 12), n = cnt[b.c]++, x = r.right - cell * (n % 6 + .5), y = r.bottom - cell * (Math.floor(n / 6) + .5); jobs.push(d.toScreen(b, x, y, cell * .47, { d: 1.1, wait: i++ * .028 }).then(() => { land[b.c]++; const e = document.querySelector(`[data-c="${b.c}"]`); if (e) e.textContent = land[b.c]; if (land[b.c] % 4 === 0) tone(500 + land[b.c] * 9, .03, .05); })); }
  setTimeout(() => d.spin(false), 3200); await Promise.all(jobs); S.laid = true;
  $('after').innerHTML = `<p><b>ניחשתם ${S.guess || 'אפס'} מעשרה בישראל. בממוצע יש בכל עשרה בערך 4.5 מישראל, 4 מארצות הברית ו-1.5 מכל שאר העולם.</b></p><div class="row"><button class="go" id="next" type="button">להחזיר לתוף</button></div>`; $('next').onclick = rules;
}
addEventListener('resize', () => { if (S.stage === 'all' && S.laid) { const H = [...document.querySelectorAll('.hole')], c = [0, 0, 0]; free(); for (const b of d.balls) { const r = H[b.c].getBoundingClientRect(), cell = Math.min(r.width / 6, r.height / 12), n = c[b.c]++; d.toScreen(b, r.right - cell * (n % 6 + .5), r.bottom - cell * (Math.floor(n / 6) + .5), cell * .47, { d: .3 }); } } });

// --- act 2: ten volunteers, before you know who you are ---
const coins = n => `<span class="coins" aria-hidden="true">${Array.from({ length: Math.max(FULL, n) }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
function split(start, title, text, button, then, exact = true) {
  const v = [...start]; show(`<h2>${title}</h2>${text}<div id="needs"></div><div class="row"><button class="go" id="next" type="button"></button></div>`);
  const draw = () => { const left = COINS - v.reduce((a, b) => a + b); $('needs').innerHTML = NEEDS.map((n, i) => `<div class="need"><div><b>${n.name}</b><div class="what">${n.what}</div>${coins(v[i])}</div><div class="step"><button type="button" data-i="${i}" data-s="1" aria-label="עוד מתנדב: ${n.name}" ${left ? '' : 'disabled'}>+</button><output>${v[i]}</output><button type="button" data-i="${i}" data-s="-1" aria-label="פחות מתנדב: ${n.name}" ${v[i] ? '' : 'disabled'}>−</button></div></div>`).join(''); $('next').disabled = left > 0; $('next').textContent = left ? (left === 1 ? 'נשאר מתנדב אחד' : `נשארו ${left} מתנדבים`) : button; };
  $('needs').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { i, s } = b.dataset; v[i] += +s; tone(s > 0 ? 900 : 600, .05); draw(); $('needs').querySelector(`[data-i="${i}"][data-s="${s}"]:not(:disabled)`)?.focus({ preventScroll: true }); }; $('next').onclick = () => then([...v]); draw(); free();
}
async function rules() {
  stage('rules'); S.laid = false; back(d.balls); 
  split([0, 0, 0, 0], 'יש לכם עשרה מתנדבים', `<p>לאן תשלחו אותם? ארבעה במקום אחד משנים אותו. <b>לכל המקומות לא יספיק.</b> אחר כך נסובב שוב, והפעם תישארו מי שיצא.</p>`, 'זו ההחלטה שלי', v => { S.first = v; turn('ועכשיו: מי אתם?', life, 'ההחלטה נעולה. התוף לא יודע מה החלטתם.'); });
}
const got = (q, v) => { const n = v[q.k], N = NEEDS[q.k]; return `<div class="got">${coins(n)}<p><b>${N.name}: ${n === 0 ? 'לא שלחתם אף אחד' : n === 1 ? 'שלחתם מתנדב אחד' : 'שלחתם ' + n}.</b> ${q.end[n >= FULL ? 2 : n ? 1 : 0]}</p></div>`; };
function life(q) {
  stage('life'); S.me = q; show(`${head(q)}<div><blockquote><b>${q.name}, ${q.age}, ${q.city}.</b> ${q.say}</blockquote>${got(q, S.first)}<div class="row"><button class="go" id="next" type="button">המשך</button></div></div>`); who(q);
  $('next').onclick = () => { stage('second'); split(S.first, `אתם ${q.name} מ${q.city}. הייתם מזיזים מישהו?`, '<p>עכשיו אתם יודעים מי אתם. אפשר גם להשאיר הכול.</p>', 'זו החלוקה שלי עכשיו', v => { S.second = v; judge(); }); };
}
function judge() {
  stage('judge'); const same = S.first.every((n, i) => n === S.second[i]); let pick = '';
  show(`<h2>${same ? 'לא הזזתם אף אחד' : 'משהו השתנה'}</h2><table class="two"><tr><th></th><th>לפני שידעתם</th><th>אחרי</th></tr>${NEEDS.map((n, i) => `<tr class="${S.first[i] !== S.second[i] ? 'mv' : ''}"><td>${n.name}</td><td>${S.first[i]}</td><td>${S.second[i]}</td></tr>`).join('')}</table><p><b>${same ? 'מי שלא הגיע אליו אף מתנדב היה מסכים איתכם?' : 'איזו חלוקה הוגנת יותר לעם שלם?'}</b></p><div class="row" style="margin-top:8px">${(same ? ['כן', 'לא'] : ['זו שלפני', 'זו שאחרי']).map(t => `<button class="opt" type="button" aria-pressed="false">${t}</button>`).join('')}</div><label for="why">למה?</label><textarea id="why" maxlength="240"></textarea><div class="row" style="margin-top:8px"><button class="go" id="next" type="button" disabled>סיום</button></div>`);
  const ok = () => { $('next').disabled = !pick || (CLASS && $('why').value.trim().length < 8); }; document.querySelectorAll('.opt').forEach(b => { b.onclick = () => { pick = b.textContent; document.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', x === b)); ok(); }; }); $('why').oninput = ok; $('next').onclick = () => { S.pick = pick; S.why = $('why').value.trim(); end(); };
}
function end() {
  stage('end'); const L = S.known.filter((q, i, a) => a.findIndex(x => x.name + x.city === q.name + q.city) === i).slice(-9);
  show(`<h2>158 כדורים. עם אחד.</h2><p>הייתם ${S.me.name} מ${S.me.city}. באותו סיכוי בדיוק יכולתם לצאת כל אחד אחר מהתוף.</p><p style="margin-top:10px"><b>את מי מהם הייתם רוצים להכיר?</b></p><div class="row" id="meet" style="margin-top:8px">${L.map((q, i) => `<button class="opt" type="button" data-i="${i}" aria-pressed="false">${q.name}, ${q.city}</button>`).join('')}</div><div id="ask"></div><div class="row"><button class="go" id="other" type="button">לסובב שוב</button><button class="alt" id="re" type="button">מההתחלה</button></div>`);
  document.querySelectorAll('#meet button').forEach(b => { b.onclick = () => { const q = L[b.dataset.i], had = $('q')?.value || ''; S.friend = q; document.querySelectorAll('#meet button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('ask').innerHTML = `<p style="margin-top:10px">${q.say}</p><label for="q">מה הייתם שואלים את ${q.name}?</label><textarea id="q" maxlength="200">${esc(had)}</textarea>`; $('q').oninput = () => { S.question = $('q').value.trim(); }; free(); tone(700, .05); }; });
  $('other').onclick = () => { d.home(S.me.ball); turn('מי עוד חי עם ההחלטה שלכם?', meet, 'אותה חלוקה, זו שקבעתם לפני שידעתם. אדם אחר.'); }; $('re').onclick = () => { d.balls.filter(b => !b.in && !b.fly).forEach(b => d.home(b)); Object.assign(S, { met: [], known: [], guess: null, ten: [], runs: [], why: '' }); guess(); };
}
function meet(q) { stage('meet'); show(`${head(q)}<div><blockquote><b>${q.name}, ${q.age}, ${q.city}.</b> ${q.say}</blockquote>${got(q, S.first)}<p class="made">האנשים בדויים. המספרים אמיתיים.</p><div class="row"><button class="go" id="next" type="button">עוד מישהו</button><button class="alt" id="stop" type="button">די</button></div></div>`); who(q); S.me = q; $('next').onclick = () => { d.home(q.ball); turn('מי עוד חי עם ההחלטה שלכם?', meet, 'אותה חלוקה. אדם אחר.'); }; $('stop').onclick = end; }

$('src').onclick = () => { $('sources').innerHTML = `<h2>מה אמיתי כאן</h2><p><b>המספרים.</b> כל כדור הוא 100,000 יהודים, מעוגל. לפי מדינות: סרג׳ו דלה-פרגולה, ינואר 2024, וישראל לפי תחילת 2025. <a href="https://www.cbs.gov.il/he/Events/Documents/World%20DellaPergola%202024%20complete.pdf">המחקר</a></p><p>התוף מראה איפה יהודים חיים היום, ולא איפה נולדים תינוקות.</p><p>ששת הכדורים של הקהילות הקטנות הם כחצי מיליון יהודים בעשרות מדינות, בכל אחת פחות מ-50,000. במשחק מייצגות אותן שש מדינות.</p><p><b>האנשים.</b> השמות והסיפורים בדויים. גם המתנדבים הם דמיון: זה לא תקציב ולא תוכנית של ארגון כלשהו.</p><button class="go" type="button">סגירה</button>`; $('sources').showModal(); $('sources').querySelector('.go').onclick = () => $('sources').close(); };
$('pic').decode().catch(() => {}).then(() => d.load()).then(() => { free(); d.view = { ...d.goal }; d.frame(); d.dirty = true; stage('title'); const b = $('start'); b.disabled = false; b.textContent = 'להיכנס לתוף'; b.onclick = () => { try { ac = new AudioContext(); ac.resume(); } catch {} guess(); }; }).catch(e => { $('start').textContent = 'התוף לא נטען. רעננו את הדף'; console.error(e); });
