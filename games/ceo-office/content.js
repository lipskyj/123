// Everything the student can read or hear, and the rules that decide what their orders did.
// kind: claim = someone says so · fact = can be checked · advice = a principle, true but not about these chips · side = about people, not numbers
const pct = '−8%';
export const SOURCES = [
  { id: 'screen', name: 'לוח הנתונים', kind: 'fact', at: [.90, .80, 1.12], eye: [.72, .02, 1.22],
    says: 'מדידה של החברה: 35 הזמנות ענן חתומות, 20 מהן לשבוע הזה.',
    html: `<div class="screen"><header><b>לוח נתונים · שבבים</b><span>07:56</span></header>
      <div class="cells"><section class="cl"><b>הענן: הזמנות חתומות</b><strong>35</strong><p>להפעיל השבוע: <b>20</b></p><p>להפעיל בחודש הבא: <b>15</b></p></section>
      <section class="se"><b>החיפוש: זמן תשובה</b><strong>2.4 <small>שניות</small></strong><p>היעד: שנייה אחת</p></section>
      <section><b>המניה היום</b><em dir="ltr">+1.2%</em></section><section><b>מבקרים בקמפוס</b><em>312</em></section></div></div>` },
  { id: 'report', name: 'הדוח של פרייה', kind: 'fact', at: [.29, .385, .775], eye: [.26, -.02, 1.35],
    says: 'ניסוי באזור אחד: תשובה איטית הורידה 8% מהלחיצות. כדי לתקן צריך 55, לא 50.',
    html: `<div class="paper report"><i>פנימי · צוות החיפוש</i><h2>תשובה איטית, פחות לחיצות</h2><p>אזור ניסוי אחד, שבועיים</p>
      <svg viewBox="0 0 520 250" direction="ltr" role="img" aria-label="ככל שהתשובה איטית יותר יש פחות לחיצות"><path d="M50 14V205H500" fill="none" stroke="#23272b" stroke-width="3"/><path d="M56 40L140 44 210 52 270 72 340 122 420 152 490 168" fill="none" stroke="#1f5f8a" stroke-width="7" stroke-linejoin="round"/><path d="M270 14V205" stroke="#8a1f1f" stroke-width="2.5" stroke-dasharray="8 7"/><ellipse cx="448" cy="158" rx="58" ry="32" fill="none" stroke="#d0342c" stroke-width="5"/><text x="425" y="108" font-size="38" font-weight="700" fill="#d0342c" text-anchor="middle">${pct}</text><g font-size="18" fill="#23272b" text-anchor="middle"><text x="56" y="228">0</text><text x="270" y="228">2</text><text x="485" y="228">4</text><text x="160" y="246">שניות עד התשובה</text></g></svg>
      <h3>כדי לחזור לשנייה אחת: 55 שבבים</h3><p class="hand red">ביקשתי רק 50. חשבתי שיותר לא תתנו. עוד לא הראיתי את זה לאף אחד. פרייה</p></div>` },
  { id: 'draft', name: 'נייר מהפח', kind: 'fact', at: [-.98, .30, .36], eye: [-.98, -.25, 1.05],
    says: 'טיוטה מהישיבה של אתמול: 35 חתומים. 70 נכתב כי ״תמיד מקצצים״.',
    html: `<div class="paper crumple"><i>טיוטה · בקשת שבבים · הענן · אתמול</i><p class="hand big">הזמנות חתומות: <s>35</s></p><p class="hand big">לבקש: 70</p><p class="hand">תמיד מקצצים לנו, אז נבקש כפול.</p><p class="hand">לא להראות לפרייה. ד׳</p></div>` },
  { id: 'news', name: 'העיתון', kind: 'fact', at: [-.26, .43, .775], eye: [-.24, .02, 1.38],
    says: 'שני לקוחות באמת עזבו. העיתון לא אומר כמה שבבים צריך.',
    html: `<div class="paper news"><small>מהדורת הבוקר</small><h1>כלכלת הבוקר</h1><h2>שני לקוחות ענק עזבו את הענן ועברו למתחרה</h2><p class="lead">מקורבים: ״חיכינו חודשים לשבבים, ואף אחד לא ידע להבטיח מתי״</p><img src="outside.webp" alt=""><p>בכיר לשעבר אומר שהבעיה איננה המחיר אלא התור. ״מי שמחכה חצי שנה, מחפש במקום אחר.״</p></div>` },
  { id: 'letter', name: 'המכתב של רות', kind: 'advice', at: [.655, .35, .775], eye: [.62, -.02, 1.30],
    says: 'עצה טובה של המנכ״לית הקודמת. היא לא אומרת כמה שבבים צריך.',
    html: `<div class="paper letter hand"><p>בהצלחה ביום הראשון.</p><p>השארתי לכם הכול על השולחן.</p><p>אל תאמינו למי שמדבר הכי חזק.</p><p>ולא כל מה שנזרק לפח הוא זבל.</p><p class="sign">רות</p></div>` },
  { id: 'board', name: 'הלוח', kind: 'claim', at: [-1.78, 2.55, 1.66], eye: [-1.5, .75, 1.6],
    says: 'מה שכל צד ביקש. בקשה היא טענה, לא הוכחה.',
    html: `<div class="board hand"><p>יש 100 שבבים חדשים</p><div><span class="blue">הענן<b>70</b></span><span>+</span><span class="green">החיפוש<b>50</b></span></div><p class="red">120 ?!</p><p>מי מוותר?</p></div>` },
  { id: 'book', name: 'הספר ״איך מחליטים״', kind: 'advice', at: [-2.68, .585, 1.46], eye: [-1.75, .60, 1.50],
    says: 'כלל של החברה: אפשר לדחות מה שהובטח לחודש הבא, לא מה שהובטח להשבוע.',
    html: `<div class="book"><section><i>פרק 3 · הבטחות</i><p><b>מה שהובטח להשבוע, מקיימים השבוע.</b></p><p>מה שהובטח לחודש הבא, מותר להתחיל גם בסוף החודש. הלקוח לא נפגע.</p></section><section><i>פרק 4 · לחץ</i><p>״הוו מתונים בדין.״<br><small>פרקי אבות א, א</small></p><p>מי שמוכרח תשובה עכשיו, שיסביר מה יקרה בעוד שעה.</p></section></div>` },
  { id: 'phone', name: 'ההודעות בטלפון', kind: 'side', at: [.12, .79, .84], eye: [.12, .22, 1.32],
    says: 'מלמד מי לוחץ ומה הוא רוצה. לא מלמד מה צריך.',
    html: `<div class="paper msgs"><h2>2 הודעות חדשות</h2><p><b>דניאל, הענן · 00:14</b>״בואו נסגור את השבבים בינינו, לפני שפרייה מגיעה. עשר דקות.״</p><p><b>מאיה, ראש המטה · 07:41</b>״דניאל התקשר גם אליי. פרייה לא התקשרה. שווה לשאול למה.״</p></div>` },
  { id: 'notes', name: 'הפתקים על המסך', kind: 'side', at: [1.17, .74, .935], eye: [.95, .12, 1.20],
    says: 'רמז איפה לברר. אין כאן מספרים.',
    html: `<div class="stick"><p class="hand">08:26<br>חדר ישיבות.<br>שניהם רוצים<br>אתכם לבד!</p><p class="hand pink">לשאול את סם<br>במטבחון.<br>הוא לא מוכר<br>כלום</p></div>` },
  { id: 'kid', name: 'הציור', kind: 'side', at: [-.18, .98, .88], eye: [-.14, .35, 1.08],
    says: 'מזכיר מי מחכה בבית. לא קשור לשבבים.',
    html: `<div class="paper kid"><p class="hand">בהצלחה בעבודה החדשה!</p><span aria-hidden="true"></span><p>זה מהבית. הוא לא יעזור עם השבבים, אבל טוב שהוא כאן.</p></div>` }
];
export const KIND = { claim: 'טענה', fact: 'אפשר לבדוק', advice: 'עצה', side: 'רקע' };

