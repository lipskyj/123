// A detective story. Read the family's papers, work out the country from what is written and from the numbers, fly, prove it at the door.
import { Earth, at } from './earth.js';
import { CITIES, HOME, LOCAL, spring, PAPERS, STRIP2, CLUE, proved, SHOW, HOUSE, miss, WEAK } from './story.js';
import { STEPS, HINTS, COST, LACK } from './guide.js';
import { WHO, PLACES, FACT, PLATES, CLASS, TREE, TRUST } from './places.js';
const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), nf = n => n.toLocaleString('en-US');
const S = window.__s = { stage: 'title', days: 7, clues: [], been: [], tries: [], know: {}, seen: [], hint: {}, sealed: true };
const E = window.__e = new Earth($('earth'));

// --- sound: everything is made here, no files ---
let ac, on = true, hum;
const tone = (f, v = .05, t = .12, type = 'sine', to) => { if (!on || !ac) return; const n = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(1e-4, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(1e-4, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t + .02); };
const hiss = (v, t, f = 1800, q = .7) => { if (!on || !ac) return; const n = ac.currentTime, b = ac.createBuffer(1, ac.sampleRate * t, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(1e-4, n); g.gain.linearRampToValueAtTime(v, n + t * .3); g.gain.exponentialRampToValueAtTime(1e-4, n + t); s.connect(l).connect(g).connect(ac.destination); s.start(); };
const paper = () => hiss(.10, .22, 3200), pencil = () => { hiss(.07, .16, 5200, 2); }, warm = () => [220, 277, 330, 440].forEach((f, i) => setTimeout(() => tone(f, .045, 2.4), i * 170)), sad = () => [330, 294, 247].forEach((f, i) => setTimeout(() => tone(f, .045, 1.1), i * 260));
$('snd').onclick = () => { on = !on; $('snd').textContent = on ? 'צליל פועל' : 'צליל כבוי'; };
$('src').onclick = () => { $('dlg').innerHTML = '<h2>מה אמיתי כאן</h2><p><b>המספרים.</b> יהודים בכל מדינה ב-1970 ובתחילת 2024: סרג׳ו דלה-פרגולה, World Jewish Population 2024, טבלה 8.6. <a href="https://www.cbs.gov.il/he/Events/Documents/World%20DellaPergola%202024%20complete.pdf">המחקר</a></p><p><b>התמונות מהחלל.</b> הכדור: NASA Blue Marble. הערים: לווייני Sentinel-2, מכיל נתוני Copernicus Sentinel מעובדים, 2023–2024.</p><p><b>המשפחה.</b> רבקה, יוסף, דני וטלי בדויים. גם המכתבים, הבית, האנשים בעיר, המקומות שבהם שואלים והכיתה של 1974.</p><p><b>פסח בסתיו.</b> בחצי הכדור הדרומי העונות הפוכות, ולכן פסח חל שם בסתיו. <a href="https://www.jta.org/archive/passover-feature-different-season-same-holiday-its-passover-down-under-mate">כתבה של JTA</a></p><p><b>הקהילה.</b> בדרום אפריקה פועלים באמת <a href="https://www.sajr.co.za/changing-world-forces-change-to-maccabi/">מכבי</a> ו<a href="https://www.sajr.co.za/youth-movements-healthy-competition-on-eve-of-machanot/">תנועות נוער</a> כמו הבונים דרור ובני עקיבא. רוב יהודי דרום אפריקה הם צאצאי משפחות שבאו מליטא, וב-1930 חוק מכסות כמעט סגר בפניהן את השער. לכן יוסף נוסע ב-1929.</p><p><b>הדמויות.</b> Microsoft Rocketbox, רישיון MIT.</p><button class="go" type="button">סגירה</button>'; $('dlg').showModal(); $('dlg').querySelector('.go').onclick = () => $('dlg').close(); };

// --- telling ---
function talk(html, panel = true) { const t = $('talk'); t.hidden = false; t.className = panel ? 'panel' : ''; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; t.innerHTML = html; }
// one short line at a time, the player sets the pace
async function lines(L, panel = true, last = 'המשך') { for (const [i, l] of L.entries()) { const [who, text] = Array.isArray(l) ? l : ['', l]; talk(`${who ? `<p class="who">${who}</p>` : ''}<p class="beat">${text}</p><div class="row"><button class="go" id="go" type="button">${i === L.length - 1 ? last : 'המשך'}</button></div>`, panel); await new Promise(r => { go().onclick = r; }); tone(520, .02, .07); } }
const go = () => $('talk').querySelector('.go'), hush = () => { $('talk').hidden = true; $('talk').innerHTML = ''; }, shut = () => { $('box').hidden = true; $('box').innerHTML = ''; $('table').classList.remove('box'); };
const table = (k, cls = '') => { const t = $('table'); if (!k) { t.className = 'off'; E.hide = false; return; } const im = $('t_' + k); if (!im.src) im.src = `t_${k}.webp`; document.querySelectorAll('#table img').forEach(i => i.classList.toggle('on', i === im)); t.className = cls; };

// --- the box of papers ---
let cur = 'photo', flip = false;
function box(mode) {
  S.stage = 'box'; hush(); $('hud').hidden = true; $('box').hidden = false; S.show = mode || null; table({ tali: 'door', abie: 'sport' }[S.show] || 'night', 'box'); draw();
}
function draw() {
  const P = PAPERS[cur], port = cur === 'letter', two = !!P.back; $('box').innerHTML = `<div id="tabs">${Object.entries(PAPERS).map(([k, p]) => `<button type="button" data-k="${k}" class="${k === cur ? 'on' : ''} ${S.clues.some(c => ((p.front || '') + (p.back || '')).includes(`"${c}"`)) ? 'got' : ''}">${p.name}</button>`).join('')}</div>
  <div id="stagep"><div class="sheet ${port ? 'port' : ''} ${flip ? 'flip' : ''}"><div>${P.front}</div>${two ? `<div class="bk">${P.back}</div>` : ''}</div></div><p id="say"></p>
  <div class="row" style="margin:0;justify-content:center">${two ? '<button class="alt" id="turn" type="button">להפוך</button>' : ''}${S.show ? `<button class="go" id="give" type="button">להראות ל${S.show === 'abie' ? 'אייבי' : 'טלי'}</button>` : `<button class="go" id="out" type="button">${S.ret ? S.ret.text : 'אל כדור הארץ'}</button>`}</div>`;
  say(); $('box').querySelectorAll('.s').forEach(e => { e.classList.toggle('on', S.clues.includes(e.dataset.s)); const f = () => mark(e); e.onclick = f; e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); f(); } }; });
  $('tabs').onclick = e => { const k = e.target.dataset.k; if (!k || k === cur) return; cur = k; flip = false; paper(); draw(); };
  if (two) $('turn').onclick = () => { flip = !flip; paper(); $('box').querySelector('.sheet').classList.toggle('flip', flip); if (!S.show) say(); };
  if (S.show) $('give').onclick = () => S.show === 'abie' ? trust(cur) : give(cur); else $('out').onclick = () => { const f = S.ret?.go; S.ret = null; f ? f() : globe(); };
}
const say = t => { $('say').textContent = t || (S.show ? (S.show === 'abie' ? 'איזה נייר אייבי יכול לזהות?' : 'מה מהקופסה עונה לה?') : (S.lock ? '' : PAPERS[cur].small) || (S.clues.length ? `סימנתם ${S.clues.length === 1 ? 'רמז אחד' : S.clues.length + ' רמזים'}. אפשר עד ארבעה.` : (PAPERS[cur].back && !flip && cur !== 'env' ? 'משהו כתוב מאחור.' : 'משפט שמסגיר איפה הם גרים? לחצו עליו, והוא יישמר כרמז.'))); };
function mark(e) { if (S.show) return; const k = e.dataset.s, i = S.clues.indexOf(k); if (i >= 0) S.clues.splice(i, 1); else if (S.clues.length === 4) return say('כבר יש ארבעה רמזים. לחצו על אחד מהם כדי לבטל אותו.'); else S.clues.push(k); pencil(); e.classList.toggle('on', i < 0); say(); const b = $('tabs').querySelector(`[data-k="${cur}"]`); b.classList.toggle('got', !!$('box').querySelector('.s.on')); }

