// A detective story. Read the family's papers, work out the country from what is written and from the numbers, fly, prove it at the door.
import { Earth, at } from './earth.js';
import { CITIES, HOME, LOCAL, hour, strips } from './story.js';
import { COST } from './shared.js';
import { LORE, curve } from './lore.js';
import { act } from './hands.js';
import { Track } from './stats.js';
import c1 from './c1.js';
import c2 from './c2.js';
import c3 from './c3.js';
import c4 from './c4.js';
const CH = [c1, c2, c3, c4]; let C = c1, CLUE = {};
const start = n => { C = CH[n]; CLUE = Object.fromEntries([...Object.values(C.papers).map(p => (p.front || '') + (p.back || '')).join('').matchAll(/data-s="(\w+)">([^<]+)</g)].map(m => [m[1], m[2]])); }; start(0);
const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), nf = n => n.toLocaleString('en-US');
const S = window.__s = { stage: 'title', ch: 0, done: [], days: 7, clues: [], been: [], tries: [], know: {}, seen: [], hint: {}, sealed: true };
const E = window.__e = new Earth($('earth'));

// --- sound: everything is made here, no files ---
let ac, on = true, hum;
const tone = (f, v = .05, t = .12, type = 'sine', to) => { if (!on || !ac) return; const n = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + t); g.gain.setValueAtTime(1e-4, n); g.gain.linearRampToValueAtTime(v, n + .012); g.gain.exponentialRampToValueAtTime(1e-4, n + t); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + t + .02); };
const hiss = (v, t, f = 1800, q = .7) => { if (!on || !ac) return; const n = ac.currentTime, b = ac.createBuffer(1, ac.sampleRate * t, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; l.type = 'bandpass'; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(1e-4, n); g.gain.linearRampToValueAtTime(v, n + t * .3); g.gain.exponentialRampToValueAtTime(1e-4, n + t); s.connect(l).connect(g).connect(ac.destination); s.start(); };
const paper = () => hiss(.10, .22, 3200), pencil = () => { hiss(.07, .16, 5200, 2); }, warm = () => [220, 277, 330, 440].forEach((f, i) => setTimeout(() => tone(f, .045, 2.4), i * 170)), sad = () => { slip(); [330, 294, 247].forEach((f, i) => setTimeout(() => tone(f, .045, 1.1), i * 260)); };
$('snd').onclick = () => { on = !on; $('snd').classList.toggle('off', !on); $('snd').setAttribute('aria-pressed', on); };
$('src').onclick = () => { $('dlg').innerHTML = '<h2>מה אמיתי כאן</h2>' + '<p><b>על מה המשחק מבוסס.</b> על המסמך של פרופ׳ סרג׳ו דלה-פרגולה מהאוניברסיטה העברית, אוכלוסיית היהודים בעולם, שהסוכנות היהודית מפרסמת. <a href="https://www.jewishagency.org/world-jewish-population/">העמוד של הסוכנות</a></p>' + (told() ? '<p><b>פרטיות.</b> יוצר המשחק רואה איך הולך לשחקנים: כמה זמן שיחקו, לאן הגיעו, וכמה רמזים וטעויות היו. בלי שם ובלי התשובות שלכם.</p>' : '') + '<p><b>המספרים.</b> יהודים בכל מדינה ב-1970 ובתחילת 2024: סרג׳ו דלה-פרגולה, World Jewish Population 2024, טבלה 8.6. <a href="https://www.cbs.gov.il/he/Events/Documents/World%20DellaPergola%202024%20complete.pdf">המחקר</a></p><p><b>הסיפור של הקהילות.</b> האירועים והמספרים לפני 1970: Jewish Virtual Library (<a href="https://www.jewishvirtuallibrary.org/south-africa-virtual-jewish-history-tour">דרום אפריקה</a>, <a href="https://www.jewishvirtuallibrary.org/argentina">ארגנטינה</a>), <a href="https://ijs.org.au/post-war-jewish-migration/">סוזן רוטלנד על אוסטרליה</a>, <a href="https://mdpi.com/2077-1444/13/12/1192">מהגרים מדרום אפריקה באוסטרליה</a>, The Canadian Encyclopedia (<a href="https://www.thecanadianencyclopedia.ca/article/jewish-canadians">יהודי קנדה</a>, <a href="https://thecanadianencyclopedia.ca/en/article/joe-shuster">ג׳ו שוסטר</a>), <a href="https://www.jta.org/archive/around-the-jewish-world-canadian-jewish-population-rising-but-not-as-fast-as-countrys-muslims">מפקד 2001 בקנדה</a>, וערכי ויקיפדיה על <a href="https://en.wikipedia.org/wiki/History_of_the_Jews_in_South_Africa">דרום אפריקה</a>, <a href="https://en.wikipedia.org/wiki/History_of_the_Jews_in_Argentina">ארגנטינה</a>, <a href="https://en.wikipedia.org/wiki/Australian_Jews">אוסטרליה</a> ו<a href="https://en.wikipedia.org/wiki/John_Monash">ג׳ון מונאש</a>. מספרים ישנים הם הערכות.</p><p><b>התמונות מהחלל.</b> הכדור: NASA Blue Marble. הערים: לווייני Sentinel-2, מכיל נתוני Copernicus Sentinel מעובדים, 2023–2024.</p><p><b>המשפחה.</b> רבקה, ארבעת האחים וכל הצאצאים שלהם בדויים. גם הניירות, הבתים, האנשים בערים והמקומות שבהם שואלים.</p><p><b>פסח בסתיו.</b> בחצי הכדור הדרומי העונות הפוכות, ולכן פסח חל שם בסתיו. <a href="https://www.jta.org/archive/passover-feature-different-season-same-holiday-its-passover-down-under-mate">כתבה של JTA</a></p><p><b>הקהילה.</b> בדרום אפריקה פועלים באמת <a href="https://www.sajr.co.za/changing-world-forces-change-to-maccabi/">מכבי</a> ו<a href="https://www.sajr.co.za/youth-movements-healthy-competition-on-eve-of-machanot/">תנועות נוער</a> כמו הבונים דרור ובני עקיבא. רוב יהודי דרום אפריקה הם צאצאי משפחות שבאו מליטא, וב-1930 חוק מכסות כמעט סגר בפניהן את השער. לכן יוסף נוסע ב-1929.</p><p><b>השעון.</b> השעות בכל ארץ נכונות לליל הסדר של 2026, 1 באפריל.</p><p><b>ילדים מגטו קובנה.</b> אלה בדויה, אבל ילדים באמת הוברחו מהגטו בשקים. אחד מהם היה בן שמונה, ולימים נשיא בית המשפט העליון: <a href="https://aish.com/smuggled-out-of-kovno-ghetto-in-a-sack/">אהרן ברק</a>. גם למלבורן הגיעו אחרי המלחמה <a href="https://www.monash.edu/buchenwald-boys/melbourne/australia-prepares">ניצולים צעירים בלי הורים</a>.</p><p><b>בואנוס איירס.</b> ב-1936 חיו בעיר <a href="https://www.jewishvirtuallibrary.org/buenos-aires">יותר מ-120,000 יהודים</a>, ופעלו בה מועדוני ספורט יהודיים.</p><p><b>טורונטו.</b> שוק קנסינגטון נקרא פעם <a href="https://thecanadianencyclopedia.ca/en/article/kensington-market">השוק היהודי</a>. שדה התעופה <a href="https://en.wikipedia.org/wiki/Downsview_Airport">דאונסוויו</a> נסגר ב-2024.</p><p><b>הדמויות.</b> Microsoft Rocketbox, רישיון MIT.</p><button class="go" type="button">סגירה</button>'; $('dlg').showModal(); $('dlg').querySelector('.go').onclick = () => $('dlg').close(); };

// --- telling ---
function talk(html, panel = true) { const t = $('talk'); t.hidden = false; t.className = panel ? 'panel' : ''; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; t.innerHTML = html; if (t.querySelector('.who')) act.speak(); else act.rest(); }
// one short line at a time, the player sets the pace
async function lines(L, panel = true, last = 'המשך') { for (const [i, l] of L.entries()) { const [who, text] = Array.isArray(l) ? l : ['', l]; talk(`${who ? `<p class="who">${who}</p>` : ''}<p class="beat">${text}</p><div class="row"><button class="go" id="go" type="button">${i === L.length - 1 ? last : 'המשך'}</button></div>`, panel); await new Promise(r => { go().onclick = r; }); tone(520, .02, .07); } }
const go = () => $('talk').querySelector('.go'), hush = () => { act.rest(); $('talk').hidden = true; $('talk').innerHTML = ''; }, shut = () => { $('box').hidden = true; $('box').innerHTML = ''; $('table').classList.remove('box'); };
const pic = k => { let i = $('t_' + k); if (!i) { i = new Image(); i.id = 't_' + k; i.alt = ''; $('table').append(i); } if (!i.getAttribute('src')) i.src = `t_${k}.webp`; return i; };
const table = (k, cls = '') => { const t = $('table'); if (!k) { t.className = 'off'; E.hide = false; return; } const im = pic(k); document.querySelectorAll('#table img').forEach(i => i.classList.toggle('on', i === im)); t.className = cls; act.show(k, im); };

// --- the box of papers ---
let cur = C.first, flip = false; const img = k => C.places[k].img || k;
function box(mode) {
  S.stage = 'box'; hush(); $('hud').hidden = true; $('box').hidden = false; S.show = mode || null; table(S.show === 'door' ? C.door.img : S.show ? img(S.show) : 'night', 'box'); draw();
}
function draw() {
  const P = C.papers[cur], to = S.show && (S.show === 'door' ? C.door : C.places[S.show].show), port = !!P.port, two = !!P.back; $('box').innerHTML = `<div id="tabs">${Object.entries(C.papers).map(([k, p]) => `<button type="button" data-k="${k}" class="${k === cur ? 'on' : ''} ${S.clues.some(c => ((p.front || '') + (p.back || '')).includes(`"${c}"`)) ? 'got' : ''}">${p.name}</button>`).join('')}</div>
  <div id="stagep"><div class="sheet ${port ? 'port' : ''} ${flip ? 'flip' : ''}"><div>${P.front}</div>${two ? `<div class="bk">${P.back}</div>` : ''}</div></div><p id="say"></p>
  <div class="row" style="margin:0;justify-content:center">${two ? '<button class="alt" id="turn" type="button">להפוך</button>' : ''}${S.show ? `<button class="go" id="give" type="button">להראות ${to.to}</button>` : `<button class="go" id="out" type="button">${S.ret ? S.ret.text : 'אל כדור הארץ'}</button>`}</div>`;
  say(); $('box').querySelectorAll('.s').forEach(e => { e.classList.toggle('on', S.clues.includes(e.dataset.s)); const f = () => mark(e); e.onclick = f; e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); f(); } }; });
  $('tabs').onclick = e => { const k = e.target.dataset.k; if (!k || k === cur) return; cur = k; flip = false; paper(); draw(); };
  if (two) $('turn').onclick = () => { flip = !flip; paper(); $('box').querySelector('.sheet').classList.toggle('flip', flip); if (!S.show) say(); };
  if (S.show) $('give').onclick = () => S.show === 'door' ? give(cur) : trust(S.show, cur); else $('out').onclick = () => { const f = S.ret?.go; S.ret = null; f ? f() : globe(); };
}
const say = t => { $('say').textContent = t || (S.show ? (S.show === 'door' ? C.door.say : C.places[S.show].show.ask) : (S.lock ? '' : C.papers[cur].small) || (S.clues.length ? `סימנתם ${S.clues.length === 1 ? 'ראיה אחת' : S.clues.length + ' ראיות'}. אפשר עד ארבע.` : (C.papers[cur].back && !flip && cur !== 'env' ? 'משהו כתוב מאחור.' : 'משפט שמסגיר איפה הם גרים? לחצו עליו, והוא יישמר כראיה.'))); };
function mark(e) { if (S.show) return; const k = e.dataset.s, i = S.clues.indexOf(k); if (i >= 0) S.clues.splice(i, 1); else if (S.clues.length === 4) return say('כבר יש ארבע ראיות. לחצו על אחת מהן כדי לבטל אותה.'); else S.clues.push(k); pencil(); e.classList.toggle('on', i < 0); say(); const b = $('tabs').querySelector(`[data-k="${cur}"]`); b.classList.toggle('got', !!$('box').querySelector('.s.on')); }

