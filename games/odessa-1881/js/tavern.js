// Station 2, the tavern. Two friends argue about a village where everybody is equal, and a man from such a village sits by the stove.
// The player asks him who would get land there, one kind of person at a time, and decides which of his answers to put on the friends' table.
import { G, save } from './state.js'; import { W, snd, el, go, P, H, NAME, WHO, touch, card, pickers, open, shut, say, think, ask, tape, hud, out } from './ui.js';
let onward = () => {}; export const then = f => { onward = f; }; const DO = { kind: 'do' }, t = () => G.S.tav, off = () => { shut(); W.leave(); hud(); };
// at the table. need: only after another question was asked
const TABLE = {
  world: { to: 'lev', q: 'איך ייראה העולם שלך?', a: [['lev', 'כמו כפר רוסי. האדמה שם שייכת לכולם. האסיפה מחלקת אותה לפי מה שכל משפחה צריכה.', { mood: 'confident' }], ['mark', 'לכולם. בטח.', { mood: 'polite', look: 'away' }]] },
  been: { to: 'lev', q: 'היית פעם בכפר כזה?', need: 'world', a: [['lev', 'קראתי עליו. הרבה.', { mood: 'uneasy', look: 'other' }], ['mark', 'הוא קרא.', { mood: 'polite', look: 'you' }]] },
  jew: { to: 'lev', q: 'וגם ליהודי ייתנו שם אדמה?', need: 'world', a: [['lev', 'בשוויון אמיתי אף אחד לא שואל מי אתה.', { mood: 'confident' }], ['mark', 'ישאלו. תמיד שואלים.', { mood: 'uneasy', look: 'down' }]] },
  father: { to: 'mark', q: 'מה אבא שלך אומר?', a: [['mark', 'אמר שישב עליי שבעה. כאילו מתתי.', { mood: 'uneasy', look: 'down' }]] },
  forget: { to: 'mark', q: 'ואחרי שתתנצר, הם ישכחו?', a: [['mark', 'על הנייר אהיה נוצרי. הנייר הזה פותח דלתות: משרה אצל הממשלה, רישיון לגור בכל עיר.', { mood: 'confident' }], ['mark', 'אם ישכחו? …אני מקווה.', { mood: 'uneasy', look: 'away' }]] },
  me: { to: 'mark', q: 'אני לא הייתי מסוגל. זה מי שאני.', a: [['mark', 'כי לך עוד לא נמאס.', { mood: 'tense' }], ['lev', 'תעזוב אותו, מרק. הוא רק אומר מה הוא מרגיש.', { mood: 'neutral', look: 'other' }]] } };
// by the stove: one village, five people who ask for land
export const ASKER = {
  peasant: { name: 'איכר מכפר אחר', q: 'ואם יבוא איכר מכפר אחר ויבקש אדמה?', a: 'איכר? נדבר על זה באסיפה. אם יש מספיק אדמה ויש לו ידיים טובות, אולי.', s: 'נדבר על זה באסיפה. אולי.', m: { mood: 'neutral' }, w: 'אנחנו משלמים את המס יחד. אם הוא לא ישלם, אנחנו נשלם במקומו. אז בודקים.' },
  merchant: { name: 'סוחר רוסי מהעיר', q: 'ואם יבוא סוחר רוסי מהעיר?', a: 'סוחר? שיקנה לו אדמה אצל האציל. לא אצלנו.', s: 'שיקנה אצל האציל. לא אצלנו.', m: { mood: 'polite' }, w: 'הוא לא איכר. אדמת הכפר היא לאיכרים.' },
  jew: { name: 'יהודי', q: 'ואם יבוא יהודי?', a: 'יש אצלנו יהודי אחד, מחזיק חנות. אדם הגון. אבל אדמה? באסיפה? אף פעם.', s: 'אדם הגון. אבל אדמה? אף פעם.', m: { mood: 'surprised' }, w: 'מה זאת אומרת, למה? ככה זה. הוא לא משלנו.', wm: { mood: 'uneasy', look: 'away' }, think: 'הוא לא כעס. הוא אפילו לא הרים את הקול.' },
  baptised: { name: 'יהודי שהתנצר', q: 'ויהודי שהתנצר?', need: 'jew', a: 'על הנייר הוא כמונו. אבל בכפר זוכרים.', s: 'על הנייר הוא כמונו. אבל בכפר זוכרים.', m: { mood: 'uneasy', look: 'down' }, w: 'היה אחד כזה, שני כפרים מאיתנו. גם לילדים שלו עדיין קוראים ״הילדים של היהודי״.' },
  me: { name: 'יצחק', q: 'ואם אני אבקש?', need: 'jew', a: 'אתה? אתה בחור טוב. מדבר יפה. …אתה יהודי, נכון? אז לא.', s: 'אתה בחור טוב. אתה יהודי. אז לא.', m: { mood: 'polite', look: 'you' }, w: 'לא אמרתי שאתה לא בסדר. אמרתי שאתה לא משלנו.', wm: { mood: 'neutral', look: 'down' } } };
