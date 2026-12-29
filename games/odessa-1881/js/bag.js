// What Yitzhak carries: things, a little money, and promises. All three run out, and all three are wanted by more than one person.
// A thing lies somewhere, is picked up, can be looked at, shown or given to somebody, or left behind. A promise has a hour. The screen shows all of it while he walks.
import { G, save } from './state.js'; import { $, W, snd, el, go, P, H, NAME, WHO, touch, face, card, open, shut, say, think, ask, tape, hud, teach } from './ui.js';
import * as things from './things.js'; import { DOOR } from './street.js'; import { CARD } from './evidence.js';
const S = () => G.S, DO = { kind: 'do' }, MAX = 6;
export const THING = {
  siddur: { n: 'הסידור של סבא', x: 'הדפים ליד ״שמע ישראל״ כבר רכים. סבא החזיק אותם כל לילה.', from: 'מהבית' },
  pushkin: { n: 'הספר של פושקין', x: 'בפנים כתוב ברוסית: ״ליצחק, לתלמיד הטוב ביותר״. המורה כתב את זה, ולא הסתכל לו בעיניים.', from: 'מהבית' },
  stick: { n: 'הפמוט של אמא', x: 'השני עומד על השולחן בבלטה. ביום שישי אמא מדליקה רק אחד.', from: 'מהבית' },
  bread: { n: 'הלחם של אמא', x: 'עוד קצת חם. יש פה מספיק לאחד, או לשניים שאוכלים לאט.', from: 'מאמא' },
  shoe: { n: 'נעל של ילד', x: 'נעל קטנה, סוליה חדשה. מישהו תפר אותה טוב. מישהו קטן הולך עכשיו עם רגל אחת יחפה.', from: 'מהמדרכה, ליד הבית של אולגה' },
  leaf: { n: 'דף של הסטודנטים', x: '״אל העם הרוסי! האדמה שייכת למי שעובד אותה.״ על מי שאינו רוסי לא כתוב כלום.', from: 'משולחן באולם הקריאה' },
  paper: { n: 'העיתון מ־27 באפריל', x: '״אי־סדרים בקייב. הסדר הושב על כנו.״ חיפשתי בכל העמודים. אין שום צו של הצאר על רכוש של יהודים.', from: 'מסיומקה' },
  key: { n: 'המפתח של האולם', x: 'מפתח אחד לדלת כבדה. מי שמחזיק בו מחליט מי נכנס.', from: 'מניקולאי' },
  club: { n: 'מקל', x: 'כבד יותר ממה שחשבתי. כל מי שרואה אותי איתו מסתכל קודם עליו ורק אחר כך עליי.', from: 'מהפינה בבית המרזח' },
  icon: { n: 'האיקונה של אולגה', x: 'מי שרואה איקונה בחלון חושב שבבית גרים נוצרים, ועובר הלאה.', from: 'מאולגה' },
  ledger: { n: 'פנקס החובות של לוין', x: 'יותר משישים שמות שקנו נעליים בהקפה. ״סטפן, מגפיים, 4 רובל.״ ״אולגה, סוליות, 60 קופיות.״ ״השוטר, מגפיים.״', from: 'מהמדרכה, בין הזכוכיות' } };