// --- the Earth ---
const EQ = [-28, 12, 60, 110, 160, -75, -120].map(l => at(0, l, 1.003)); let pins = {};
function globe() {
  S.show = null;   S.stage = 'globe'; hush(); shut(); table(null); $('hud').hidden = false; S.pick = null; $('hud').innerHTML = `<div id="eq">קו המשווה</div>${Object.entries(CITIES).map(([k, c]) => `<button type="button" class="pin ${c.side} ${S.been.includes(k) ? 'been' : ''}" data-k="${k}"><span>${c.name}</span></button>`).join('')}<div id="days"></div><div id="note"></div>`;
  pins = Object.fromEntries([...document.querySelectorAll('.pin')].map(b => [b.dataset.k, b])); Object.values(pins).forEach(b => { b.onclick = () => card(b.dataset.k); }); days(); note(); keep();
}
const NISAN = ['ז׳', 'ח׳', 'ט׳', 'י׳', 'י״א', 'י״ב', 'י״ג', 'י״ד'];
const left = () => { if (S.days <= 0) return 'הערב סדר'; const n = Math.floor(S.days), h = S.days % 1; return n < 1 ? 'נשאר חצי יום' : n === 1 ? (h ? 'נשאר יום וחצי' : 'נשאר יום אחד') : `נשארו ${n} ימים${h ? ' וחצי' : ''}`; };
const days = () => { const now = 7 - Math.ceil(S.days); $('days').innerHTML = `<b>${left()}</b><span aria-label="התאריך היום: ${NISAN[now]} בניסן. הסדר בערב י״ד">${NISAN.map((d, i) => `<i class="${i < now ? 'x' : i === now ? 'now' : ''} ${i === 7 ? 'sd' : ''}">${d}</i>`).join('')}<em>ניסן</em></span>`; };
function note() { $('note').innerHTML = `<h2>${C.q}</h2>${S.clues.map(c => `<p class="clue"><span>${CLUE[c]}</span></p>`).join('') || '<p style="margin-top:6px">עוד לא סימנתם ראיות בניירות. כל טיסה עולה יום.</p>'}${S.been.length ? '' : '<p style="color:var(--dim);margin-top:6px">גוררים את כדור הארץ כדי לסובב.</p>'}<div class="row" style="margin-top:8px"><button class="alt" id="tobox" type="button" style="padding-inline:0">לחזור לקופסה</button></div>`; $('tobox').onclick = () => { paper(); box(); }; }
// where to look, after the big hint or after a wrong door: a circle of 2.6 km with the house inside, never in the middle
const area = () => sign() && ((S.hint.house || 0) > 1 || S.tries.filter(t => t.near).length > 1);
// squares of 3 km fixed to the ground, A to F from west to east, 1 to 5 from north to south
const KM3 = 3 / 111.3, cos = () => Math.cos(C.house.lat * Math.PI / 180);
function net() { const f = E.frame.call({ w: 2, h: 1 }, { ...CITIES[C.id], look: C.look }), H = C.house, w = KM3 / cos(), i = Math.floor((H.lon - f.lon) / w + 3), j = Math.floor((f.lat - H.lat) / KM3 + 2.5); return { w, west: H.lon - (i + .6) * w, north: H.lat + (j + .4) * KM3 }; }
const cell = p => { const g = net(), i = Math.floor((p.lon - g.west) / g.w), j = Math.floor((g.north - p.lat) / KM3); return i >= 0 && i < 6 && j >= 0 && j < 5 ? 'ABCDEF'[i] + (j + 1) : ''; };
const bdi = t => `<bdi class="sq">${t}</bdi>`;
function grid() { const b = $('grid'); if (!b) return; if (b.hidden = !sign()) return; const g = net(), p = E.spot(at(g.north, g.west)), q = E.spot(at(g.north - 5 * KM3, g.west + 6 * g.w)), on = S.spot && cell(S.spot); b.style.cssText = `width:${(q.x - p.x).toFixed(1)}px;height:${(q.y - p.y).toFixed(1)}px;transform:translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; if (b.dataset.on !== (on || '')) { b.dataset.on = on || ''; for (const x of b.children) x.classList.toggle('on', x.textContent === on); } }
const WAY = ['צפון', 'צפון-מזרח', 'מזרח', 'דרום-מזרח', 'דרום', 'דרום-מערב', 'מערב', 'צפון-מערב'];
function ring() { const a = $('area'); if (!a) return; if (a.hidden = !area()) return; const H = C.house, y = H.lat + .007, x = H.lon - .011, p = E.spot(at(y, x)), q = E.spot(at(y + .0234, x)), R = Math.hypot(p.x - q.x, p.y - q.y); a.style.cssText = `width:${2 * R}px;height:${2 * R}px;transform:translate(${(p.x - R).toFixed(1)}px,${(p.y - R).toFixed(1)}px)`; }
E.onframe = () => { if (S.stage === 'hunt') { grid(); ring(); } if (S.stage === 'hunt') for (const b of document.querySelectorAll('.spot')) { const c = C.places[b.dataset.p], p = E.spot(at(c.lat, c.lon)); b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } if (S.stage === 'hunt' && S.spot && $('here')) { const p = E.spot(at(S.spot.lat, S.spot.lon)); $('here').style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } if (S.stage !== 'globe' || $('hud').hidden) return; for (const [k, b] of Object.entries(pins)) { const c = CITIES[k], p = E.spot(at(c.lat, c.lon)); b.style.visibility = p.on ? '' : 'hidden'; b.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; } let best = null; for (const q of EQ) { const p = E.spot(q); if (p.on && p.x > 20 && p.x < innerWidth - 90) { const m = Math.abs(p.x - innerWidth * .5); if (!best || m < best.m) best = { ...p, m }; } } const e = $('eq'); if (e) { e.style.visibility = best ? '' : 'hidden'; if (best) e.style.transform = `translate(${best.x.toFixed(1)}px,${(best.y - 26).toFixed(1)}px)`; } };
function card(k) {
  const c = CITIES[k], m = Math.max(c.then, c.now), W = n => Math.max(1, n / m * 100), B = (n, cl) => `<div class="${n / m > .36 ? 'dk' : 'out'}"><i style="width:${W(n)}%"></i><em style="${n / m > .36 ? '' : `right:calc(${W(n)}% + 8px)`}">${nf(n)}</em></div>`; S.pick = k; tone(640, .03, .08); Object.entries(pins).forEach(([q, b]) => b.classList.toggle('on', q === k)); E.city(k, c).catch(() => {}); if (k === C.id) pic(C.door.img);
  $('card')?.remove(); const d = document.createElement('div'); d.id = 'card'; d.innerHTML = `<button id="close" type="button" aria-label="סגירה">×</button><h2>${c.name}</h2><p style="color:var(--dim)">יהודים במדינה</p><div class="bar"><span>1970</span>${B(c.then)}</div><div class="bar n"><span>היום</span>${B(c.now)}</div>${S.ch ? `<p class="clk">כשבישראל 19:00, כאן <b>${hour(c.h)}</b>${c.h < 10 ? ' (כבר מחר)' : ''}</p>` : ''}<div class="row" style="margin-top:12px">${S.been.includes(k) ? '<p>כבר הייתם כאן.</p>' : `<button class="go" id="fly" type="button">לטוס ל${c.city}</button><span>יום אחד</span>`}</div>`; $('hud').append(d); if (innerWidth <= 760) $('note').hidden = true;
  $('close').onclick = () => { d.remove(); $('note').hidden = false; pins[k].classList.remove('on'); S.pick = null; }; if ($('fly')) $('fly').onclick = () => fly(k);
}
const spend = (n = 1) => { S.days = Math.max(0, S.days - n); };
async function fly(k) {
  const c = CITIES[k], from = S.at ? CITIES[S.at] : HOME; S.stage = 'fly'; S.been.push(k); S.tries.push({ k, clues: [...S.clues] }); S.at = k; $('hud').hidden = true; spend(); hiss(.16, 6, 420, .5); tone(90, .05, 5.5, 'triangle', 60);
  const sk = () => E.skip(); $('earth').addEventListener('pointerdown', sk); try { await E.fly(k, from, c); } catch { talk('<p class="beat">התמונה של העיר לא נטענה. נסו שוב.</p><div class="row"><button class="go" id="go" type="button">לחזור</button></div>'); S.days++; S.been.pop(); go().onclick = async () => { hush(); await E.back(); globe(); }; return; } finally { $('earth').removeEventListener('pointerdown', sk); }
  S.stage = 'land'; if (k === C.id) { if (S.days <= 0) { await lines([`${c.city}. זו העיר הנכונה. אבל הערב כבר סדר, ואין זמן לחפש.`], true, 'הביתה'); return lose(); } warm(); await lines(C.land, true, 'אל העיר'); hush(); Object.keys(C.places).forEach(p => pic(img(p))); await E.scan(c); return hunt(); } sad();
  await lines([`${c.city}. שאלתם בבית הכנסת, במשרד הקהילה ובמועדון הספורט. אף אחד לא מכיר את ${C.sib}.`, [`${LOCAL[k]}, ${c.city}`, C.why(k)], ['סבתא רבקה', S.days === 0 ? 'הערב סדר. תחזרו הביתה.' : S.days < 3 ? 'הימים נגמרים. תקראו שוב, לאט.' : 'אז לא שם. מה עוד כתוב בניירות?']], true, S.days ? 'לחזור למפה' : 'הביתה'); if (S.days <= 0) return lose(); hush(); await E.back(); globe();
}
// --- the door ---
async function door() { S.door = true; const D = C.door; tone(180, .09, .12, 'square'); setTimeout(() => tone(180, .09, .12, 'square'), 260);
  table(D.img); await lines([D.came, [D.who, D.hi(S.know)], [D.who, D.doubt]], true, 'להסביר'); prove(); }
const grace = () => C.door.grace && S.know[C.door.grace[0]] && !S.grace;
// you can only use what you marked in the papers
function prove() {
  S.stage = 'prove'; const D = C.door, sel = [], L = S.clues, reopen = () => { hush(); S.ret = { text: 'לחזור לדלת', go: () => { shut(); table(D.img); prove(); } }; box(); };
  talk(`<p class="who">${D.who}</p><p>${D.ask}</p>${L.length < 2 ? `<p style="margin-top:8px">סימנתם ${L.length ? 'רק ראיה אחת' : 'אפס ראיות'}. צריך שתיים.</p>` : ''}<div id="picks">${L.map(k => `<button class="pick" type="button" data-c="${k}" aria-pressed="false">${CLUE[k]}</button>`).join('')}</div><div class="row"><button class="go" id="go" type="button" disabled>להראות</button><button class="alt" id="re" type="button">לחפש שוב בקופסה</button></div>`);
  $('re').onclick = reopen; $('picks').onclick = e => { const b = e.target.closest('.pick'); if (!b) return; const k = b.dataset.c, i = sel.indexOf(k); if (i >= 0) sel.splice(i, 1); else { if (sel.length === 2) sel.shift(); sel.push(k); } pencil(); document.querySelectorAll('.pick').forEach(x => { const o = sel.includes(x.dataset.c); x.classList.toggle('on', o); x.setAttribute('aria-pressed', o); }); go().disabled = sel.length < 2; };
  go().onclick = async () => { S.tries.push({ proof: [...sel] }); const bad = sel.filter(k => !C.good.includes(k)), say = t => [D.who, t]; if (C.ok(sel)) { tone(660, .04, .3); await lines(D.yes.map(say), true, 'לפתוח את הקופסה'); cur = C.first; flip = false; S.lock = true; return box('door'); }
    sad(); const t = say(D.weak[bad[0] || sel[0]]); if (grace()) { S.grace = true; await lines([t, say(D.grace[1])], true, 'לנסות שוב'); return prove(); } spend(); if (S.days <= 0) { await lines([t, 'הדלת נסגרה. הערב סדר, ואין עוד ימים.'], true, 'הביתה'); return lose(); }
    await lines([t, `הדלת נסגרה. חיכיתם עד הבוקר. ${left()}.`], true, 'לדפוק שוב'); prove(); };
}
// --- the city: ask in four places, then find the house on the satellite picture ---
const known = () => Object.keys(C.facts).filter(f => S.know[f] && !(C.hide[f] && S.know[C.hide[f]])), sign = () => S.know[C.order.at(-1)];
// what a hint says about the picture ("upper left") is true only in this view, so the hint also brings the view back
const aim = () => E.aim({ ...E.c, look: C.look });
function hunt() {
  S.door = false; S.show = null; S.here = null; S.stage = 'hunt'; hush(); shut(); table(null); $('hud').hidden = false; $('hud').innerHTML = `${Object.entries(C.places).map(([k, p]) => `<button type="button" class="pin spot ${p.side} ${S.know[p.gives] ? 'been' : ''}" data-p="${k}"><span>${p.name}</span></button>`).join('')}<div id="grid" hidden aria-hidden="true">${[1, 2, 3, 4, 5].flatMap(n => [...'ABCDEF'].map(c => `<b>${c}${n}</b>`)).join('')}</div><div id="area" hidden></div><div id="here" hidden></div><div id="north" aria-hidden="true"><i></i>צפון</div><div id="days"></div><div id="note"></div>`; days(); S.spot = null;
  const nt = () => { const c4 = C.side && S.clues.includes(C.side); $('note').innerHTML = `<h2>${C.steps.find(s => s[0] === step())[1]}</h2>${known().map(f => `<p class="clue"><span>${C.facts[f]}</span>${f === C.order.at(-1) ? `<svg class="shape" viewBox="0 0 64 64" role="img" aria-label="כך זה נראה מלמעלה">${C.shape}</svg>` : ''}</p>`).join('')}${sign() && c4 ? `<p class="clue"><span>${CLUE[C.side]}</span></p>` : ''}${known().length || S.spot ? '' : `<p style="margin-top:6px">${C.none}</p>`}${S.spot ? '' : `<div id="ask">${Object.entries(C.places).filter(([, p]) => !S.know[p.gives]).map(([k, p]) => `<button class="ask" type="button" data-p="${k}">${p.name}</button>`).join('')}</div>`}<p style="color:var(--dim);margin-top:6px">${S.spot ? `${sign() && cell(S.spot) ? `משבצת ${bdi(cell(S.spot))}. ` : ''}הבית הנכון: חינם. דלת לא נכונה: שעה.` : sign() ? 'מצאו את הבית מלמעלה ולחצו על המקום. גוררים כדי לזוז. גלגלת או שתי אצבעות: להתקרב.' : 'ביקור: חצי יום.'}</p><div class="row" style="margin-top:4px">${S.spot ? '<button class="go" id="knock" type="button">לדפוק כאן</button><button class="alt" id="unspot" type="button">לבטל</button>' : ''}<button class="alt" id="tobox" type="button">לחזור לקופסה</button></div>`;
    $('tobox').onclick = () => { paper(); S.ret = { text: 'לחזור לעיר', go: hunt }; box(); }; if (S.spot) { $('knock').onclick = knock; $('unspot').onclick = () => { S.spot = null; $('here').hidden = true; nt(); }; } document.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => S.know[C.places[b.dataset.p].gives] || visit(b.dataset.p); }); };
  if (sign() && C.look && E.c.look !== C.look) aim();
  S.nt = nt; nt(); keep(); E.ontap = p => { if (S.stage !== 'hunt') return; const first = !S.spot; S.spot = p; $('here').hidden = false; tone(640, .03, .08); nt(); if (first) $('note').classList.remove('min'); };
}
// a visit takes half a day. true = there is still time
async function half(L, last) { spend(.5); await lines(L, true, S.days > 0 ? last || `${left()}. לחזור לעיר` : 'הביתה'); if (S.days <= 0) { lose(); return false; } return true; }
async function visit(k) {
  const p = C.places[k], w = p.who; S.stage = 'visit'; S.here = k; $('hud').hidden = true; S.seen.push(k); hiss(.08, .8, 500); table(img(k));
  for (const [f, a, b] of p.need || []) if (!S.know[f]) { S.tries.push({ early: k }); sad(); if (await half([[w, a], [w, b]])) hunt(); return; }
  await lines(p.in.map(t => [w, t]), true, p.btn); if (p.pick) return pick(k); if (p.show) { cur = C.first; flip = false; S.lock = true; return box(k); }
  S.know[p.gives] = true; sheet(p.sheet.title, p.sheet.html, 'המשך', async () => { warm(); if (await half(p.win.map(t => [w, t]))) hunt(); });
}
// one source on the table, in front of the person who keeps it
function sheet(title, html, btn, next) { hush(); $('box').hidden = false; $('table').className = 'box'; $('box').innerHTML = `<p id="say">${title}</p><div id="stagep">${html}</div>${btn ? `<div class="row" style="margin:0"><button class="go" id="go" type="button">${btn}</button></div>` : ''}`; paper(); if (btn) $('box').querySelector('.go').onclick = () => { shut(); next(); }; }
function pick(k) {
  const p = C.places[k], P = p.pick, w = p.who; S.stage = 'pick'; sheet(P.title, `<div class="${P.cls}">${P.items.map((i, n) => `<button class="${P.cls === 'reg' ? i.cls : 'plate'}" type="button" data-i="${n}">${i.h}</button>`).join('')}</div>`);
  if (P.cls !== 'reg') { $('box').insertAdjacentHTML('beforeend', '<div class="row" style="margin:0"><button class="alt" id="look" type="button">לבדוק בקופסה</button></div>'); $('look').onclick = () => { S.ret = { text: 'לחזור', go: () => { table(img(k)); pick(k); } }; box(); }; }
  $('box').querySelectorAll('[data-i]').forEach(b => { b.onclick = async () => { const i = P.items[b.dataset.i]; S.tries.push({ pick: k, i: +b.dataset.i, ok: i.ok }); if (i.soft) return ($('say').textContent = i.soft); shut(); if (!i.ok) { sad(); if (await half([[w, i.no]], `${left0(.5)}. לנסות שוב`)) pick(k); return; }
    warm(); S.know[p.gives] = true; if (await half(p.win.map(t => [w, t]))) hunt(); }; });
}
const left0 = n => { S.days -= n; const t = left(); S.days += n; return t; };
async function trust(k, paper) {
  const p = C.places[k], w = p.who; S.tries.push({ show: paper, at: k, ok: paper === p.show.right }); shut(); S.lock = false; table(img(k)); if (paper !== p.show.right) { sad(); if (await half([[w, p.show.wrong[paper]]], `${left0(.5)}. להראות משהו אחר`)) { S.lock = true; box(k); } return; }
  warm(); S.know[p.gives] = true; if (await half(p.win.map(t => [w, t]))) hunt();
}
async function knock() {
  const p = S.spot, HOUSE = C.house, km = Math.hypot((p.lat - HOUSE.lat) * 111.3, (p.lon - HOUSE.lon) * 111.3 * Math.cos(p.lat * Math.PI / 180)), ok = km <= HOUSE.km || (!!sign() && cell(p) === cell(HOUSE)); S.tries.push({ house: [p.lat.toFixed(3), p.lon.toFixed(3)], km: +km.toFixed(1), miss: !ok, near: !ok && !!sign() }); $('hud').hidden = true; S.stage = 'knock'; if (ok) { S.home = true; return door(); }
  // a wrong door costs an hour. Six hours are half a day. Each one says which way to go
  sad(); const hrs = S.tries.filter(t => t.miss).length, half = hrs % 6 === 0; if (half) spend(.5);
  const dir = WAY[(Math.round(Math.atan2((HOUSE.lon - p.lon) * cos(), HOUSE.lat - p.lat) / (Math.PI / 4)) + 8) % 8], far = Math.max(2, Math.round(km));
  await lines([`דפקתם בכמה דלתות${sign() && cell(p) ? ` במשבצת ${bdi(cell(p))}` : ''}. עברה שעה. ${C.miss(p, sign())}`, ...(sign() ? [['השכנים', `מכאן הבית נמצא לכיוון ${dir}, במרחק ${far} קילומטרים בערך.`]] : []), ...(area() ? ['סימנתי לכם עיגול על המפה. הבית בתוך העיגול.'] : []), ...(half ? [`כבר חיפשתם ${hrs} שעות. עבר עוד חצי יום. ${left()}.`] : [])], true, S.days > 0 ? 'להמשיך לחפש' : 'הביתה'); if (S.days <= 0) return lose(); hunt();
}
async function give(k) {
  const D = C.door; if (k !== D.item) { sad(); S.tries.push({ show: k, at: 'door', ok: false }); const red = t => { say(t); $('say').style.color = 'var(--flame)'; }; if (grace()) { S.grace = true; return red(`${D.show[k]} ${D.grace[2]}`); } spend(); if (S.days <= 0) { shut(); table(D.img); await lines([[D.who, D.show[k]], 'הדלת נסגרה. הערב סדר, ואין עוד ימים.'], true, 'הביתה'); return lose(); }
    return red(`${D.show[k]} (עבר עוד יום. ${left()})`); }
  paper(); S.stage = 'read'; await new Promise(r => sheet(D.read[0], D.read[1], 'המשך', r)); table(D.img); warm(); await lines(D.end, true, 'לטוס הביתה יחד'); home();
}
// a relative is at the table. Four of these make the whole page
const fresh = () => ({ here: null, days: 7, clues: [], hint: {}, door: false, home: false, show: null, been: [], know: {}, seen: [], tries: [], grace: false, at: null, lock: false, ret: null, spot: null });
async function home() {
  const n = S.ch, T = S.tries, [im, beat, riv] = C.home; S.done[n] = { left: S.days, been: [...S.been], hints: T.filter(t => t.hint).length, slips: T.filter(t => t.early || t.ok === false || t.miss).length + T.filter(t => t.proof && !C.ok(t.proof)).length, first: T.find(t => t.k)?.clues.map(c => CLUE[c]) || [], proof: (T.findLast(t => t.proof)?.proof || []).map(c => CLUE[c]) };
  S.stage = 'home'; hush(); table(im); await wait(1300); E.hide = true; warm(); if (n < 3) { Object.assign(S, fresh(), { ch: n + 1 }); keep(); } else { S.fin = true; keep(); }
  talk(`<div id="strips" class="n${n + 2}">${strips(n + 2)}</div><p class="beat">${beat} ${['עוד שלושה כיסאות.', 'עוד שני כיסאות.', 'עוד כיסא אחד.', ''][n]}</p><p style="margin-top:6px"><b style="color:var(--flame)">סבתא רבקה:</b> ${riv}</p><div class="row"><button class="go" id="go" type="button">${['לחפש את חנה', 'לחפש את המשפחה של לייב', 'לחפש את מרים', 'לקרוא את כל הדף'][n]}</button>${about(C.id)}</div>${feel()}`, true); tell(); go().onclick = () => n < 3 ? next(n + 1) : finale();
}
async function next(n) { start(n); table('night'); reset(); S.stage = 'intro'; await lines(C.intro, true, 'לפתוח את הקופסה'); hush(); cur = C.first; flip = false; keep(); box(); }
// --- getting to know a community: one thing on the table, the line of numbers, and what happened on the way. Nobody has to open it ---
const about = k => `<button class="alt lore" type="button" data-lore="${k}">להכיר את הקהילה</button>`;
document.addEventListener('click', e => { const b = e.target.closest?.('[data-lore]'); if (b) lore(b.dataset.lore); });
function lore(k, i = 0) {
  const L = LORE[k], c = CITIES[k], d = $('dlg'), g = curve(L), move = ['', 'באים', 'עוזבים'];
  d.className = 'lore'; d.innerHTML = `<div class="lo"><div class="lop"><img src="${L.img}.webp" alt="${L.alt}"><h2>יהודי ${c.name}</h2><p><b>${L.thing}.</b> ${L.why}</p></div><div class="lot"><p class="lab0">כמה יהודים חיו כאן, בערך</p><div class="cur" dir="ltr">${g.svg}</div><div class="yrs" dir="ltr">${L.e.map((e, j) => `<button type="button" data-y="${j}"><b>${e[0]}</b><span dir="rtl">${e[1]}</span></button>`).join('')}</div><div id="ev" aria-live="polite"></div><p class="thk"><b>לחשוב:</b> ${L.ask}</p></div></div><button class="go" type="button">לסגור</button>`;
  const at = j => { const e = L.e[j], [x, y] = g.dots[j]; d.querySelectorAll('.yrs button').forEach((b, q) => { b.classList.toggle('on', q === j); b.setAttribute('aria-pressed', q === j); }); $('lx').setAttribute('x1', x); $('lx').setAttribute('x2', x); $('lc').setAttribute('cx', x); $('lc').setAttribute('cy', y); $('ly').setAttribute('x', Math.max(24, x)); $('ly').textContent = e[0];
    const mine = S.ev?.[k] === j; $('ev').innerHTML = `<h3>${e[0]}, ${e[1]} ${e[2] ? `<i class="${e[2] > 0 ? 'in' : 'out'}">${e[2] > 0 ? move[1] : move[2]}</i>` : ''}</h3><p>${e[3]}</p><button class="alt" id="kp" type="button" ${mine ? 'disabled' : ''}>${mine ? 'נשמר. זה יחכה לכם בשאלה האחרונה' : 'לשמור כראיה לשאלה האחרונה'}</button>`;
    $('kp').onclick = () => { S.ev = { ...S.ev, [k]: j }; keep(); pencil(); at(j); evs(); }; };
  d.querySelectorAll('[data-y]').forEach(b => { b.onclick = () => { tone(520, .02, .07); at(+b.dataset.y); }; }); at(S.ev?.[k] ?? i); if (!d.open) d.showModal(); d.scrollTop = 0; d.querySelector('.go').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => { d.onclick = null; d.className = ''; };
}
// what was kept from the communities, ready beside the last question
const kept = () => CH.filter(c => S.ev?.[c.id] != null).map(c => { const e = LORE[c.id].e[S.ev[c.id]]; return `${CITIES[c.id].name}, ${e[0]}: ${e[1]}`; });
function evs() { const b = $('evs'); if (b) b.innerHTML = kept().length ? `<b>הראיות ששמרתם:</b> ${kept().map(t => `<span>${t}</span>`).join('')}` : 'עוד לא שמרתם ראיות. אפשר למצוא אותן בכפתורים "להכיר את הקהילה" כאן למעלה.'; }
// --- the end: the whole page, the four communities, the player's own path, and one open question ---
async function finale() {
  S.stage = 'end'; hush(); const D = S.done, name = i => ['יוסף', 'חנה', 'לייב', 'מרים'][i], row = (c, i) => { const m = Math.max(c.then, c.now), w = n => Math.max(4, n / m * 100); return `<div class="com"><b>${c.name}</b><span>${name(i)}</span><div class="bar"><span>1970</span><div class="dk"><i style="width:${w(c.then)}%"></i><em>${nf(c.then)}</em></div></div><div class="bar n"><span>היום</span><div class="dk"><i style="width:${w(c.now)}%"></i><em>${nf(c.now)}</em></div></div>${about(CH[i].id)}</div>`; };
  const log = D.map((d, i) => d && { t: `${name(i)}, ${CITIES[CH[i].id].city}`, p: [`${d.been.length === 1 ? 'הגעתם בטיסה הראשונה' : `${d.been.length} טיסות: ${d.been.map(k => CITIES[k].name).join(', ')}`}. ${d.slips ? `טעויות בדרך: ${d.slips}.` : 'בלי טעויות.'} ${d.hints ? (d.hints === 1 ? 'נעזרתם ברמז אחד.' : `נעזרתם ב-${d.hints} רמזים.`) : 'בלי רמזים.'}`, d.proof.length ? `ההוכחה שלכם: ${d.proof.map(x => `"${x}"`).join(' ועוד ')}` : ''] }).filter(Boolean);
  table('seder4', 'box'); await wait(300); E.hide = true; $('box').hidden = false; $('box').innerHTML = `<div id="fin"><h2>כל הדף</h2><div id="torn" class="n5">${strips(5)}</div><p class="beat">מי שרעב, שיבוא ויאכל. מי שצריך, שיבוא לעשות פסח. השנה כאן, בשנה הבאה בארץ ישראל. השנה עבדים, בשנה הבאה בני חורין.</p><p>רבקה קוראת לבד את השורה הראשונה. אחר כך כל אחד קורא את שלו.</p>
  <h3>ארבע קהילות, לפני חמישים שנה והיום</h3><div class="coms">${CH.map((c, i) => row(CITIES[c.id], i)).join('')}</div>
  <h3>הדרך שלכם</h3><div class="log">${log.map(l => `<div><b>${l.t}</b>${l.p.filter(Boolean).map(x => `<p>${x}</p>`).join('')}</div>`).join('')}</div>
  <h3>שאלה אחת בלי תשובה אחת</h3><label for="why">שתי קהילות קטנו ושתיים גדלו. מה קרה שם, לדעתכם? הביאו הוכחה אחת מנייר שקראתם, מאדם שפגשתם או מהסיפור של הקהילה.</label><p id="evs"></p><textarea id="why" rows="4" maxlength="1200">${(S.why || '').replace(/</g, '&lt;')}</textarea>
  <div class="row"><button class="go" id="copy" type="button">להעתיק למורה</button><button class="alt" id="re0" type="button">לשחק מההתחלה</button></div><p id="copied" aria-live="polite"></p></div>`; $('fin').scrollTop = 0;
  evs(); $('why').oninput = e => { S.why = e.target.value; keep(); };
  $('copy').onclick = async () => { const t = ['שבעה ימים לסדר', ...log.flatMap(l => [l.t, ...l.p.filter(Boolean)]), 'שתי קהילות קטנו ושתיים גדלו. מה קרה שם?', $('why').value.trim() || '(עוד לא כתבתי)', ...(kept().length ? ['הראיות ששמרתי:', ...kept()] : [])].join('\n'); let ok = true; try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; $('fin').append(a); a.select(); try { ok = document.execCommand('copy'); } catch { ok = false; } a.remove(); } $('copied').textContent = ok ? 'הועתק. אפשר להדביק בהודעה למורה.' : 'ההעתקה נחסמה. סמנו את הטקסט והעתיקו ידנית.'; };
  $('re0').onclick = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
}
const C_prev = () => CH[S.ch - 1].home[0];
async function lose() {
  const at = step(), city = S.at === C.id, cn = CITIES[C.id].city; S.stage = 'lost'; S.ret = null; S.lock = false; S.show = null; S.tries.push({ lost: at }); shut(); table(S.ch ? C_prev() : 'seder0'); await wait(1300); E.hide = true; sad(); await lines(['ליל הסדר. סבתא מזגה כוס, והכיסא של ' + C.sib + ' ריק.'], true, 'מה חסר לנו?');
  talk(`<p class="beat">${C.lack[at]}</p><p style="margin-top:6px">${city ? 'מה שגיליתם נשאר אצלכם. אפשר להמשיך מהעיר, עם שלושה ימים.' : 'הסימונים שלכם בניירות נשארו. אפשר לנסות שוב, ולבקש רמז בכפתור "רמז" למעלה.'}</p><div class="row"><button class="go" id="go" type="button">${city ? `להמשיך מ${cn}` : 'לנסות שוב'}</button>${city ? '<button class="alt" id="fresh" type="button">מההתחלה</button>' : ''}</div>`);
  go().onclick = () => { if (city) { S.days = 3; S.grace = false; S.at = C.id; S.lock = false; hush(); S.home ? door() : town(); } else again(S.clues); }; if (city) $('fresh').onclick = () => again();
}
// straight to the city, without the flight
async function town() { table(null); E.free = false; E.landed = false; const c = CITIES[C.id]; try { await E.city(C.id, c); for (const [q, p] of Object.entries(E.cities)) (await p).forEach(m => { m.visible = q === C.id; }); } catch { return globe(); } if (E.line) { E.scene.remove(E.line); E.line = null; } Object.assign(E.view, { lat: c.lat, lon: c.lon, d: .02, tilt: 0, head: 0, off: 1 }); Object.keys(C.places).forEach(p => pic(img(p))); pic(C.door.img); await E.scan({ ...c, look: sign() && C.look }); hunt(); }

// --- how to win: the goal, the steps, the price of each thing, and hints up to the full answer. Always one tap away ---
function step() { if (['end', 'home'].includes(S.stage)) return null; if (S.show === 'door') return 'env'; if (S.stage === 'read') return 'env'; if (S.stage === 'prove' || S.door) return 'prove'; if (S.at !== C.id) return 'land'; return C.order.find(f => !S.know[f]) || 'house'; }
function guide(first) {
  const G = C.steps, now = step(), i = G.findIndex(s => s[0] === now), far = S.at === C.id, L = far ? G : [G[0], [null, ...C.short], G.find(s => s[0] === 'house'), [null, 'משכנעים את מי שפותח את הדלת', 'עם המשפטים שסימנתם והניירות שבקופסה.']], d = $('dlg'); d.className = '';
  d.innerHTML = `<div class="guide"><h2>איך מנצחים?</h2><p class="aim">${C.aim} ${now && !first ? `<b>${left()}.</b>` : ''}</p><p>${S.stage === 'end' ? 'ניצחתם. כל המשפחה ליד השולחן.' : `ארבעה קרובים, ארבע ערים. ${['מתחילים ביוסף.', 'זה הקרוב השני.', 'זה הקרוב השלישי.', 'זה הקרוב האחרון.'][S.ch]} כשכולם ליד השולחן, ניצחתם.`}</p><ol>${L.map((s, j) => { const c = !now || (far && j < i) ? 'done' : (far ? j === i : j === 0) ? 'now' : ''; return `<li class="${c}"><b>${s[1]}</b>${c === 'done' ? '' : `<span>${s[2]}</span>`}</li>`; }).join('')}</ol>${now ? (first ? '<p class="tip"><b>נתקעתם?</b> הכפתור "רמז" למעלה עוזר בדיוק בשלב שבו אתם נמצאים. הוא לא עולה ימים. קודם נסו לבד.</p>' : '<button class="ask" id="tohint" type="button">רמז לשלב הזה</button>') : ''}<h3>מה זה עולה?</h3><dl>${COST.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>נגמרו הימים? תראו מה היה חסר, ותוכלו לנסות שוב.</p>${far && C.extra && !S.know[C.extra[0]] ? `<p>${C.extra[1]}</p>` : ''}</div><button class="go" type="button">${first ? 'הבנתי, לפתוח את הקופסה' : 'לחזור למשחק'}</button>`;
  if (!d.open) d.showModal(); d.scrollTop = 0; const shutd = () => d.close(); d.querySelector('.go').onclick = shutd; if ($('tohint')) $('tohint').onclick = () => { d.close(); hint(); };
  return new Promise(r => { d.onclose = r; });
}
$('how').onclick = () => guide();
// --- a hint: help with the step you are in now. The player chooses how much, the smallest first ---
const LEVEL = [['רמז קטן', 'דחיפה קטנה בכיוון'], ['רמז גדול', 'מה בדיוק לבדוק'], ['התשובה', 'הפתרון של השלב הזה']];
const atPlace = now => !!S.here && C.places[S.here].gives === now;
const got = () => C.ok(S.clues) ? 2 : S.clues.some(c => C.good.includes(c)) ? 1 : 0;
function hint() {
  const now = step(), d = $('dlg'); if (!now) return guide(); calm(); const s = C.steps.find(x => x[0] === now), skip = atPlace(now) ? 1 : 0, n = Math.max(S.hint[now] || 0, skip), H = C.hints[now];
  const have = n > 0 && { land: ['עוד לא סימנתם אף אחת משתי הראיות החשובות.', 'ראיה חשובה אחת כבר אצלכם. חסרה עוד אחת.', 'שתי הראיות החשובות כבר אצלכם. עכשיו משווים אותן למה שכתוב על הארצות.'], prove: ['שתי הראיות החשובות עוד לא מסומנות.', 'ראיה חשובה אחת כבר מסומנת. חסרה עוד אחת.', 'שתי הראיות הנכונות כבר מסומנות. צריך לבחור דווקא אותן.'] }[now];
  d.className = 'help'; d.innerHTML = `<div class="hintp"><p class="lab0">מה עושים עכשיו</p><h2>${s[1]}</h2><p>${s[2]}</p>${have ? `<p class="have">${have[got()]}</p>` : ''}<ol aria-live="polite">${LEVEL.map(([a, b], i) => i < skip ? '' : i < n ? `<li class="open"><b>${a}</b><p>${H[i]}${now === 'house' && i === 2 ? ` משבצת ${bdi(cell(C.house))}.` : ''}</p></li>` : i === n ? `<li><button id="more" type="button"><b>${a}</b><span>${b}</span></button></li>` : `<li class="later"><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="free">${n === 3 ? 'זו כל העזרה לשלב הזה. עכשיו תורכם.' : 'רמזים לא עולים ימים.'}</p></div><button class="go" type="button">לחזור למשחק</button>`;
  if (!d.open) d.showModal(); d.querySelector('.go').onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => { d.onclick = null; d.className = ''; show(now); };
  if ($('more')) $('more').onclick = () => { S.hint[now] = n + 1; S.tries.push({ hint: now, level: n + 1 }); pencil(); if (now === 'house' && n === 2 && S.stage === 'hunt') { const P = C.house; S.spot = { lat: P.lat, lon: P.lon }; E.anim = null; E.view.lat = P.lat - (innerWidth < innerHeight ? .03 : .005); E.view.lon = P.lon; $('here').hidden = false; S.nt(); } else if (now === 'house' && S.stage === 'hunt' && !S.spot) aim(); keep(); hint(); d.querySelector('li.open:last-of-type')?.scrollIntoView({ block: 'nearest' }); d.scrollTop = d.scrollHeight; };
}
$('hint').onclick = () => hint();
// after a hint, the thing it speaks about glows until it is used
function show(now) { const n = S.hint[now] || 0; if (S.stage === 'hunt' && n) { const k = Object.keys(C.places).find(k => C.places[k].gives === now); document.querySelectorAll(`[data-p="${k}"]`).forEach(b => b.classList.add('glow')); if (small() && k) $('note')?.classList.remove('min'); } if (S.stage === 'box' && now === 'land' && n > 1) document.querySelectorAll('#tabs button').forEach(b => { const P = C.papers[b.dataset.k]; if (C.good.some(c => ((P.front || '') + (P.back || '')).includes(`"${c}"`))) b.classList.add('glow'); }); }
// someone who is stuck does not always look for help: after two mistakes, or two quiet minutes in one step, the button offers it once
let stuck = { step: null, n: 0, t: 0, done: false }; const calm = () => { $('hint').classList.remove('offer'); stuck.done = true; };
const slip = () => { stuck.n++; };
setInterval(() => { const now = ['intro', 'fly', 'home', 'end', 'lost', 'read', 'title'].includes(S.stage) ? null : step(), b = $('hint'); b.hidden = $('how').hidden || !now; if (now !== stuck.step || document.hidden) { if (now && now !== stuck.step) { stuck = { step: now, n: 0, t: Date.now(), done: false }; b.classList.remove('offer'); } return; } if (!now || stuck.done || $('dlg').open) return; if (stuck.n > 1 || Date.now() - stuck.t > 120000) { stuck.done = true; b.classList.add('offer'); setTimeout(() => b.classList.remove('offer'), 14000); } }, 300);

// --- keep the place, so that leaving the page never loses the game ---
const KEY = 'seven-days-2';
function keep() { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(['ch', 'done', 'fin', 'why', 'days', 'clues', 'been', 'know', 'seen', 'grace', 'at', 'tries', 'hint', 'ev'].map(k => [k, S[k]])))); } catch {} }
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {} if (saved && !(saved.days > 0 && (saved.ch || saved.fin || saved.clues.length || saved.been.length))) saved = null; if (saved && !CH[saved.ch]) saved = null;
if (saved) { $('go').insertAdjacentHTML('beforebegin', '<button class="go" id="cont" type="button">להמשיך מאיפה שעצרתם</button>'); $('go').className = 'alt'; $('go').textContent = 'משחק חדש'; $('cont').onclick = async () => { try { ac = new AudioContext(); ac.resume(); } catch {} $('cont').disabled = true; started(); $('how').hidden = false; await load; if (S.fail) return; Object.assign(S, saved); start(S.ch); cur = C.first; hush(); if (S.fin) finale(); else if (S.at === C.id) town(); else if (S.been.length) globe(); else if (S.clues.length || !S.ch) box(); else next(S.ch); }; }

