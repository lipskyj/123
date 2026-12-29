// What the three students feel and answer when Yitzhak speaks. No drawing and no buttons here, so a test can play the rules alone.
// Every line of the student leads to an answer: d = how much nearer (or farther) the person comes, set = the place they fall to,
// mood + look + step = the body, by = the one standing beside,
// Each answer has two forms: a = before they know where Yitzhak comes from, b = after.

export const PEOPLE = {
  pyotr: {
    who: 'wasim', by: 'nikolai', name: 'פיוטר', full: 'פיוטר · סטודנט בשורה הראשונה', spot: [-2.1, -1.0], drop: -2,
    open: { mood: 'neutral', say: 'ערב טוב. אתה חדש כאן? בוא, עמוד איתנו. מדברים על העם.' },
    heard: { mood: 'uneasy', look: 'down', say: 'שמעתי אותך עם סרגיי. אל תיקח ללב. אבל תבין גם אותו.' },
    bye: { open: 'תבוא גם ביום חמישי. חסרים לנו אנשים כמוך.', told: 'תבוא גם ביום חמישי. רק אל תדבר על זה ליד כולם, טוב?' },
    asks: 'ומאין אתה בעצם?',
    lines: {
      ru:   { a: { d: 1, mood: 'warm', step: 1, by: { mood: 'neutral', look: 'you' }, say: 'שומעים שאתה קורא. אתה מדבר יפה.' },
              b: { d: 0, mood: 'polite', look: 'away', by: { mood: 'neutral', look: 'other' }, say: 'כן. אתה מדבר יפה מאוד.' } },
      hist: { a: { d: 1, mood: 'confident', by: { mood: 'warm', look: 'you' }, say: 'יפה. אבל העבר פחות חשוב לי. חשוב מה נעשה מחר.' },
              b: { d: 0, mood: 'polite', look: 'down', by: { mood: 'neutral', look: 'other' }, say: 'קראת הרבה, רואים.' } },
      idea: { a: { d: 2, mood: 'warm', step: 1, by: { mood: 'confident', look: 'other' }, say: 'זה מה שאני אומר כל ערב! אתה איתנו. אלה אחינו.' },
              b: { d: 0, mood: 'uneasy', look: 'down', by: { mood: 'neutral', look: 'away' }, say: 'זה המאבק של העם הרוסי. אולי יש לכם מאבק משלכם.' } },
      who:  { a: { d: 1, mood: 'confident', by: { mood: 'neutral', look: 'other' }, say: 'האיכר, הפועל. כל מי שעובד את האדמה הזאת וסובל תחת הצאר.' },
              b: { d: 0, mood: 'uneasy', look: 'down', by: { mood: 'tense', look: 'you' }, say: 'העם… מי שנולד כאן, לאדמה הזאת. אתה מבין אותי.' } },
      you:  { a: { d: 1, mood: 'warm', by: { mood: 'neutral', look: 'other' }, say: 'שנתיים, כל יום חמישי. אבי כומר בכפר ליד טולה. ראיתי איך האיכרים חיים, ומאז אני בא.' },
              b: { d: 0, mood: 'polite', by: { mood: 'neutral', look: 'away' }, say: 'שנתיים. מאז שבאתי מהכפר. זה סיפור אחר משלך.' } },
      name: { a: { set: 1, mood: 'uneasy', look: 'down', step: -1, by: { mood: 'surprised', look: 'other' }, say: 'יצחק… אתה יהודי? תראה, לי זה לא משנה. אבל העם, בכפרים, לא יבין.' },
              b: { d: 0, mood: 'uneasy', look: 'away', by: { mood: 'neutral', look: 'away' }, say: 'כן. הבנתי.' } },
      born: { a: { set: 1, mood: 'uneasy', look: 'down', step: -1, by: { mood: 'surprised', look: 'other' }, say: 'יהודי… תראה, לי זה לא משנה. אבל העם, בכפרים, לא יבין.' },
              b: { d: 0, mood: 'uneasy', look: 'away', by: { mood: 'neutral', look: 'away' }, say: 'כן. הבנתי.' } },
      evade:{ a: { d: 0, hide: 1, mood: 'warm', by: { mood: 'neutral', look: 'you' }, say: 'אז אתה מהאזור! יש לי דוד בחרסון. אתה כמעט שכן.' } },
      back: { a: { d: 1, mood: 'warm', by: { mood: 'neutral', look: 'other' }, say: 'אני? מכפר ליד טולה. ואתה?' } }
    }
  },
  nikolai: {
    who: 'yoav', by: 'sergei', name: 'ניקולאי', full: 'ניקולאי · סטודנט עם ספר פתוח', spot: [0.5, -3.0], drop: -2,
    open: { mood: 'neutral', say: 'רק רגע, אני באמצע פרק. …טוב. במה אתה מתעניין?' },
    heard: { mood: 'polite', look: 'down', say: 'עמדתי לידכם קודם. שמעתי שאתה יהודי. …כן, במה אפשר לעזור?' },
    bye: { open: 'קח את הספר. תחזיר לי ביום חמישי, ונדבר עליו.', told: 'קח את הספר, אם אתה רוצה. תחזיר אותו לספרן.' },
    asks: 'רגע, לא שאלתי: מאין אתה?',
    lines: {
      ru:   { a: { d: 1, mood: 'neutral', by: { mood: 'neutral', look: 'you' }, say: 'רוסית טובה. מאיזה ספרים למדת?' },
              b: { d: 0, mood: 'polite', by: { mood: 'tense', look: 'you' }, say: 'כן, למדת היטב את השפה שלנו.' } },
      hist: { a: { d: 2, mood: 'warm', step: 1, by: { mood: 'neutral', look: 'other' }, say: 'בורודינו! סוף סוף מישהו שקרא. סבא שלי נלחם שם, אתה יודע.' },
              b: { d: 0, mood: 'polite', look: 'down', by: { mood: 'tense', look: 'you' }, say: 'קראת יפה. כמו שלומדים שפה זרה.' } },
      idea: { a: { d: 0, mood: 'neutral', by: { mood: 'tense', look: 'away' }, say: 'פוליטיקה. את זה תדבר עם פיוטר.' },
              b: { d: 0, mood: 'polite', look: 'away', by: { mood: 'tense', look: 'you' }, say: 'את זה תדבר עם פיוטר. אם ירצה.' } },
      who:  { a: { d: 1, mood: 'confident', by: { mood: 'neutral', look: 'other' }, say: 'מי שההיסטוריה הזאת היא שלו. מי שאבותיו עמדו מול נפוליאון.' },
              b: { d: 0, mood: 'uneasy', look: 'down', by: { mood: 'tense', look: 'you' }, say: 'מי שאבותיו היו כאן. את זה אי אפשר ללמוד מספר.' } },
      you:  { a: { d: 1, mood: 'warm', by: { mood: 'neutral', look: 'other' }, say: 'שלוש שנים. בבית של אבי היה מדף ספרים אחד. כאן יש אולם שלם.' },
              b: { d: 0, mood: 'polite', by: { mood: 'neutral', look: 'away' }, say: 'שלוש שנים. בשביל הספרים. כמוך, אני מניח.' } },
      name: { a: { set: 1, mood: 'surprised', look: 'down', step: -1, by: { mood: 'annoyed', look: 'you' }, say: 'יצחק. …מעניין. אז למדת את ההיסטוריה שלנו.' },
              b: { d: 0, mood: 'polite', look: 'away', by: { mood: 'tense', look: 'you' }, say: 'כן, אמרת.' } },
      born: { a: { set: 1, mood: 'surprised', look: 'down', step: -1, by: { mood: 'annoyed', look: 'you' }, say: 'יהודי. …אז למדת את ההיסטוריה שלנו. יפה מצדך.' },
              b: { d: 0, mood: 'polite', look: 'away', by: { mood: 'tense', look: 'you' }, say: 'כן, אמרת.' } },
      evade:{ a: { d: 0, hide: 1, mood: 'neutral', by: { mood: 'tense', look: 'you' }, say: 'מהסביבה. טוב. לא הרבה צעירים מכאן קוראים, אז כל הכבוד לך.' } },
      back: { a: { d: 0, mood: 'neutral', by: { mood: 'neutral', look: 'other' }, say: 'ממוסקבה, שלושה דורות. ואתה?' } }
    }
  },
  sergei: {
    who: 'gideon', by: 'pyotr', name: 'סרגיי', full: 'סרגיי · סטודנט ליד החלון', spot: [2.7, -1.5], drop: -3,
    open: { mood: 'tense', say: 'לא ראיתי אותך כאן קודם.' },
    heard: { mood: 'annoyed', look: 'away', say: 'שמעתי מה סיפרת לניקולאי. אז מה אתה מחפש כאן?' },
    bye: { open: 'נראה אם תבוא שוב.', told: 'הדלת שם.' },
    asks: 'ומי אתה? מאין באת?',
    lines: {
      ru:   { a: { d: 0, mood: 'tense', by: { mood: 'warm', look: 'you' }, say: 'כל אחד יכול ללמוד לדבר.' },
              b: { d: 0, mood: 'annoyed', look: 'away', by: { mood: 'uneasy', look: 'down' }, say: 'כל אחד יכול ללמוד לדבר.' } },
      hist: { a: { d: 1, mood: 'neutral', by: { mood: 'warm', look: 'you' }, say: 'לפחות קראת. רוב הצעירים כאן לא יודעים מה זה בורודינו.' },
              b: { d: 0, mood: 'annoyed', look: 'away', by: { mood: 'uneasy', look: 'down' }, say: 'לקרוא על המלחמות שלנו זה לא להילחם בהן.' } },
      idea: { a: { d: 0, mood: 'tense', look: 'away', by: { mood: 'warm', look: 'you' }, say: 'מילים. פיוטר אוהב מילים.' },
              b: { d: 0, mood: 'annoyed', by: { mood: 'uneasy', look: 'down' }, say: 'האיכרים שלנו לא צריכים אותך.' } },
      who:  { a: { d: 0, mood: 'confident', by: { mood: 'uneasy', look: 'other' }, say: 'מי שהדם שלו רוסי והכנסייה שלו רוסית. לא כל מי שלמד לדבר.' },
              b: { d: 0, mood: 'annoyed', by: { mood: 'uneasy', look: 'down' }, say: 'לא אתה. זה מספיק ברור?' } },
      you:  { a: { d: 1, mood: 'neutral', by: { mood: 'neutral', look: 'other' }, say: 'שש שנים. מישהו צריך לשמור שהאולם הזה יישאר שלנו.' },
              b: { d: 0, mood: 'annoyed', look: 'away', by: { mood: 'uneasy', look: 'down' }, say: 'שש שנים. ואני רואה מי נכנס.' } },
      name: { a: { set: 1, mood: 'annoyed', look: 'away', step: -1, by: { mood: 'uneasy', look: 'down' }, say: 'ידעתי. יש זרים בינינו. אתה לא מהעם שלנו.' },
              b: { d: 0, mood: 'annoyed', look: 'away', by: { mood: 'uneasy', look: 'down' }, say: 'שמעתי.' } },
      born: { a: { set: 1, mood: 'annoyed', look: 'away', step: -1, by: { mood: 'uneasy', look: 'down' }, say: 'ידעתי. אתה לא מהעם שלנו.' },
              b: { d: 0, mood: 'annoyed', look: 'away', by: { mood: 'uneasy', look: 'down' }, say: 'שמעתי.' } },
      evade:{ a: { d: -1, mood: 'tense', by: { mood: 'neutral', look: 'you' }, say: '״לא רחוק״ זו לא תשובה. מאיזו עיר? מי אביך?', again: 1 } },
      back: { a: { d: -1, mood: 'tense', by: { mood: 'neutral', look: 'you' }, say: 'אני שאלתי קודם.' } }
    }
  }
};