// needs in chips. Search really needs 55 (asked for 50); Cloud has 35 signed (asked for 70), 20 of them this week.
export const CALLS = [
  { id: 'one', who: 'דניאל', role: 'נשיא הענן', total: 100, need: { cloud: 35, search: 55 }, proof: ['screen', 'draft', 'report'],
    open: ['בוקר טוב! אני קצר: 70 שבבים לענן. עכשיו.', 'שני לקוחות כבר ברחו לנו. ולחיפוש? פרייה לא הראתה אפילו מספר אחד.'],
    asks: [
      { q: 'כמה מה־70 כבר חתומים?', a: 'הרוב! תראו, זה לא הזמן למספרים.', until: ['screen', 'draft'] },
      { q: 'אצלי כתוב 35 חתומים. למה 70?', a: '…אוקיי. 35 חתומים. השאר הם לקוחות שאני מקווה שיבואו.', from: ['screen', 'draft'] },
      { q: 'איך בדקת שלחיפוש לא חסר?', a: 'לא בדקתי. אם היה חסר, פרייה הייתה צועקת.', until: ['report'] },
      { q: 'ראית את הניסוי של פרייה?', a: 'איזה ניסוי? לי היא לא אמרה כלום.', from: ['report'] },
      { q: 'מה יקרה אם אענה בעוד שעה?', a: 'בעוד שעה? האמת, כלום. אבל אני אוהב לסגור דברים.' }],
    late: 'שתיקה זה כן. סגרתי 70 לענן. תודה!', lateSplit: { cloud: 70, search: 30 },
    done: s => s.cloud >= 70 ? 'ידעתי שאפשר לסמוך עליכם!' : s.cloud >= 35 ? 'פחות ממה שרציתי. אבל על החתומים אני יכול לענות.' : 'זה לא מכסה אפילו את מה שכבר חתמנו. אני רושם את זה.' },
  { id: 'two', who: 'מאיה', role: 'ראש המטה שלכם', total: 80, need: { cloud: 20, search: 55 }, proof: ['screen', 'book', 'report'],
    open: ['יש שינוי. 20 שבבים נתקעו במכס, ויגיעו רק בעוד חודש.', 'יש לכם 80, לא 100. אני צריכה חלוקה חדשה לפני שהשעון נגמר.'],
    asks: [
      { q: 'לקצץ לשניהם אותו אחוז?', a: 'קל להסביר את זה. לא בטוח שזה פותר משהו למישהו.' },
      { q: 'מה בענן חייב להתחיל השבוע?', a: '20. עוד 15 חתומים לחודש הבא. זה בלוח הנתונים.' },
      { q: 'מותר לדחות לקוח חתום?', a: 'רות כתבה על זה כלל, בספר הירוק ״איך מחליטים״. הוא על המדף.', until: ['book'] },
      { q: 'לפי הספר אפשר לדחות לחודש הבא. נכון?', a: 'נכון. מי שהובטח לו לחודש הבא לא נפגע.', from: ['book'] },
      { q: 'בטוח שה־20 יגיעו בעוד חודש?', a: 'זו הערכה של חברת ההובלה. לא הבטחה.' }],
    late: 'הזמן נגמר. אני מחלקת לפי מי שהגיע ראשון.',
    done: () => 'קיבלתי. אני מעבירה לשניהם עכשיו.' }
];