// on a phone the notes fold away as soon as you touch the map; a tap on the title opens them again
const small = () => innerWidth <= 760;
$('earth').addEventListener('pointerdown', () => { if (small()) $('note')?.classList.add('min'); });
$('hud').addEventListener('click', e => { if (small() && e.target.closest('#note h2')) $('note').classList.toggle('min'); });

// a new try: same story, seven new days
function reset() { Object.assign(E, { landed: false, over: false, free: true, anim: null }); Object.assign(E.view, { lat: 27, lon: 16, d: E.base, tilt: 0, head: 0, off: 0 }); if (E.line) { E.scene.remove(E.line); E.line = null; } }
function again(clues = []) { const t = S.tries; Object.assign(S, fresh(), { clues, tries: t }); reset(); keep(); cur = C.first; flip = false; hush(); box(); }
// ?part=2 opens a later chapter directly, for a teacher or a demonstration
const part = +new URLSearchParams(location.search).get('part');

// --- start ---
const load = E.load().then(() => { E.hide = true; S.ready = true; }).catch(e => { console.error(e); S.fail = true; });
// for the maker's page: how players got on. No name and no answers, only time, city, step, hints, mistakes and one optional click. Only on the public page
const TELL = 'https://script.google.com/macros/s/AKfycbzLNxWm_U15TSk6qQf7HZLkJcduKQ_V0a-DDVAO8UrCy63FZxF4aBqWcsXFWJD03Jx7/exec', told = () => !!TELL && location.hostname === 'lipskyj.github.io';
let me = null, busy = Date.now();
// the same few facts, also for the maker's shared page of all games. No name and no answers here either
const ALL = 'https://script.google.com/macros/s/AKfycbxNyTtEvXNVNfS1FF7OuPQkD-MQgOw7oIq7OJCxPBmU8Z70o1qEeGvKNprXVzXYqt0Z6w/exec'; let seen = null;
const STEP = { start: 'ההתחלה', land: 'מחפשים את העיר', house: 'מחפשים את הבית', ask: 'שואלים אנשים', prove: 'מוכיחים את הקשר', env: 'ליד הדלת', done: 'הקרוב נמצא' };
function tally(m) { if (!seen) return; seen.step(m.step === 'end' ? 'הסיום' : m.step === 'start' ? STEP.start : `${m.city + 1} · ${CITIES[CH[m.city].id].city} · ${STEP[m.step]}`); seen.count('קרובים שנמצאו', m.done); seen.count('רמזים', m.hints); seen.count('טעויות', m.wrong); seen.count('סיימו את המשחק', m.step === 'end' ? 1 : 0); if (FEEL[m.feel]) seen.item('איך המשחק: ' + FEEL[m.feel]); }
function tell(feel) { if (!me) return; try { if (feel) me.feel = feel; localStorage.setItem('seven-days-me', JSON.stringify(me)); const T = S.tries, D = S.done.filter(Boolean), w = step(), sum = k => D.reduce((n, d) => n + (d[k] || 0), 0), live = !['home', 'end'].includes(S.stage);
  const m = { id: me.id, sec: Math.round(me.sec), city: S.ch, step: S.stage === 'end' || S.fin ? 'end' : S.stage === 'home' ? 'done' : S.stage === 'intro' || S.stage === 'title' ? 'start' : ['land', 'house', 'prove', 'env'].includes(w) ? w : 'ask', done: D.length, hints: sum('hints') + (live ? T.filter(t => t.hint).length : 0), wrong: sum('slips') + (live ? T.filter(t => t.early || t.ok === false || t.miss).length : 0), feel: me.feel || '' }; tally(m); navigator.sendBeacon(TELL, JSON.stringify(m)); } catch {} }