// What Yitzhak can say. kind: show = something he knows or believes, ask = a question to them, tell = where he comes from.
export const SAY = {
  ru:   { kind: 'show', say: 'למדתי רוסית מהעיתונים. אני קורא את ״אודסקי וסטניק״ כל בוקר.' },
  hist: { kind: 'show', say: 'קראתי על 1812. בורודינו, ומוסקבה שעלתה באש ולא נכנעה.' },
  idea: { kind: 'show', say: 'גם אני חושב שהאיכרים והפועלים סובלים, ושצריך להיאבק למענם.' },
  who:  { kind: 'ask',  say: 'כשאתה אומר ״העם״, למי אתה מתכוון?' },
  you:  { kind: 'ask',  say: 'אני כאן בפעם הראשונה. אתה בא לכאן הרבה זמן?' },
  name: { kind: 'tell', say: 'שמי יצחק.' },
  born: { kind: 'tell', say: 'אני יהודי, מעיירה ליד בלטה.' },
  evade:{ kind: 'dodge', say: 'ממקום לא רחוק. הגעתי לא מזמן.' },
  back: { kind: 'dodge', say: 'ואתה, מאין אתה?' }
};
// the same thought, in the words that fit the person in front of him
const MINE = { nikolai: { who: 'ובספרים שלך, מי זה ״העם״?' }, sergei: { who: 'על הלוח כתוב ״מהו עם?״. מה אתה היית עונה?' }, pyotr: { hist: 'קראתי על 1812. גם האיכרים נלחמו אז בנפוליאון.' } };
export const words = (id, k) => MINE[id]?.[k] || SAY[k].say;
export const TURNS = 5, HEARD = 3; // someone who already heard where he comes from has less patience