export const covers = (call, s) => ({ cloud: s.cloud >= call.need.cloud, search: s.search >= call.need.search });
export const fallbackTwo = one => { const cloud = Math.min(80, one.cloud); return { cloud, search: Math.min(80 - cloud, one.search) }; };

// Four signs of a good decision. Two of them can go wrong without the others: a lucky split without proof is not success.
export function judge(log) {
  const [a, b] = log.calls, ca = covers(CALLS[0], a.split), cb = covers(CALLS[1], b.split);
  const proved = (r, i) => !r.late && r.proof.some(p => CALLS[i].proof.includes(p)), both = r => r.proof;
  const signs = [
    { ok: !a.late && !b.late, yes: 'החלטתם בשתי השיחות לפני שנגמר הזמן.', no: a.late && b.late ? 'בשתי השיחות אחרים החליטו במקומכם.' : 'באחת השיחות מישהו אחר החליט במקומכם.' },
    { ok: proved(a, 0) && proved(b, 1), yes: `נשענתם על דברים שאפשר לבדוק: ${[...new Set([...both(a), ...both(b)])].map(name).join(', ')}.`, no: `${[a, b].map((x, i) => proved(x, i) || x.late ? '' : `בשיחה עם ${CALLS[i].who} ${x.proof.length ? `צירפתם את ${x.proof.map(name).join(' ואת ')}. ${SOURCES.find(s => s.id === x.proof[0]).says} מה שהיה מוכיח: ${CALLS[i].proof.map(name).join(', ')}` : 'לא צירפתם שום מקור'}.`).filter(Boolean).join(' ') || 'כשאחרים החליטו במקומכם, לא הייתה הוכחה.'}` },
    { ok: ca.cloud && ca.search, yes: 'החלוקה הראשונה כיסתה את מה שבאמת צריך: 35 לענן ו־55 לחיפוש.', no: `בחלוקה הראשונה ${missing(ca)}. באמת היה צריך 35 לענן ו־55 לחיפוש.` },
    { ok: cb.cloud && cb.search, yes: 'כשהמצב השתנה, מצאתם מה יכול לחכות: 15 ההזמנות של החודש הבא.', no: `כשנשארו 80 שבבים, ${missing(cb)}. 15 מהזמנות הענן יכלו לחכות לחודש הבא.` }];
  const n = signs.filter(x => x.ok).length;
  return { signs, n, level: n === 4 ? 'good' : a.late && b.late || n < 2 ? 'fail' : 'part', ca, cb };
}
export const name = id => SOURCES.find(s => s.id === id).name;
const missing = c => !c.cloud && !c.search ? 'היה חסר לשני הצדדים' : c.cloud ? 'היה חסר לחיפוש' : 'היה חסר לענן';