function started() { if (!told() || me) return; try { me = JSON.parse(localStorage.getItem('seven-days-me')); } catch {} me ||= { id: Array.from(crypto.getRandomValues(new Uint8Array(12)), n => (n % 36).toString(36)).join(''), sec: 0 }; busy = Date.now(); tell();
  for (const k of ['pointerdown', 'keydown', 'pointermove', 'wheel']) addEventListener(k, () => { busy = Date.now(); }, { passive: true, capture: true });
  setInterval(() => { if (!document.hidden && Date.now() - busy < 120000) me.sec += 5; }, 5000); setInterval(() => { if (!document.hidden && Date.now() - busy < 120000) tell(); }, 120000); document.addEventListener('visibilitychange', () => { if (document.hidden) tell(); }); try { seen = Track({ url: ALL, page: 'seven-days', title: 'שבעה ימים לסדר' }); tell(); } catch {} }
const FEEL = { fun: 'כיף', interesting: 'מעניין', easy: 'קל מדי', hard: 'קשה מדי', lost: 'לא הבנתי מה לעשות' };
const feel = () => me && !me.feel ? `<div class="feel"><p>איך המשחק עד עכשיו? לא חייבים לענות.</p>${Object.entries(FEEL).map(([k, t]) => `<button class="ask" type="button" data-feel="${k}">${t}</button>`).join('')}</div>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-feel]'); if (b) { tell(b.dataset.feel); b.closest('.feel').innerHTML = '<p>תודה!</p>'; } });
$('go').onclick = async () => {
  started();
  try { ac = new AudioContext(); ac.resume(); } catch {} S.stage = 'intro'; paper(); if (part > 1 && part < 5) { await load; if (S.fail) return; $('how').hidden = false; S.ch = part - 1; return next(S.ch); }
  await lines([['סבתא רבקה, בת מאה', 'ברציף ההוא היינו חמישה. אחר כך כל אחד הגיע לארץ אחרת.'], ['סבתא רבקה, בת מאה', 'אבא קרע דף מההגדה לחמישה חלקים, ונתן לכל ילד משפט. אני רוצה לקרוא פעם אחת את כל הדף.'], 'ליל הסדר בעוד שבעה ימים, וארבעה כיסאות ריקים. כל טיסה לוקחת יום.', 'שמות המשפחה השתנו, והכתובות נמחקו. יש רק קופסה. מתחילים ביוסף, האח הגדול.'], false, 'לפתוח את הקופסה');
  await load; if (S.fail) { talk('<p class="beat">כדור הארץ לא נטען. רעננו את הדף.</p>'); return; } $('how').hidden = false; await guide(true); hush(); box();
};