const KEEP = ['siddur', 'pushkin', 'stick'];
export const has = k => S().bag.includes(k), keepsake = () => KEEP.includes(S().take) && has(S().take);
export const pic = (k, c = 'thing') => el('i', { class: c, style: `background-image:url(img/things/${k}.webp)`, 'aria-hidden': 'true' });
export const money = n => n % 100 ? (n > 100 ? `${Math.floor(n / 100)}.${String(n % 100).padStart(2, '0')} רובל` : `${n} קופיות`) : n === 100 ? 'רובל אחד' : n ? `${n / 100} רובל` : 'אין כסף';
export function note(t) { if (!S().kept.some(q => q.say === t)) S().kept.push({ id: 'yitzhak', say: t, day: S().day }); save(); } // something he went through himself. It can answer one of the family's questions
// ---- where things lie now
const table = { siddur: [[-1.06, .762, -1.285], .25], stick: [[-.80, .762, -1.27]], pushkin: [[-.40, .762, -1.27], -.2] };
export function lying() { const s = S(), p = s.at === 'home' ? 'home' : s.place, d = s.day, f = s.f, l = [], put = (id, at, ry = 0, o = {}) => l.push({ id, at, ry, ...o }), gone = k => s.bag.includes(k) || s.fate[k];
  if (p === 'home') { for (const k in table) if (s.take !== k) put(k, table[k][0], table[k][1] || 0, { still: !!s.take || !s.home.mama }); if (!gone('bread')) put('bread', [-.30, .78, -1.44], .3, { still: 1 }); return l; }
  if (p === 'street' && d === 0 && !gone('shoe')) put('shoe', [DOOR.room - 2.1, .012, -2.75], .7); if (p === 'street' && d === 3 && !gone('ledger')) put('ledger', [DOOR.room - 3.2, .015, -2.5], .35);
  if (p === 'hall' && d < 2 && !gone('leaf')) put('leaf', [-3.02, .787, -1.33], 1.3); if (p === 'tavern' && d === 2 && f.club && !gone('club')) put('club', [1.84, .46, -3.26], .5, { rz: 1.42 });
  if (p === 'room' && (f.icon === 'me' || f.icon === 'her')) put('icon', [-.42, .87, -2.98], .12, { still: 1, rx: -.1 });
  for (const k in s.out) if (s.out[k].place === p) put(k, s.out[k].at, s.out[k].ry); return l; }