// back at the table: what each answer does to each friend
const REACT = {
  peasant: [['lev', 'אתה שומע, מרק? ״אולי״! זר, ובכל זאת אולי.', { mood: 'confident', look: 'other' }], ['mark', 'לאיכר. אתה איכר, לב?', { mood: 'polite', look: 'other' }]],
  merchant: [['lev', 'נו, סוחר. סוחר לא צריך אדמה.', { mood: 'neutral' }], ['mark', 'אז לא כולם. ״כולם״ עם רשימה.', { mood: 'confident', look: 'other' }]],
  jew: [['lev', '…הוא אמר ״אף פעם״?', { mood: 'uneasy', look: 'down', near: -1, step: 1 }], ['mark', 'אמרתי לך. תמיד שואלים.', { mood: 'tense', look: 'other' }], ['lev', 'אז צריך לשנות גם את סטפן. זה ייקח זמן.', { mood: 'neutral', look: 'you', near: 0 }]],
  baptised: [['mark', 'גם לילדים?', { mood: 'surprised', look: 'you' }], ['lev', 'מרק…', { mood: 'uneasy', look: 'other' }], ['mark', 'על הילדים לא חשבתי.', { mood: 'uneasy', look: 'down' }]],
  me: [['lev', 'הוא אמר לך את זה בפנים?', { mood: 'surprised' }], ['mark', 'לפחות הוא ישר. באוניברסיטה אומרים לי ״ניפגש ביום חמישי״ ומחליפים נושא.', { mood: 'uneasy', look: 'away' }]] };
// three things one can say about the village. Each is defensible, and each meets the answer that troubles it, or the question that was not asked
const has = k => t().heard.includes(k), why = k => t().why.includes(k);
const CLAIM = {
  inside: { q: '״כולם״ אצלו זה רק מי שכבר בפנים.', a: () => has('peasant') ? ['lev', 'אבל לאיכר זר הוא אמר ״אולי״. אז מישהו מבחוץ כן יכול להיכנס.'] : ['lev', 'איך אתה יודע? שאלת אותו על איכר זר?'], gap: () => !has('peasant') },
  jew: { q: 'לנו הוא עונה אחרת מלכל השאר.', a: () => !has('jew') ? ['mark', 'רגע. בכלל שאלת אותו על יהודי?'] : !has('merchant') ? ['lev', 'ושאלת אותו על עוד מישהו שהוא לא איכר?'] : why('jew') ? ['mark', 'גם לסוחר הוא אמר לא. אבל לסוחר הייתה לו סיבה. לנו הוא אמר ״ככה זה״.'] : ['lev', 'גם לסוחר הוא אמר לא. שאלת אותו למה דווקא לנו לא?'], gap: () => !has('jew') || !has('merchant') || !why('jew') },
  one: { q: 'סטפן הוא איש אחד. הוא לא כל הכפרים.', a: () => ['mark', 'נכון. אז עם כמה אנשים צריך לדבר לפני שמתכננים להם עתיד?'], gap: () => false } };
const TOAST = { ask: 'לחיים לעולם שלא שואלים בו מי אתה.', stay: 'לחיים למי שנשאר מי שהוא.', far: 'לחיים לסטפן. לפחות הוא אמר את האמת.' };
export const toast = () => `״${TOAST[t().toast] || t().toast || 'לחיים.'}״`;
export const scene = { use(k) { return k === 'stepan' ? stepan() : table(); } };
// ---- the table, first time
async function sit() { G.busy = true; open(); W.wide = false; await W.meet('lev', 'mark'); }
async function table() { const s = t(); if (s.stage === 'stove' && s.asked.length && s.heard.length >= 2 || s.stage === 'back') return back(); await sit(); if (s.stage === 'done') { await say('lev', 'אני עוד חושב על מה שאמרת. לך לישון, יצחק.', { mood: 'neutral' }); G.busy = false; return ask('', [['להיפרד', off, DO]]); } if (s.stage === 'stove' && s.asked.length) { await say('lev', 'נו? שאל את סטפן, ליד התנור. על הכפר שלו.', { mood: 'neutral' }); G.busy = false; return ask('', [['ללכת אל סטפן', off, DO]]); }
  if (!s.asked.length) { await say('mark', 'מחר אני הולך לכומר. אני מתנצר, ונגמר. נמאס לי שמסתכלים עליי ככה.', { mood: 'tense' }); await say('lev', 'ואני אומר לו: לא אתה צריך להשתנות. העולם צריך להשתנות.', { mood: 'confident', look: 'other' }); }
  G.busy = false; around(); }