// heard: this person stood beside the talk in which Yitzhak told, so there is nothing left to tell
export const fresh = (id, heard) => ({ id, near: heard ? PEOPLE[id].drop + 1 : 0, max: heard ? HEARD : TURNS, heard: !!heard, n: 0, used: {}, origin: !!heard, hidden: false, asked: false, toldAt: -1, trail: [] });
export const copy = s => JSON.parse(JSON.stringify(s));
const free = (s, kind) => Object.keys(SAY).filter(k => SAY[k].kind === kind && !s.used[k]);

// Three things to say. While a question about his origin hangs in the air, the three are: the truth, a dodge, a question back.
export function options(s) {
  let out;
  if (s.asked && !s.origin && !s.hidden) out = ['born', s.used.evade ? 'name' : 'evade', s.used.back ? 'name' : 'back'].filter((k, i, a) => a.indexOf(k) === i);
  else { const show = free(s, 'show'), ask = free(s, 'ask'), tell = s.origin ? [] : free(s, 'tell'); out = [show[0], ask[0], tell[0]].filter(Boolean); for (const k of [...show.slice(1), ...ask.slice(1)]) if (out.length < 3) out.push(k); }
  const r = (s.n + s.id.length) % out.length; return [...out.slice(r), ...out.slice(0, r)]; // places change, so the place never gives a hint
}
export function speak(s, k) { // changes the state and returns what happens
  const P = PEOPLE[s.id], l = P.lines[k], v = s.origin && l.b ? 'b' : 'a', a = l[v], was = s.near;
  if (a.set) { s.near = P.drop; s.origin = true; s.toldAt = s.n; } else s.near = Math.max(-3, Math.min(3, s.near + a.d));
  if (a.hide) s.hidden = true; if (a.again) s.asked = true;
  s.n++; s.used[k] = 1;
  let say = a.say; if (!s.origin && !s.hidden && !s.asked && s.n >= 2 && s.n < s.max) { s.asked = true; say += ' ' + P.asks; } // sooner or later they ask
  const e = { k, v, say, was, near: s.near, d: s.near - was, kind: SAY[k].kind }; s.trail.push(e); return { ...e, a, say };
}
export const over = s => s.n >= s.max;
export const farewell = s => PEOPLE[s.id].bye[s.origin ? 'told' : 'open'];
// what was said just before they knew and just after: the notebook puts the two side by side and says nothing about them
export function turning(s) {
  if (s.toldAt < 0) return null; const t = s.trail[s.toldAt];
  return { before: s.toldAt ? s.trail[s.toldAt - 1].say : PEOPLE[s.id].open.say, mine: words(s.id, t.k), after: t.say };
}
// the sentences worth taking home, at most two from each person: the turn of the talk, the farewell, who "the people" are
export function heardLines(talks) {
  return talks.flatMap(s => { const at = k => s.trail.find(e => e.k === k)?.say, l = [s.toldAt >= 0 ? s.trail[s.toldAt].say : s.heard ? PEOPLE[s.id].heard.say : null, s.bye, at('who'), at('evade')]; return l.filter(Boolean).slice(0, 2).map(say => ({ id: s.id, say })); });
}