export const show = () => things.lay(W, lying());
export const spots = () => Object.fromEntries(lying().filter(q => !q.still).map(q => ['it:' + q.id, [q.at[0], q.at[2], q.at[1] + .1]]));
// ---- taking, giving, losing
export function gain(k, quiet) { const s = S(); if (has(k)) return; s.bag.push(k); delete s.fate[k]; delete s.out[k]; save(); if (!quiet) snd.paper(); draw(k); things.hold(W, has('club') ? 'club' : null); if (k === 'ledger' && !s.cards.includes('ledger')) s.cards.push('ledger'); }
export function lose(k, fate) { const s = S(); s.bag = s.bag.filter(q => q !== k); s.fate[k] = fate; save(); draw(); things.hold(W, has('club') ? 'club' : null); }
export function take(k) { const s = S(); if (s.bag.length > MAX) return tape('התיק מלא. צריך להשאיר משהו: בחרו דבר בתיק.'); const from = things.lifted(W, k); if (from) { const a = W.screen(from); fly(k, a.x, a.y); } W.me.root.rotation.y = Math.atan2((from?.x ?? 0) - W.me.root.position.x, (from?.z ?? 1) - W.me.root.position.z); snd.good(); gain(k, 1); if (s.at !== 'home' && !s.f.bagTold) { s.f.bagTold = 1; teach(touch ? [] : ['1', '…', '6'], 'להסתכל על מה שבתיק, או להראות למישהו שעומד לידכם', 9); } else if (s.at !== 'home') tape(`בתיק: ${THING[k].n}`); return true; }
function fly(k, x, y) { const e = pic(k, 'flying'), b = $('bag').getBoundingClientRect(), i = S().bag.length; e.style.left = x + 'px'; e.style.top = y + 'px'; document.body.append(e); requestAnimationFrame(() => requestAnimationFrame(() => { e.style.left = b.right - 40 - i * 62 + 'px'; e.style.top = b.top + 34 + 'px'; e.style.scale = '.6'; e.style.opacity = '.3'; })); setTimeout(() => e.remove(), 800); }
function leave(k) { const q = W.me.root.position, a = W.me.root.rotation.y, [x, z] = W.free(q.x + Math.sin(a) * .55, q.z + Math.cos(a) * .55, .15), s = S(); const chest = s.place === 'room' && KEEP.includes(k); s.out[k] = { place: s.place, at: chest ? [-2.24, .462, .14] : [x, .012, z], ry: chest ? .5 : a }; s.bag = s.bag.filter(q => q !== k); save(); snd.step(1); draw(); things.hold(W, has('club') ? 'club' : null); show(); }
// what was left outside does not wait for the next day
export function sweep() { const s = S(); for (const k in s.out) if (s.out[k].place !== 'room') { s.fate[k] = 'left'; delete s.out[k]; } if (has('bread')) lose('bread', 'eaten'); save(); }
export function pay(n) { S().cash -= n; save(); snd.tap(); draw(null, 1); }
// ---- promises
export function vow(id, to, t, due) { const s = S(); if (s.vows.some(v => v.id === id)) return; s.vows.push({ id, to, t, due, st: '' }); save(); draw(null, 0, id); }
export const owes = id => S().vows.some(v => v.id === id && !v.st);
export function close(id, ok) { const v = S().vows.find(v => v.id === id && !v.st); if (!v) return; v.st = ok ? 'kept' : 'broken'; save(); fade = { ...v }; draw(); setTimeout(() => { fade = null; draw(); }, 4200); }
export const broken = () => S().vows.filter(v => v.st === 'broken'), kept = () => S().vows.filter(v => v.st === 'kept');
export function late() { const s = S(); for (const v of s.vows) if (!v.st && v.due && (s.day > v.due[0] || s.day === v.due[0] && s.min > v.due[1])) { if (v.id === 'levKey') s.f.keyLate = 1; else if (v.id !== 'icon') continue; close(v.id, false); tape(`${NAME[v.to]} ${v.to === 'landlady' ? 'חיכתה' : 'חיכה'}, ויצחק לא בא.`); } }
let fade = null;
// ---- showing something to somebody, or giving it. x is the same view of the story that a conversation has
const USE = {
  bread: { boy: x => ({ q: 'אכלת משהו היום? קח חצי.', a: [['boy', 'לחם של בית? …ואתה לא תישאר רעב?', { mood: 'surprised', look: 'you' }], ['boy', 'אז תקבל ממני משהו. המפתח של האולם נמצא אצל ניקולאי, בכיס. והוא רך יותר ממה שהוא נראה.', { mood: 'warm', near: 1 }]], then: () => { x.trust('boy'); lose('bread', 'boy'); } }),
    stepan: x => ({ q: 'יש לי לחם מהבית. תאכל איתי?', a: [['stepan', 'שבוע לא אכלתי לחם שמישהו אפה בשבילי. …תודה, בחור.', { mood: 'warm', look: 'you', near: 1 }]], then: () => { x.trust('stepan'); lose('bread', 'stepan'); } }) },
  shoe: { landlady: x => ({ q: 'מצאתי את זה על המדרכה. של מי זה?', a: [['landlady', 'של הקטן של לוין! הוא בכה כל אחר הצהריים. תן, אני אביא לו.', { mood: 'surprised', look: 'you' }], ['landlady', 'אתה הראשון בבית הזה שמרים משהו מהרצפה.', { mood: 'warm', near: 1 }]], then: () => { x.trust('landlady'); lose('shoe', 'landlady'); } }),
    boy: () => ({ q: 'ראית מי איבד את זה?', a: [['boy', 'נעל כזאת תופר רק לוין. החנות שלו מתחת לחדר של אולגה.', { mood: 'neutral' }]] }) },
  leaf: { stepan: x => ({ q: 'כתבו דף על האיכרים. לקרוא לך?', a: [['stepan', 'קרא. …״האדמה שייכת למי שעובד אותה.״ יפה. והבחור שכתב את זה, איפה הוא חרש?', { mood: 'polite', look: 'you', keep: 1 }]] }), lev: () => ({ q: 'זה הדף של הסטודנטים. מה דעתך?', a: [['lev', 'מילה אחת חסרה בו. ״גם״. גם יהודים, גם אוקראינים. אני שואל את עצמי אם שכחו או החליטו.', { mood: 'uneasy', keep: 1 }]] }),
    landlady: () => ({ q: 'את יודעת מה זה?', a: [['landlady', 'נייר של סטודנטים. תשרוף אותו, יצחק. בגלל דף כזה לוקחים אנשים.', { mood: 'uneasy', look: 'away' }]] }) },
  paper: { stepan: x => S().f.stepOut || S().day > 2 || S().day === 1 && !x.said('kiev') ? null : { q: 'הנה העיתון. תראה לי איפה כתוב שהצאר נתן את הרכוש.', a: [['stepan', 'אני לא יודע לקרוא. אתה יודע.', { mood: 'uneasy', look: 'down' }], ['stepan', '…חיפשת מול העיניים שלי, בכל העמודים. אין. אז העגלון שיקר, או שגם לו שיקרו.', { mood: 'surprised', look: 'you', near: 1, keep: 1 }]], then: () => { S().f.stepOut = 1; S().f.stepHurt = 0; x.trust('stepan'); } },
    landlady: () => S().day < 3 ? { q: 'בעיתון כתוב ״אי־סדרים״.', a: [['landlady', 'ככה כותבים כשלא רוצים שנשאל.', { mood: 'uneasy', look: 'down', keep: 1 }]] } : null },
  club: { landlady: () => ({ q: 'זה רק בשביל לשמור.', a: [['landlady', 'גם הם אומרים שזה רק בשביל משהו. לא בבית שלי.', { mood: 'tense', look: 'away', near: -1, keep: 1 }]] }), nikolai: () => ({ q: 'אפשר להשאיר את זה אצלך?', a: [['nikolai', 'מקל, באולם קריאה? אם שוטר ייכנס, יגידו שהכנו פה התקוממות.', { mood: 'tense', look: 'away', near: -1 }]] }), pyotr: () => ({ q: 'גם אתה תיקח אחד?', a: [['pyotr', 'אני כותב על מהפכה כבר שנתיים. עוד לא החזקתי מקל.', { mood: 'uneasy', look: 'down', keep: 1 }]] }) } };