export function tomorrow(log, j) {
  const b = log.calls[1];
  if (log.calls.every(c => c.late)) return ['המנכ״ל החדש שתק. נשיא הענן החליט', 'עובדים בחיפוש: ״לא ידענו שהייתה בכלל החלטה״'];
  if (j.cb.cloud && j.cb.search) return ['החיפוש חזר לשנייה אחת. הענן קיים מה שהבטיח', `המחיר: דניאל מחכה חודש לשאר השבבים, ולקוחות שעוד לא חתמו הלכו למתחרה`];
  if (j.cb.cloud) return ['החיפוש עדיין איטי, והלחיצות ממשיכות לרדת', `קיבל ${b.split.search} שבבים, היה צריך 55. ״היה לי דוח על השולחן״, אומרת פרייה`];
  if (j.cb.search) return ['לקוח שלישי עזב את הענן: ״הבטיחו לנו להשבוע״', `הענן קיבל ${b.split.cloud} שבבים. 20 הזמנות היו חתומות להשבוע`];
  return ['גם הענן וגם החיפוש נתקעו באותו יום', `${b.split.cloud} לענן, ${b.split.search} לחיפוש, ולאף צד לא הספיק`];
}

export const CASE = {
  text: 'רכזת הספורט נכנסת למשרד של מנהלת בית הספר: ״כולם רוצים מגרש חדש. חייבים לאשר היום, אחרת נפסיד!״ יש זמן לשאלה אחת בלבד.',
  asks: [
    { q: 'כמה תלמידים משתמשים במגרש, ובאילו שעות?', kind: 'בודקת את הצורך. את התשובה אפשר למדוד.' },
    { q: 'מה בדיוק נפסיד אם נחליט מחר?', kind: 'בודקת את הלחץ. אם אין תשובה, יש זמן.' },
    { q: 'כמה את בטוחה שכולם רוצים?', kind: 'בודקת ביטחון. אפשר להיות בטוחים מאוד ולטעות, כמו דניאל.' },
    { q: 'מי עוד תומך ברעיון?', kind: 'בודקת תמיכה. הרבה אנשים יכולים לתמוך בלי לבדוק.' }]
};

// What this one game shows about how the player decided. About the decision, never about the person.
export function meaning(log, j) {
  const [time, proof, first, change] = j.signs.map(s => s.ok);
  if (time && proof && first && change) return ['ידעתם מה נכון, וגם איך אתם יודעים.', 'בפעם הבאה: מה עוד הייתם רוצים לבדוק, אם הייתה עוד דקה?'];
  if (!time) return ['המשכתם לחפש או להתלבט, ובינתיים מישהו אחר החליט.', 'בפעם הבאה: החליטו לפי מה שכבר ידוע, ואמרו מה עוד לא בדקתם.'];
  if (first && change) return ['המספרים שלכם היו נכונים. ההסבר היה חלש יותר מההחלטה.', 'אם דניאל ישאל ״על סמך מה?״, יהיה קשה להגן עליה. בפעם הבאה: לפני שנותנים הוראה, שואלים איזה מקור אומר בדיוק את המספר הזה.'];
  if (first) return ['הבנתם נכון את המצב. כשהוא השתנה, החלוקה לא השתנתה איתו כמו שצריך.', 'בפעם הבאה: כשמשהו משתנה, שואלים קודם מה חייב לקרות עכשיו ומה יכול לחכות.'];
  if (change) return ['ההתחלה פספסה, אבל תיקנתם כשהגיע מידע חדש.', 'בפעם הבאה: בודקים כמה כל צד באמת צריך, לא רק כמה ביקש.'];
  if (proof) return ['מצאתם ראיות טובות, אבל המספרים שנתתם לא הלכו אחריהן.', 'בפעם הבאה: מחפשים בראיה את המספר עצמו, ומחלקים לפיו.'];
  return ['החלטתם לפי מה שנאמר לכם, לפני שבדקתם.', 'בפעם הבאה: פותחים קודם את מה שאפשר לבדוק: לוח הנתונים, הדוח והנייר מהפח.'];
}