function around() { const s = t(), l = Object.entries(TABLE).filter(([k, q]) => !s.asked.includes(k) && (!q.need || s.asked.includes(q.need))); if (s.asked.length >= 4 || !l.length) return dare(); ask('מה יצחק ישאל?', [...l.slice(0, 5).map(([k, q]) => [q.q, () => put(k), { to: q.to }]), ...(s.asked.length >= 2 && s.asked.includes('world') ? [['הספיק לי לשמוע', dare, DO]] : [])]); }
async function put(k) { G.busy = true; const q = TABLE[k]; W.focus = q.to; await say('yitzhak', q.q); for (const [w, x, m] of q.a) await say(w, x, m); t().asked.push(k); save(); G.busy = false; around(); }
async function dare() { G.busy = true; if (!t().asked.includes('world')) await put('world').then(() => { G.busy = true; }); await say('mark', 'די עם כפרים מספרים. ליד התנור עומד איכר אמיתי. סטפן. שאל אותו מי מקבל אצלם אדמה.', { mood: 'tense', look: 'you' }); await say('lev', 'שישאל! הוא יגיד בדיוק מה שאני אומר.', { mood: 'confident' }); t().stage = 'stove'; save(); G.busy = false; ask('', [['ללכת אל סטפן', off, DO]]); }
// ---- the stove
async function stepan() { const s = t(); G.busy = true; open(); await W.meet('stepan'); if (s.stage === 'table') s.stage = 'stove';
  if (!s.heard.length) { await say('stepan', 'הכפר שלנו? רחוק, ליד אוריול. באתי לעבוד בנמל. מה יש לספר. האדמה של כולם, ופעם בכמה שנים מחלקים אותה מחדש. האסיפה מחליטה.', { mood: 'neutral' }); await say('yitzhak', 'ומי יושב באסיפה?'); await say('stepan', 'בעלי הבתים. כולם איכרים, כולם מכירים את כולם.', { mood: 'confident' }); } else await say('stepan', 'שוב אתה? שאל, שאל.', { mood: 'warm' });
  G.busy = false; stove(); }