for (const k of KEEP) USE[k] = { landlady: x => ({ q: { siddur: 'זה של סבא שלי.', pushkin: 'קיבלתי את זה מהמורה שלי.', stick: 'אמא שלי נתנה לי את זה.' }[k], a: [['landlady', { siddur: 'לבעלי היה ספר תפילות קטן כזה. הים לקח גם אותו.', pushkin: 'ספר! אצלי קוראים רק את החשבון של הפחם.', stick: 'רק אחד? …אה. השני אצלה.' }[k], { mood: 'warm', look: 'you' }]], then: () => x.trust('landlady') }), lev: () => ({ q: { siddur: 'לקחתי את זה מהבית.', pushkin: 'לקחתי את זה מהבית.', stick: 'לקחתי את זה מהבית.' }[k], a: [['lev', { siddur: 'גם לי היה. השארתי אותו בכוונה. …לפעמים אני קם באמצע הלילה ומחפש אותו.', pushkin: 'פושקין. גם אנחנו למדנו אותו בעל פה. אף אחד לא שאל אותו מה הוא חשב עלינו.', stick: 'אצלנו הדליקו שניים. כאן אני מדליק נר כשנגמר הנפט.' }[k], { mood: 'uneasy', look: 'down', keep: 1 }]] }) };
let look = () => ({}); export const setView = f => { look = f; };
const used = (k, p) => S().shown.includes(k + ':' + p);
export const offers = p => S().at !== 'play' ? [] : S().bag.filter(k => USE[k]?.[p] && !used(k, p) && USE[k][p](look(p)));
// as choices inside a talk. back: what the talk does afterwards
export const choices = (p, back) => offers(p).map(k => { const u = USE[k][p](look(p)); return [u.q, async () => { await act(k, p); back(); }, { thing: k }]; });
async function act(k, p) { const u = USE[k][p](look(p)); G.busy = true; S().shown.push(k + ':' + p); await say('yitzhak', u.q); u.then?.(); for (const [w, t, m] of u.a) { if (m?.keep && !S().kept.some(q => q.say === t)) S().kept.push({ id: w, say: t, day: S().day }); await say(w, t, m); } save(); G.busy = false; }
async function showTo(k, p) { G.busy = true; open(); await W.meet(p); await act(k, p); const l = choices(p, () => showMore(p)); ask('', [...l, ['להיפרד', () => { shut(); W.leave(); hud(); }, DO]]); }
const showMore = p => ask('', [...choices(p, () => showMore(p)), ['להיפרד', () => { shut(); W.leave(); hud(); }, DO]]);
// ---- the screen
let near = null; export function by(p) { if (p === near) return; near = p; draw(); }
const isFree = () => W.mode === 'walk' && !G.cards && !G.busy;
export function openSlot(i) { const k = S().bag[i]; if (!k || !isFree()) return; near && offers(near).includes(k) ? showTo(k, near) : inspect(k); }
export function inspect(k) { const t = THING[k], home = S().at === 'home'; card([el('div', { class: 'inspect' }, pic(k, 'thing big'), el('div', {}, P(t.from, 'kick'), H(t.n), P(t.x, 'says'), k === 'ledger' ? P(CARD.ledger.src, 'small') : null)), el('div', { class: 'row' }, go('להחזיר לתיק', () => card(null)), home || k === 'bread' ? null : go(S().place === 'room' ? 'להניח כאן, בחדר' : 'להשאיר כאן', () => { card(null); leave(k); }, 'low'))], '', false); }
const purse = () => el('div', { id: 'purse', title: 'הכסף של יצחק' }, pic('coins'), el('b', {}, money(S().cash)));
const hour = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
export const slip = (v, c = '') => el('div', { class: 'vow ' + c, style: `--c:${WHO[v.to][1]}` }, face(v.to), el('div', {}, el('b', {}, c === 'kept' ? `ההבטחה ל${NAME[v.to]} קוימה` : c === 'broken' ? `ההבטחה ל${NAME[v.to]} לא קוימה` : `הבטחתי ל${NAME[v.to]}`), el('span', {}, v.t), v.due && !c ? el('small', {}, `${['26.3', '27.4', '3.5', '8.5'][v.due[0]]}, עד ${hour(v.due[1])}`) : null));
export function draw(fresh, coin, vowed) { const s = S(), b = $('bag'), on = s.at === 'home' ? !!(s.bag.length || s.cash) : s.at === 'play'; b.dataset.on = on ? 1 : ''; const O = near ? offers(near) : [];
  b.replaceChildren(el('div', { class: 'slots' }, ...Array.from({ length: Math.max(MAX, s.bag.length) }, (_, i) => { const k = s.bag[i], e = el('button', { class: (k ? 'full' : '') + (k && O.includes(k) ? ' fits' : '') + (k && k === fresh ? ' fresh' : ''), 'aria-label': k ? THING[k].n : 'מקום ריק בתיק', on: () => openSlot(i) }, k ? pic(k) : null, k && !touch ? el('kbd', {}, String(i + 1)) : null, k ? el('span', {}, O.includes(k) ? `להראות ל${NAME[near]}` : THING[k].n) : null); e.disabled = !k; return e; })), purse()); if (coin) $('purse').classList.add('fresh');
  const o = s.vows.filter(v => !v.st).map(v => slip(v, v.id === vowed ? 'new' : '')); if (fade) o.unshift(slip(fade, fade.st)); $('vows').replaceChildren(...o.slice(0, 4)); }