// --- the Earth ---
const EQ = [-28, 12, 60, 110, 160, -75, -120].map(l => at(0, l, 1.003)); let pins = {};
function globe() {
  S.show = null;   S.stage = 'globe'; hush(); shut(); table(null); $('hud').hidden = false; S.pick = null; $('hud').innerHTML = `<div id="eq">קו המשווה</div>${Object.entries(CITIES).map(([k, c]) => `<button type="button" class="pin ${c.side} ${S.been.includes(k) ? 'been' : ''}" data-k="${k}"><span>${c.name}</span></button>`).join('')}<div id="days"></div><div id="note"></div>`;
  pins = Object.fromEntries([...document.querySelectorAll('.pin')].map(b => [b.dataset.k, b])); Object.values(pins).forEach(b => { b.onclick = () => card(b.dataset.k); }); days(); note(); keep();
}
const NISAN = ['ז׳', 'ח׳', 'ט׳', 'י׳', 'י״א', 'י״ב', 'י״ג', 'י״ד'];
const left = () => { if (S.days <= 0) return 'הערב סדר'; const n = Math.floor(S.days), h = S.days % 1; return n < 1 ? 'נשאר חצי יום' : n === 1 ? (h ? 'נשאר יום וחצי' : 'נשאר יום אחד') : `נשארו ${n} ימים${h ? ' וחצי' : ''}`; };
const days = () => { const now = 7 - Math.ceil(S.days); $('days').innerHTML = `<b>${left()}</b><span aria-label="התאריך היום: ${NISAN[now]} בניסן. הסדר בערב י״ד">${NISAN.map((d, i) => `<i class="${i < now ? 'x' : i === now ? 'now' : ''} ${i === 7 ? 'sd' : ''}">${d}</i>`).join('')}<em>ניסן</em></span>`; };
function note() { $('note').innerHTML = `<h2>לאן הגיע יוסף?</h2>${S.clues.map(c => `<p class="clue"><span>${CLUE[c]}</span></p>`).join('') || '<p style="margin-top:6px">עוד לא סימנתם רמזים. כל טיסה עולה יום.</p>'}${S.been.length ? '' : '<p style="color:var(--dim);margin-top:6px">גוררים את כדור הארץ כדי לסובב.</p>'}<div class="row" style="margin-top:8px"><button class="alt" id="tobox" type="button" style="padding-inline:0">לחזור לקופסה</button></div>`; $('tobox').onclick = () => { paper(); box(); }; }
E.onframe = () => { if (S.stage === 'hunt') for (const b of document.querySelectorAll('.spot')) { const c = PLACES[b.dataset.p], p = E.spot(at(c.lat, c.lon)); b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } if (S.stage === 'hunt' && S.spot && $('here')) { const p = E.spot(at(S.spot.lat, S.spot.lon)); $('here').style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } if (S.stage !== 'globe' || $('hud').hidden) return; for (const [k, b] of Object.entries(pins)) { const c = CITIES[k], p = E.spot(at(c.lat, c.lon)); b.style.visibility = p.on ? '' : 'hidden'; b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } let best = null; for (const q of EQ) { const p = E.spot(q); if (p.on && p.x > 20 && p.x < innerWidth - 90) { const m = Math.abs(p.x - innerWidth * .5); if (!best || m < best.m) best = { ...p, m }; } } const e = $('eq'); if (e) { e.style.visibility = best ? '' : 'hidden'; if (best) e.style.transform = `translate(${best.x.toFixed(1)}px,${(best.y - 26).toFixed(1)}px)`; } };
function card(k) {
  const c = CITIES[k], m = Math.max(c.then, c.now), W = n => Math.max(1, n / m * 100), B = (n, cl) => `<div class="${n / m > .36 ? 'dk' : 'out'}"><i style="width:${W(n)}%"></i><em style="${n / m > .36 ? '' : `right:calc(${W(n)}% + 8px)`}">${nf(n)}</em></div>`; S.pick = k; tone(640, .03, .08); Object.entries(pins).forEach(([q, b]) => b.classList.toggle('on', q === k)); E.city(k, c).catch(() => {}); if (k === 'ZA') $('t_door').src = 't_door.webp';
  $('card')?.remove(); const d = document.createElement('div'); d.id = 'card'; d.innerHTML = `<button id="close" type="button" aria-label="סגירה">×</button><h2>${c.name}</h2><p style="color:var(--dim)">יהודים במדינה</p><div class="bar"><span>1970</span>${B(c.then)}</div><div class="bar n"><span>היום</span>${B(c.now)}</div><div class="row" style="margin-top:12px">${S.been.includes(k) ? '<p>כבר הייתם כאן.</p>' : `<button class="go" id="fly" type="button">לטוס ל${c.city}</button><span>יום אחד</span>`}</div>`; $('hud').append(d); if (innerWidth <= 760) $('note').hidden = true;
  $('close').onclick = () => { d.remove(); $('note').hidden = false; pins[k].classList.remove('on'); S.pick = null; }; if ($('fly')) $('fly').onclick = () => fly(k);
}
const spend = (n = 1) => { S.days = Math.max(0, S.days - n); };
async function fly(k) {
  const c = CITIES[k], from = S.at ? CITIES[S.at] : HOME; S.stage = 'fly'; S.been.push(k); S.tries.push({ k, clues: [...S.clues] }); S.at = k; $('hud').hidden = true; spend(); hiss(.16, 6, 420, .5); tone(90, .05, 5.5, 'triangle', 60);
  const sk = () => E.skip(); $('earth').addEventListener('pointerdown', sk); try { await E.fly(k, from, c); } catch { talk('<p class="beat">התמונה של העיר לא נטענה. נסו שוב.</p><div class="row"><button class="go" id="go" type="button">לחזור</button></div>'); S.days++; S.been.pop(); go().onclick = async () => { hush(); await E.back(); globe(); }; return; } finally { $('earth').removeEventListener('pointerdown', sk); }
  S.stage = 'land'; if (k === 'ZA') { S.key = Math.max(S.days, 3); if (S.days <= 0) { await lines(['יוהנסבורג. זו העיר הנכונה. אבל הערב כבר סדר, ואין זמן לחפש.'], true, 'הביתה'); return lose(); } warm(); await lines(['יוהנסבורג. פסח כאן בסתיו, והמספרים מתאימים. הגעתם לעיר הנכונה.', 'אבל זו עיר של מיליונים. אין לכם כתובת, ושם המשפחה השתנה.', 'איפה שואלים על קרוב משפחה? כל ביקור לוקח חצי יום. אם נתקעתם, לחצו על "איך מנצחים?".'], true, 'אל העיר'); hush(); for (const p of Object.keys(WHO)) $('t_' + p).src = `t_${p}.webp`; await E.scan(c); return hunt(); } sad();
  await lines([`${c.city}. שאלתם בבית הכנסת, במשרד הקהילה ובמועדון הספורט. אף אחד לא מכיר את יוסף.`, [`${LOCAL[k]}, ${c.city}`, c.no || spring(c)], ['סבתא רבקה', S.days === 0 ? 'הערב סדר. תחזרו הביתה.' : S.days < 3 ? 'הימים נגמרים. תקראו שוב, לאט.' : 'אז הוא לא שם. מה עוד הוא כתב?']], true, S.days ? 'לחזור למפה' : 'הביתה'); if (S.days <= 0) return lose(); hush(); await E.back(); globe();
}
// --- the door in Johannesburg ---
async function door() { S.door = true;
  tone(180, .09, .12, 'square'); setTimeout(() => tone(180, .09, .12, 'square'), 260);
  table('door'); await lines(['מצאתם את הרחוב שליד המגרש. בבית האחרון יש דלת ירוקה. מישהי פותחת.', ['טלי, 17', S.know.tali ? 'גבי כתב לי שאתם בדרך. יש לכם דקה.' : 'מי אתם?'], ['טלי, 17', 'סבא שלי באמת היה יוסף. אבל אתם יכולים להיות כל אחד. איך ידעתם לבוא דווקא לדרום אפריקה?']], true, 'להסביר לה'); prove();
}
// you can only use what you marked in the papers
function prove(msg = '') {
  S.stage = 'prove'; const sel = [], L = S.clues; const reopen = () => { hush(); S.ret = { text: 'לחזור לטלי', go: () => { shut(); table('door'); prove(); } }; box(); };
  talk(`<p class="who">טלי, 17</p><p>${msg || 'תראו לי שני משפטים שמתאימים, יחד, רק לדרום אפריקה.'}</p>${L.length < 2 ? `<p style="margin-top:8px">סימנתם ${L.length ? 'רק רמז אחד' : 'אפס רמזים'}. צריך שניים.</p>` : ''}<div id="picks">${L.map(k => `<button class="pick" type="button" data-c="${k}" aria-pressed="false">${CLUE[k]}</button>`).join('')}</div><div class="row"><button class="go" id="go" type="button" disabled>להראות</button><button class="alt" id="re" type="button">לחפש שוב בקופסה</button></div>`);
  $('re').onclick = reopen; $('picks').onclick = e => { const b = e.target.closest('.pick'); if (!b) return; const k = b.dataset.c, i = sel.indexOf(k); if (i >= 0) sel.splice(i, 1); else { if (sel.length === 2) sel.shift(); sel.push(k); } pencil(); document.querySelectorAll('.pick').forEach(x => { const o = sel.includes(x.dataset.c); x.classList.toggle('on', o); x.setAttribute('aria-pressed', o); }); go().disabled = sel.length < 2; };
  go().onclick = async () => { S.tries.push({ proof: [...sel] }); const bad = sel.filter(k => !['c2', 'c3', 'l2'].includes(k)); if (proved(sel)) { tone(660, .04, .3); await lines([['טלי, 17', 'פסח בסתיו, וקהילה שנשאר ממנה חצי. זה באמת רק אנחנו.'], ['טלי, 17', 'סבא כתב לה שלוש פעמים. היא לא ענתה אף פעם. אז למה שאבוא אליה עכשיו?']], true, 'לפתוח את הקופסה'); cur = 'photo'; flip = false; S.lock = true; return box('tali'); }
    sad(); const free = S.know.tali && !S.grace, t = ['טלי, 17', WEAK[bad[0] || sel[0]]]; if (free) { S.grace = true; await lines([t, ['טלי, 17', 'רק בגלל גבי אני לא סוגרת. תנסו שוב.']], true, 'לנסות שוב'); return prove(); } spend(); if (S.days <= 0) { await lines([t, 'הדלת נסגרה. הערב סדר, ואין עוד ימים.'], true, 'הביתה'); return lose(); }
    await lines([t, `הדלת נסגרה. חיכיתם עד הבוקר. ${left()}.`], true, 'לדפוק שוב'); prove(); };
}
// --- the city: ask in four places, then find the house on the satellite picture ---
const known = () => Object.keys(FACT).filter(f => S.know[f] && !(f === 'abie' && S.know.golf));
function hunt() {
  S.door = false; S.show = null;   S.stage = 'hunt'; hush(); shut(); table(null); $('hud').hidden = false; $('hud').innerHTML = `${Object.entries(PLACES).map(([k, p]) => `<button type="button" class="pin spot ${p.side} ${S.know[GIVES[k]] ? 'been' : ''}" data-p="${k}"><span>${p.name}</span></button>`).join('')}<div id="here" hidden></div><div id="days"></div><div id="note"></div>`; days(); S.spot = null;
  const nt = () => { const c4 = S.clues.includes('c4'); $('note').innerHTML = `<h2>${STEPS.find(s => s[0] === step())[1]}</h2>${known().map(f => `<p class="clue"><span>${FACT[f]}</span></p>`).join('')}${S.know.golf && c4 ? `<p class="clue"><span>${CLUE.c4}</span></p>` : ''}${known().length || S.spot ? '' : '<p style="margin-top:6px">דני, הבן של יוסף. טלי, הבת של דני. זה כל מה שאתם יודעים.</p>'}${S.spot ? '' : `<div id="ask">${Object.entries(PLACES).filter(([k]) => !S.know[GIVES[k]]).map(([k, p]) => `<button class="ask" type="button" data-p="${k}">${p.name}</button>`).join('')}</div>`}<p style="color:var(--dim);margin-top:6px">${S.spot ? 'הבית הנכון: חינם. דלת לא נכונה: יום.' : S.know.golf ? 'מצאו את הבית מלמעלה ולחצו על המקום.' : 'ביקור: חצי יום.'}</p><div class="row" style="margin-top:4px">${S.spot ? '<button class="go" id="knock" type="button">לדפוק כאן</button><button class="alt" id="unspot" type="button">לבטל</button>' : ''}<button class="alt" id="tobox" type="button">לחזור לקופסה</button></div>`;
    $('tobox').onclick = () => { paper(); S.ret = { text: 'לחזור לעיר', go: hunt }; box(); }; if (S.spot) { $('knock').onclick = knock; $('unspot').onclick = () => { S.spot = null; $('here').hidden = true; nt(); }; } document.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => S.know[GIVES[b.dataset.p]] || visit(b.dataset.p); }); };
  S.nt = nt; nt(); keep(); E.ontap = p => { if (S.stage !== 'hunt') return; const first = !S.spot; S.spot = p; $('here').hidden = false; tone(640, .03, .08); if (first) { nt(); $('note').classList.remove('min'); } };
}
const GIVES = { shul: 'name', office: 'abie', sport: 'golf', club: 'tali' };
// a visit takes half a day. true = there is still time
async function half(L, last) { spend(.5); await lines(L, true, S.days > 0 ? last || `${left()}. לחזור לעיר` : 'הביתה'); if (S.days <= 0) { lose(); return false; } return true; }
async function visit(k) {
  S.stage = 'visit'; $('hud').hidden = true; S.seen.push(k); S.tries.push({ visit: k, know: known() }); hiss(.08, .8, 500); table(k); const w = WHO[k], n = S.know.name;
  const no = async t => { sad(); if (await half([[w, t[0]], [w, t[1]]])) hunt(); };
  if (k === 'shul') { await lines([[w, 'יוסף מקובנה? שמות של מי שנפטר כתובים כאן על הלוח, עם העיר שבה נולדו.'], [w, 'אבל יש לי ארבעה אנשים בשם יוסף. איזה מהם שלכם?']], true, 'לקרוא את הלוח'); return plates(); }
  if (k === 'office') { if (!n) return no(['יש לי תיקים של אלפי משפחות. בלי שם המשפחה של היום אני לא יכולה לחפש.', 'יוסף נפטר, נכון? חפשו מקום שבו זוכרים את מי שנפטר.']); await lines([[w, 'קיי, מקובנה. יש תיק. אבל כתובת אסור לי לתת.'], [w, 'אני יכולה להראות לכם את הכיתה של דני, 1974. ליד כל ילד רשום איפה הוא גר היום.']], true, 'לפתוח את התיק'); return register(); }
  if (k === 'sport') { if (!n) return no(['דני? יש כאן שישה דני. דני מה?', 'קודם תבררו איזה שם משפחה יש להם היום.']); if (!S.know.abie) return no(['דני קיי? אולי אני מכיר. אבל אני לא מספר לזרים איפה אנשים גרים.', 'תלכו למשרד הקהילה. אם הם ישלחו אתכם אליי, נדבר.']); await lines([[w, 'אורנה שלחה אתכם? בסדר. דני ואני חברים מכיתה א׳.'], [w, 'אבל קודם תראו לי משהו שבא מדני עצמו.']], true, 'לפתוח את הקופסה'); cur = 'photo'; flip = false; S.lock = true; return box('abie'); }
  if (!n) return no(['טלי? יש אצלנו ארבע. טלי מה?', 'שם משפחה יעזור לי למצוא אותה.']);
  await lines([[w, 'טלי קיי? היא מדריכה איתי. בשבוע שעבר היא העבירה פעולה על שורשים.'], [w, 'זה מה שהיא תלתה על הלוח.']], true, 'להסתכל'); S.know.tali = true;
  sheet('הלוח במועדון', `<div class="sheet port wide2"><div>${TREE}</div></div>`, 'המשך', async () => { warm(); if (await half([[w, 'היא לא תשמח לראות אתכם. אבל אכתוב לה שאתם בדרך, אז היא תקשיב.']])) hunt(); });
}
// one source on the table, in front of the person who keeps it
function sheet(title, html, btn, next) { hush(); $('box').hidden = false; $('table').className = 'box'; $('box').innerHTML = `<p id="say">${title}</p><div id="stagep">${html}</div>${btn ? `<div class="row" style="margin:0"><button class="go" id="go" type="button">${btn}</button></div>` : ''}`; paper(); if (btn) $('box').querySelector('.go').onclick = () => { shut(); next(); }; }
function plates() {
  S.stage = 'plates'; sheet('מי מהם הוא יוסף שלכם?', `<div class="plates">${PLATES.map((p, i) => `<button class="plate" type="button" data-i="${i}"><b>${p.n} ז״ל</b><span>נולד: ${p.b}</span><span>נפטר: ${p.d}</span></button>`).join('')}</div>`); $('box').insertAdjacentHTML('beforeend', '<div class="row" style="margin:0"><button class="alt" id="look" type="button">לבדוק בקופסה</button></div>');
  $('look').onclick = () => { S.ret = { text: 'לחזור ללוח', go: () => { table('shul'); plates(); } }; box(); };
  $('box').querySelectorAll('.plate').forEach(b => { b.onclick = async () => { const p = PLATES[b.dataset.i]; S.tries.push({ plate: p.n }); shut(); if (!p.ok) { sad(); if (await half([[WHO.shul, p.no]], `${left0(.5)}. לקרוא שוב`)) plates(); return; }
    warm(); S.know.name = true; if (await half([[WHO.shul, 'יוסף קיי. נולד בקובנה, ונפטר כאן ב-1994. דני, הבן שלו, תרם את השלט.'], [WHO.shul, 'קיי. בקובנה זה בטח היה שם אחר, ארוך יותר.']])) hunt(); }; });
}
const left0 = n => { S.days -= n; const t = left(); S.days += n; return t; };
function register() {
  S.stage = 'register'; sheet('את מי כדאי לשאול על דני?', `<div class="reg">${CLASS.map(([n, c, t], i) => `<button type="button" data-i="${i}" class="${c === 'יוהנסבורג' ? 'here' : ''}"><b>${n}</b><span>${c}</span>${t ? `<small>${t}</small>` : ''}</button>`).join('')}</div>`);
  $('box').querySelectorAll('.reg button').forEach(b => { b.onclick = async () => { const [n, c, , f] = CLASS[b.dataset.i], w = WHO.office; S.tries.push({ classmate: n }); if (f === 1) return ($('say').textContent = 'את הכתובת של דני אסור לאורנה לתת. מי עוד יכול לעזור?'); shut();
    if (f !== 2) { sad(); if (await half([[w, c !== 'יוהנסבורג' ? `${n}? זה ב${c}. כתבנו לשם, חיכינו חצי יום, ואין תשובה.` : `התקשרנו. ${n} ודני לא נפגשו כבר שנים.`]], `${left0(.5)}. לחפש שוב`)) register(); return; }
    warm(); S.know.abie = true; if (await half([[w, 'אייבי, נכון. הוא רואה את דני כל שבוע במרכז הספורט. תגידו לו שאורנה שלחה אתכם.'], [w, 'ספרתם? 24 ילדים, ועשרה נשארו בעיר. זו לא רק הכיתה של דני. זו כל הקהילה.']])) hunt(); }; });
}
async function trust(k) {
  const w = WHO.sport; S.tries.push({ abie: k }); shut(); S.lock = false; table('sport'); if (k !== 'letter') { sad(); if (await half([[w, TRUST[k]]], `${left0(.5)}. להראות משהו אחר`)) { S.lock = true; box('abie'); } return; }
  warm(); S.know.golf = true; if (await half([[w, 'את הכתב הזה אני מכיר מכיתה א׳. הוא אף פעם לא למד לכתוב ישר.'], [w, 'אני מסיע אותו הביתה אחרי כל אימון. יוצאים צפונה, והמגדלים נשארים מאחור.'], [w, 'הרחוב שלו נגמר במגרש גולף. לא הגדול. הקטן, שנראה מלמעלה כמו משולש.']])) hunt();
}
async function knock() {
  const p = S.spot, km = Math.hypot((p.lat - HOUSE.lat) * 111.3, (p.lon - HOUSE.lon) * 99.9); S.tries.push({ house: [p.lat.toFixed(3), p.lon.toFixed(3)], km: +km.toFixed(1) }); $('hud').hidden = true; S.stage = 'knock'; if (km <= HOUSE.km) { S.home = true; return door(); }
  sad(); spend(); await lines([`הלכתם מבית לבית עד הערב. ${miss(p, S.know.golf)}`], true, S.days > 0 ? `${left()}. להמשיך` : 'הביתה'); if (S.days <= 0) return lose(); hunt();
}
async function give(k) {
  if (k !== 'env') { sad(); S.tries.push({ show: k }); { if (S.know.tali && !S.grace) { S.grace = true; say(`${SHOW[k]} רק בגלל גבי אני עוד כאן.`); $('say').style.color = 'var(--flame)'; return; } spend(); if (S.days <= 0) { shut(); table('door'); await lines([['טלי, 17', SHOW[k]], 'הדלת נסגרה. הערב סדר, ואין עוד ימים.'], true, 'הביתה'); return lose(); } }
    say(`${SHOW[k]} (עבר עוד יום. ${left()})`); $('say').style.color = 'var(--flame)'; return; }
  S.sealed = false; paper(); $('box').innerHTML = `<p id="say">טלי פותחת את המעטפה.</p><div id="stagep"><div class="sheet port"><div>${PAPERS.env.open}</div></div></div><div class="row" style="margin:0"><button class="go" id="go" type="button">המשך</button></div>`; S.stage = 'read'; await new Promise(r => { $('box').querySelector('.go').onclick = r; }); shut(); table('door'); warm();
  await lines([['טלי, 17', 'היד. אבא אומר שסבא סיפר על היד הקטנה ברציף עד הסוף.'], ['טלי, 17', 'חכו רגע. אני מביאה תיק. ואת הדף שלו.']], true, 'לטוס הביתה יחד'); home();
}
async function home() {
  S.stage = 'end'; hush(); table('seder1'); await wait(1300); E.hide = true; warm();
  talk(`<div id="strips">${PAPERS.hag.front}${STRIP2}</div><p class="beat">הצלחתם. טלי יושבת ליד השולחן. ${S.days === 0 ? 'הערב סדר.' : `${left()}, ועוד שלושה כיסאות.`}</p><p style="margin-top:6px">כאן נגמרת הסצנה הראשונה.</p><div class="row"><button class="go" id="go" type="button">לשחק שוב</button></div>`, true); try { localStorage.removeItem(KEY); } catch {} go().onclick = () => again();
}
async function lose() {
  const at = step(), city = S.at === 'ZA'; S.stage = 'lost'; S.ret = null; S.lock = false; S.show = null; S.tries.push({ lost: at }); shut(); table('seder0'); await wait(1300); E.hide = true; sad(); await lines(['ליל הסדר. סבתא מזגה כוס אחת, וארבעה כיסאות ריקים.'], true, 'מה חסר לנו?');
  talk(`<p class="beat">${LACK[at]}</p><p style="margin-top:6px">${city ? 'מה שגיליתם נשאר אצלכם. אפשר להמשיך מיוהנסבורג, עם שלושה ימים.' : 'הסימונים שלכם בניירות נשארו. אפשר לנסות שוב, ולפתוח רמזים ב"איך מנצחים?".'}</p><div class="row"><button class="go" id="go" type="button">${city ? 'להמשיך מיוהנסבורג' : 'לנסות שוב'}</button>${city ? '<button class="alt" id="fresh" type="button">מההתחלה</button>' : ''}</div>`);
  go().onclick = () => { if (city) { S.days = 3; S.grace = false; S.at = 'ZA'; S.lock = false; hush(); S.home ? door() : town(); } else again(S.clues); }; if (city) $('fresh').onclick = () => again();
}
// straight to the city, without the flight
async function town() { table(null); E.free = false; E.landed = false; const c = CITIES.ZA; try { await E.city('ZA', c); for (const [q, p] of Object.entries(E.cities)) (await p).forEach(m => { m.visible = q === 'ZA'; }); } catch { return globe(); } if (E.line) { E.scene.remove(E.line); E.line = null; } Object.assign(E.view, { lat: c.lat, lon: c.lon, d: .02, tilt: 0, head: 0, off: 1 }); for (const p of Object.keys(WHO)) $('t_' + p).src = `t_${p}.webp`; $('t_door').src = 't_door.webp'; await E.scan(c); hunt(); }