function stove(k) { const s = t(), l = Object.entries(ASKER).filter(([x, a]) => !s.heard.includes(x) && (!a.need || s.heard.includes(a.need))), list = []; if (k && !s.why.includes(k)) list.push(['למה?', () => because(k)]); for (const [x, a] of l) list.push([a.q, () => put2(x)]); if (s.heard.length >= 2) list.push(['להודות לו וללכת', bye, DO]); ask(l.length ? 'מי עוד יכול לבקש שם אדמה?' : '', list); }
async function put2(k) { G.busy = true; const a = ASKER[k]; await say('yitzhak', a.q); await say('stepan', a.a, a.m); t().heard.push(k); save(); G.busy = false; stove(k); }
async function because(k) { G.busy = true; const a = ASKER[k]; await say('yitzhak', 'למה?'); await say('stepan', a.w, a.wm || { mood: 'neutral' }); t().why.push(k); save(); if (a.think) await think(a.think); G.busy = false; stove(); }
async function bye() { G.busy = true; await say('stepan', 'תגיד לחברים שלך שהבירה הבאה עליהם.', { mood: 'warm' }); G.busy = false; ask('', [['לחזור לשולחן', off, DO]]); }
// ---- the table again: an answer is put down, and it works on them
async function back() { const s = t(); await sit(); if (s.stage === 'stove') { s.stage = 'back'; save(); await say('lev', 'נו? מה הוא אמר?', { mood: 'confident' }); } else await say('mark', 'חזרת. יש משהו חדש?', { mood: 'neutral' }); G.busy = false; pickWord(); }
function pickWord() { const s = t(), l = s.heard.filter(k => !s.shown.includes(k)); if (!l.length) return claims(); ask(s.shown.length ? 'לספר להם עוד משהו שסטפן אמר?' : 'איזו תשובה של סטפן יצחק יספר להם קודם?', [...l.map(k => [ASKER[k].s, () => show(k), { to: 'stepan', label: `סטפן, על ${ASKER[k].name}` }]), ...(s.shown.length ? [['זה מספיק', claims, DO]] : [])]); }
async function show(k) { G.busy = true; const x = ASKER[k]; await say('yitzhak', `שאלתי על ${x.name === 'יצחק' ? 'עצמי' : x.name}. הוא אמר: ״${x.s}״`, {}); for (const [w, a, m] of REACT[k]) await say(w, a, m); t().shown.push(k); save(); G.busy = false; pickWord(); }
async function claims() { G.busy = true; await say('lev', 'אז מה אתה אומר, יצחק? מה לא נכון בכפר שלי?', { mood: 'uneasy', look: 'you' }); G.busy = false; claim(); }
function claim() { ask('מה יצחק יגיד?', Object.entries(CLAIM).map(([k, c]) => [c.q, () => stand(k)])); }
async function stand(k) { G.busy = true; const c = CLAIM[k], gap = c.gap(), [w, x] = c.a(); await say('yitzhak', c.q); await say(w, x, { mood: gap ? 'polite' : 'neutral', look: 'you' }); t().claims.push([k, gap]); save(); G.busy = false; ask('', [[gap ? 'לא שאלתי. ובכל זאת, זה מה שאני חושב.' : 'ובכל זאת, זה מה שאני חושב.', cheers], ['אני רוצה להגיד את זה אחרת.', claim], ...(t().heard.length < 5 || t().why.length < t().heard.length ? [['לחזור אל סטפן ולשאול עוד', off, DO]] : [])]); }
// ---- a toast: what he takes with him from this evening
async function cheers() { G.busy = true; await say('mark', 'טוב. עוד רגע סוגרים פה. לחיים. על מה שותים?', { mood: 'neutral', look: 'you' }); G.busy = false; ask('יצחק מרים כוס', [...Object.entries(TOAST).map(([k, x]) => [x, () => drink(k)]), ['לכתוב לחיים משלי', own, DO]]); }
function own() { const x = el('textarea', { 'aria-label': 'לחיים משלי', maxlength: 160, placeholder: 'לחיים, ל…' }); card([H('על מה יצחק שותה?'), x, el('div', { class: 'row' }, go('להרים כוס', () => { const v = x.value.trim(); if (!v) return x.focus(); card(null); W.mode = 'talk'; hud(); drink(v.startsWith('לחיים') ? v : 'לחיים, ' + v); }), go('לחזור', () => { card(null); W.mode = 'talk'; hud(); }, 'low'))]); }
async function drink(k) { G.busy = true; t().toast = k; save(); W.wide = true; await say('yitzhak', TOAST[k] || k); await say('lev', { ask: 'לחיים. אני עוד אבנה אותו.', stay: 'לחיים. גם אם זה קשה.', far: 'לחיים. עוד נשכנע אותו.' }[k] || 'לחיים.', { mood: 'warm' }); await say('mark', t().shown.includes('baptised') ? 'לחיים. …״הילדים של היהודי״. על זה אני עוד אחשוב הלילה.' : 'לחיים. אל תסתכלו עליי ככה. אני עוד אחשוב על זה הלילה.', { mood: 'uneasy', look: 'down' }); G.busy = false; t().stage = 'done'; save(); ask('', [['להניח את הכוס', () => { off();}, DO]]); }
// ---- notebook and report
const said = k => ASKER[k].a, page = () => { const s = t(); return !s.heard.length ? null : el('section', { class: 'page' }, el('h3', {}, 'סטפן, על הכפר שלו'), el('div', { class: 'rows' }, ...s.heard.map(k => el('div', {}, el('b', {}, ASKER[k].name), P(said(k), 'says'), s.why.includes(k) ? P('למה? ' + ASKER[k].w) : null))), s.toast ? P(toast(), 'hand') : null); };
export const pages = () => [page()].filter(Boolean);
export function report() { const s = t(), o = ['בית המרזח', '']; if (!s.asked.length) return [...o, 'עוד לא שוחק']; o.push('מה שאל את החברים: ' + s.asked.map(k => TABLE[k].q).join(' '), '', 'מה ביקש לברר אצל סטפן'); for (const k of s.heard) o.push(`  ${ASKER[k].name}: ${said(k)}${s.why.includes(k) ? ` למה? ${ASKER[k].w}` : ' (לא שאל למה)'}`); o.push('', 'מה סיפר ללב ולמרק: ' + s.shown.map(k => ASKER[k].name).join(', '), 'מה טען: ' + s.claims.map(([k, g]) => CLAIM[k].q + (g ? ' (לפני שבדק מספיק)' : '')).join(' ואז: '), 'על מה שתה: ' + toast()); return o; }
export const TEST = { TABLE, REACT, CLAIM, TOAST };