// ---- for the end of the story and for the teacher
const FATE = { boy: 'נתן לסיומקה', stepan: 'נתן לסטפן', landlady: 'נתן לאולגה', eaten: 'אכל לבד', left: 'השאיר בחוץ, ולא מצא שוב', hall: 'אמר שזה לא שלו, והשאיר אותו באולם', nikolai: 'החזיר לניקולאי', lev: 'נתן ללב', window: 'שם בחלון', police: 'השוטרים לקחו אותו', stairs: 'השאיר במדרגות', unused: 'נשאר בתיק, לא בחלון', print: 'נתן לסיומקה להדפיס את השמות', torn: 'קרע את הדף של סטפן, והחזיר ללוין', levin: 'החזיר ללוין' };
export function report() { const s = S(), o = ['מה יצחק נשא איתו']; for (const k in THING) if (s.fate[k] || has(k) || s.out[k]) o.push(`  ${THING[k].n}: ${s.fate[k] ? FATE[s.fate[k]] || s.fate[k] : has(k) ? 'נשאר אצלו' : 'השאיר בחדר'}`); o.push(`  כסף שנשאר: ${money(s.cash)}`, '', 'הבטחות'); for (const v of s.vows) o.push(`  ל${NAME[v.to]}, ${v.t}: ${{ kept: 'קיים', broken: 'לא קיים' }[v.st] || 'עוד פתוחה'}`); if (!s.vows.length) o.push('  לא הבטיח לאף אחד'); if (s.sorry.trim()) o.push('', 'מה הוא כותב למי שלא יכול היה לקיים לו: ' + s.sorry.trim()); return o; }
export const answered = id => S().vows.find(v => v.id === id)?.st;
export { tick, preload } from './things.js'; export const held = () => things.hold(W, has('club') ? 'club' : null);