// --- how to win: the goal, the steps, the price of each thing, and hints up to the full answer. Always one tap away ---
function step() { if (S.stage === 'end') return null; if (S.show === 'tali' && S.lock) return 'env'; if (S.stage === 'prove' || S.door) return 'prove'; if (S.at !== 'ZA') return 'land'; return !S.know.name ? 'name' : !S.know.abie ? 'abie' : !S.know.golf ? 'golf' : 'house'; }
function guide(first) {
  const now = step(), i = STEPS.findIndex(s => s[0] === now), far = S.at === 'ZA', L = far ? STEPS : [STEPS[0], [null, 'שואלים בעיר על המשפחה', 'בית כנסת, משרד הקהילה, מרכז ספורט ותנועת נוער. כל אחד יודע משהו אחר.'], STEPS[4], [null, 'משכנעים את מי שפותח את הדלת', 'עם המשפטים שסימנתם והניירות שבקופסה.']], n = S.hint[now] || 0, d = $('dlg');
  d.innerHTML = `<div class="guide"><h2>איך מנצחים?</h2><p class="aim">מוצאים את המשפחה של יוסף ומביאים אותה לסדר, לפני ליל הסדר. ${now && !first ? `<b>${left()}.</b>` : ''}</p><ol>${L.map((s, j) => { const c = !now || (far && j < i) ? 'done' : (far ? j === i : j === 0) ? 'now' : ''; return `<li class="${c}"><b>${s[1]}</b>${c === 'done' ? '' : `<span>${s[2]}</span>`}</li>`; }).join('')}</ol>${now && !first ? `<div id="hints"><h3>רמזים לשלב הזה</h3>${HINTS[now].slice(0, n).map(h => `<p>${h}</p>`).join('')}${n < 3 ? `<button class="ask" id="more" type="button">${['רמז', 'עוד רמז', 'להראות את התשובה'][n]}</button>` : ''}</div>` : ''}<h3>מה זה עולה?</h3><dl>${COST.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>נגמרו הימים? תראו מה היה חסר, ותוכלו לנסות שוב.</p>${far && !S.know.tali ? '<p>לא חייבים לבקר בתנועת הנוער. מי שמבקר שם מקבל טעות אחת בחינם אצל טלי.</p>' : ''}</div><button class="go" type="button">${first ? 'הבנתי, לפתוח את הקופסה' : 'לחזור למשחק'}</button>`;
  if (!d.open) d.showModal(); d.scrollTop = 0; const shutd = () => d.close(); d.querySelector('.go').onclick = shutd; if ($('more')) $('more').onclick = () => { S.hint[now] = n + 1; S.tries.push({ hint: now, level: n + 1 }); pencil(); if (now === 'house' && n === 2 && S.stage === 'hunt') { S.spot = { lat: HOUSE.lat, lon: HOUSE.lon }; E.view.lat = HOUSE.lat - (innerWidth < innerHeight ? .03 : .005); E.view.lon = HOUSE.lon; $('here').hidden = false; S.nt(); } keep(); guide(); $('hints').scrollIntoView({ block: 'center' }); };
  return new Promise(r => { d.onclose = r; });
}
$('how').onclick = () => guide();

// --- keep the place, so that leaving the page never loses the game ---
const KEY = 'seven-days-1';
function keep() { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(['days', 'clues', 'been', 'know', 'seen', 'grace', 'at', 'tries', 'hint'].map(k => [k, S[k]])))); } catch {} }
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {} if (saved && !(saved.days > 0 && (saved.clues.length || saved.been.length))) saved = null;
if (saved) { $('go').insertAdjacentHTML('beforebegin', '<button class="go" id="cont" type="button">להמשיך מאיפה שעצרתם</button>'); $('go').className = 'alt'; $('go').textContent = 'משחק חדש'; $('cont').onclick = async () => { try { ac = new AudioContext(); ac.resume(); } catch {} $('cont').disabled = true; $('how').hidden = false; await load; if (S.fail) return; Object.assign(S, saved); hush(); if (S.at === 'ZA') town(); else globe(); }; }

// on a phone the notes fold away as soon as you touch the map; a tap on the title opens them again
const small = () => innerWidth <= 760;
$('earth').addEventListener('pointerdown', () => { if (small()) $('note')?.classList.add('min'); });
$('hud').addEventListener('click', e => { if (small() && e.target.closest('#note h2')) $('note').classList.toggle('min'); });

// a new try: same story, seven new days
function again(clues = []) { try { localStorage.removeItem(KEY); } catch {} Object.assign(S, { days: 7, clues, hint: {}, door: false, home: false, show: null, been: [], know: {}, seen: [], grace: false, at: null, lock: false, ret: null, spot: null, sealed: true }); Object.assign(E, { landed: false, over: false, free: true, anim: null }); Object.assign(E.view, { lat: 27, lon: 16, d: E.base, tilt: 0, head: 0, off: 0 }); if (E.line) { E.scene.remove(E.line); E.line = null; } cur = 'photo'; flip = false; hush(); box(); }

// --- start ---
const load = E.load().then(() => { E.hide = true; S.ready = true; }).catch(e => { console.error(e); S.fail = true; });
$('go').onclick = async () => {
  try { ac = new AudioContext(); ac.resume(); } catch {} S.stage = 'intro'; paper();
  await lines([['סבתא רבקה, בת מאה', 'ברציף ההוא היינו חמישה. אחר כך כל אחד הגיע לארץ אחרת.'], ['סבתא רבקה, בת מאה', 'אבא קרע דף מההגדה לחמישה חלקים, ונתן לכל ילד משפט. אני רוצה לקרוא פעם אחת את כל הדף.'], 'ליל הסדר בעוד שבעה ימים, וארבעה כיסאות ריקים. כל טיסה לוקחת יום.', 'שמות המשפחה השתנו, והכתובת על המכתב האחרון נמחקה. יש רק קופסה. מתחילים ביוסף, האח הגדול.'], false, 'לפתוח את הקופסה');
  await load; if (S.fail) { talk('<p class="beat">כדור הארץ לא נטען. רעננו את הדף.</p>'); return; } $('how').hidden = false; await guide(true); hush(); box();
};
