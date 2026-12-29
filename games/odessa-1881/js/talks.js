// What people say on every day, wherever Yitzhak happens to find them. Words only: who, what, how it shows on them.
// A line: [who, text, body]. keep: Yitzhak may still think of it at night. A question: q (what he says), when (only if), a (the answer), then (what it changes).
// x: the state seen from here. x.f = things that happened, x.tr(k) = how much this person has come to trust him, x.knows(k) = knows that he is Jewish, x.met(k) = they have talked before
const f = (x, ...n) => n.forEach(k => { x.f[k] = 1; });
const kids = x => { f(x, 'kids'); x.bag.vow('kids', 'landlady', 'להביא את הילדים של לוין בשקט, ולא להכניס מקלות הביתה'); };
const soft = x => x.tr('nikolai') || x.used('nikolai', 'hist'), key = x => { f(x, 'hallOpen'); x.bag.gain('key'); x.bag.vow('hall', 'nikolai', 'לפתוח את האולם בלילה, רק למשפחות'); };
const lent = { q: 'נתתי את המפתח ללב.', when: x => x.f.keyLev, a: [['nikolai', 'ביקשתי ממך דבר אחד. …אם ימצאו פה מקלות, אותי ייקחו. לא אותו.', { mood: 'tense', look: 'down', near: -1, keep: 1 }]] };
const both = { q: 'ניקולאי מסכים לפצועים. מקלות נשארים בחוץ.', when: x => x.f.keyBoth && x.bag.owes('levKey'), a: [['lev', 'הספרן אמר את זה? …אז אני אשים לו מישהו ליד הדלת, שישמור גם עליו.', { mood: 'warm', look: 'you', near: 1, keep: 1 }]], then: x => { x.trust('lev'); x.bag.close('levKey', true); } };
const wounded = { q: 'לב מבקש את המפתח. למקלות, וגם לפצועים.', when: x => x.bag.owes('levKey') && !x.f.keyBoth, a: [['nikolai', 'מקלות לא ייכנסו לכאן. פצועים כן. תגיד לו שאני אמרתי: פצועים, ובלי לשאול של מי הם.', { mood: 'tense', look: 'you', near: 1, keep: 1 }]], then: x => f(x, 'keyBoth') };
export const TALKS = {
  boy: {
    0: { open: [['boy', 'חזרת? שאל, שאל. אני עומד פה כל היום ורואה את כולם.', { mood: 'warm' }]], asks: {
      where: { q: 'איפה כדאי לי להתחיל?', a: [['boy', 'באולם יש סטודנטים, ובשמונה אספה. בבית המרזח לב ומרק מתווכחים, ויש שם איכר אמיתי. בדואר מחכה לך מכתב. לכל מקום אתה לא תספיק.', { mood: 'neutral' }]] },
      new: { q: 'איך מדברים עם אנשים פה?', a: [['boy', 'תגיד משהו, ותסתכל על הפנים שלהם. הפנים עונות קודם.', { mood: 'confident' }]] } } },
    1: { open: [['boy', 'קייב! פרעות בקייב! עיתון!', { mood: 'tense', look: 'away' }], ['boy', '…יצחק. אתה לא צריך לשלם. קח.', { mood: 'uneasy' }]], gain: 'paper', asks: {
      many: { q: 'כמה עיתונים מכרת היום?', a: [['boy', 'שלוש מאות. ביום רגיל ארבעים. זה דבר מוזר, להיות שמח ממנו.', { mood: 'uneasy', look: 'down', keep: 1 }]] },
      leaf: { q: 'מה זה הדף הזה, אצלך בתיק?', a: x => x.f.leafAll ? [['boy', 'הדף של הסטודנטים. ״לכל מי שעובד את האדמה.״ זה חזר מאחד הכפרים. תראה, מישהו הוסיף בעיפרון: ״חוץ מהיהודים״.', { mood: 'uneasy', look: 'down', keep: 1 }]] : [['boy', 'הדף של הסטודנטים. ״אל העם הרוסי.״ על יהודים לא כתוב שם כלום. לא בעד ולא נגד.', { mood: 'neutral', look: 'down', keep: 1 }]] },
      where: { q: 'איפה כולם היום?', a: [['boy', 'הסטודנטים באולם. מרק עומד ליד האוניברסיטה ולא נכנס. לב בבית המרזח, מדבר בשקט. לב, בשקט!', { mood: 'uneasy' }]] } } },
    2: { open: [['boy', 'אמא שלי אומרת שהיום חוזרים הביתה לפני החושך.', { mood: 'uneasy' }]], asks: {
      paper: { q: 'נשאר לך עיתון עם הידיעה מקייב?', when: x => !x.bag.has('paper'), a: [['boy', 'נשארו שניים. קח אחד, ותראה אותו למי שלא מאמין.', { mood: 'neutral' }]], then: x => x.bag.gain('paper') },
      home: { q: 'ואתה גר רחוק?', a: [['boy', 'ליד הנמל. שם הם מתאספים.', { mood: 'uneasy', look: 'away' }]] },
      go: { q: 'לך הביתה עכשיו. את העיתונים תמכור מחר.', when: x => x.said('home'), a: [['boy', '…טוב. ואתה, תסתכל לאן אתה הולך. אל תרוץ. מי שרץ, רצים אחריו.', { mood: 'uneasy', look: 'you', keep: 1 }]] },
      where: { q: 'איפה כולם?', a: [['boy', 'לב ומרק בבית המרזח. ניקולאי סוגר את האולם מוקדם, בחמש וחצי. פיוטר ליד האוניברסיטה. והאיכר מבית המרזח יצא לרחוב.', { mood: 'neutral' }]] } } } },
  landlady: {
    0: { open: [['landlady', 'אה, יצחק. שכר הדירה, רובל וחצי. עד יום ראשון, אל תשכח.', { mood: 'neutral' }]], asks: {
      rent: { q: 'הנה שכר הדירה. רובל וחצי.', when: x => x.cash >= 150 && !x.f.rent0, a: [['landlady', 'כבר עכשיו? …טוב. ככה אני אוהבת. מי שמשלם בזמן, אני זוכרת.', { mood: 'warm', look: 'you' }]], then: x => { x.bag.pay(150); x.trust('landlady'); f(x, 'rent0'); }, thing: 'coins' },
      help: { q: 'לעזור לך עם הדליים?', a: [['landlady', 'תודה. אף דייר לא הציע לי את זה.', { mood: 'surprised', keep: 1 }]], then: x => x.trust('landlady') },
      levin: { q: 'מי גר פה למטה?', a: [['landlady', 'משפחת לוין. חנות נעליים, שלושה ילדים. אנשים שקטים. …יהודים, כמוך.', { mood: 'neutral' }]] },
      alone: { q: 'את גרה כאן לבד?', a: [['landlady', 'בעלי היה מלח. הים לקח אותו. הבית הזה הוא מה שנשאר לי.', { mood: 'uneasy', look: 'down' }]], then: x => x.trust('landlady') } } },
    1: { open: x => [...(x.f.rent0 ? [] : [['landlady', 'חיכיתי לשכר הדירה, יצחק. חודש שלם. …נו, לא עכשיו.', { mood: 'annoyed', look: 'you' }]]), ['landlady', 'שמעת מה קורה בקייב? בשוק לא מדברים על שום דבר אחר.', { mood: 'uneasy' }]], asks: {
      rent: { q: 'הנה שכר הדירה. רובל וחצי.', when: x => x.cash >= 150 && !x.f.rent1, a: [['landlady', 'גם עכשיו, כשכולם שומרים כל קופיקה. אתה בחור הגון.', { mood: 'warm', look: 'you' }]], then: x => { x.bag.pay(150); x.trust('landlady'); f(x, 'rent1'); }, thing: 'coins' },
      market: { q: 'ומה אומרים בשוק?', a: [['landlady', 'שמגיע להם. …לא אני אמרתי. אני רק שומעת.', { mood: 'uneasy', look: 'away', keep: 1 }]] },
      here: { q: 'ואם זה יגיע לכאן?', a: x => [['landlady', 'אני אשים איקונות בחלונות. כולם ישימו. שיראו שפה גרים נוצרים.', { mood: 'uneasy', look: 'down' }]] },
      kids: { q: 'את יכולה לקחת אלייך את הילדים של לוין, ללילה אחד?', when: x => x.said('here'), a: x => x.tr('landlady') ? [['landlady', '…שלושה ילדים, על הרצפה. טוב. ללילה אחד. ואתה לא מספר לאף אחד.', { mood: 'uneasy', look: 'you', near: 1, keep: 1 }]] : [['landlady', 'ואם ישברו לי את הדלת? אני אישה לבד. …תן לי לחשוב.', { mood: 'uneasy', look: 'away', near: -1 }]], then: x => x.tr('landlady') ? kids(x) : x.trust('landlady') },
      help: { q: 'לעזור לך עם הסלים?', when: x => !x.f.landladyHelp, a: [['landlady', 'תודה. תיזהר, יש שם ביצים.', { mood: 'warm' }]], then: x => { x.trust('landlady'); f(x, 'landladyHelp'); } } } },
    2: { open: [['landlady', 'תסגור את התריסים. אומרים שזה יהיה הלילה.', { mood: 'uneasy' }]], asks: {
      kids: { q: 'הילדים של לוין למטה.', when: x => !x.f.kids && !x.f.noKids, a: x => x.tr('landlady') ? [['landlady', 'תביא אותם. מהר, מהכניסה האחורית. ושלא ירעישו.', { mood: 'tense', look: 'you', near: 1, keep: 1 }]] : [['landlady', '…אני לא יכולה, יצחק. אני מצטערת. אני לא יכולה.', { mood: 'uneasy', look: 'down', near: -1, keep: 1 }]], then: x => x.tr('landlady') && kids(x) },
      kids2: { q: 'הילדים כבר אצלך?', when: x => x.f.kids, a: [['landlady', 'במטבח. הקטן שאל אם זה פורים. אמרתי שכן.', { mood: 'uneasy', look: 'down', keep: 1 }]] } } },
    3: { asks: {
      aid: { q: 'חמישים קופיות, בשביל משפחת לוין.', when: x => x.cash >= 50, a: [['landlady', 'אני אגיד לו שזה מכל הבית. ממך הוא לא ייקח. …גם אני אשים משהו.', { mood: 'warm', look: 'you', keep: 1 }]], then: x => { x.bag.pay(50); f(x, 'aid'); }, thing: 'coins' },
      after: { q: 'מה עם משפחת לוין?', a: x => x.f.kids ? [['landlady', 'הילדים ישנו אצלי במטבח. בבוקר אבא שלהם בכה לי במדרגות. לא ידעתי לאן להסתכל.', { mood: 'uneasy', look: 'down' }]] : [['landlady', 'שמעתי אותו דופק בדלת, בלילה. לא ירדתי. אני שומעת את זה עד עכשיו.', { mood: 'uneasy', look: 'down' }]] } } } },
  nikolai: {
    1: { open: x => [['nikolai', x.f.drop === 'denied' && !x.f.gotBack ? 'יצחק. לקחתי משהו מהמדף של סרגיי. חשבתי שאולי מישהו עוד ישאל עליו.' : x.met('nikolai') ? 'יצחק. שב. קראתי את הידיעה מקייב שלוש פעמים.' : 'אם באת בשביל העיתון, הוא אצלי. קראתי אותו שלוש פעמים. אני ניקולאי.', { mood: 'uneasy' }]], asks: {
      lost: { q: 'זה היה שלי. אמרתי שלא, וזה היה שלי.', when: x => x.f.drop === 'denied' && !x.f.gotBack, a: [['nikolai', 'ידעתי. קח. שמרתי את זה עטוף בנייר, מתחת לדלפק.', { mood: 'warm', look: 'you', near: 1, keep: 1 }]], then: x => { x.learn('nikolai'); x.trust('nikolai'); f(x, 'gotBack'); x.bag.gain(x.take); }, thing: x => x.take },
      wounded, lent,
      paper: { q: 'מה כתוב שם?', a: [['nikolai', '״אי־סדרים״. ככה הם קוראים לזה. ובעמוד השני, על המשפט ממרץ. שישה נאשמים. ביניהם אישה יהודייה, גסיה הלפמן.', { mood: 'neutral', look: 'down' }]], card: 'trial' },
      here: { q: 'ואם זה יגיע לאודסה?', a: x => x.tr('nikolai') || x.used('nikolai', 'hist') ? [['nikolai', 'לאולם יש דלת כבדה, ומפתח אחד. הוא אצלי. …אני לא מבטיח כלום. רק אומר איפה הוא.', { mood: 'uneasy', look: 'down', keep: 1 }]] : [['nikolai', 'לכאן? אודסה היא עיר של אנשים שקוראים.', { mood: 'polite', look: 'away', keep: 1 }]] },
      book: { q: 'אני ממשיך לקרוא על 1812. לא ידעתי שהיו גם יהודים שעזרו אז לצבא.', when: x => x.used('nikolai', 'hist'), a: [['nikolai', 'גם אני לא. איפה זה כתוב? …אני באמת שואל.', { mood: 'surprised', look: 'you' }]], then: x => x.trust('nikolai') },
      open: { q: 'תפתח את האולם בלילה, למי שיצטרך?', when: x => x.said('here'), a: x => soft(x) ? [['nikolai', 'אתה מבקש ממני לעבור על התקנון. …יש מפתח אחד. קח. אתה תפתח, ואני אבוא אחריך.', { mood: 'tense', look: 'you', near: 1, keep: 1 }], ['nikolai', 'רק למשפחות, יצחק. בלי מקלות. תבטיח לי.', { mood: 'tense', look: 'you' }]] : [['nikolai', 'זה אולם קריאה. לא מקלט. אני מצטער, יש תקנון.', { mood: 'polite', look: 'away', near: -1, keep: 1 }]], then: x => soft(x) && key(x) } } },
    2: { open: [['nikolai', 'אני סוגר מוקדם היום. כל הרחוב סוגר.', { mood: 'uneasy' }]], asks: {
      wounded, lent,
      key: { q: 'אנשים יצטרכו הלילה דלת כבדה. תן לי את המפתח.', when: x => !x.f.hallOpen, a: x => soft(x) ? [['nikolai', '…קח. יש רק אחד. רק למשפחות, בלי מקלות. ואם לא תבוא, הדלת תישאר נעולה. אתה מבין?', { mood: 'tense', look: 'you', near: 1, keep: 1 }]] : [['nikolai', 'איזה מפתח? לך הביתה, יצחק. בבקשה.', { mood: 'uneasy', look: 'down' }]], then: x => soft(x) && key(x) },
      ret: { q: 'אני לא יודע אם אוכל לבוא הלילה. קח את המפתח, ותפתח אתה.', when: x => x.bag.has('key') && x.f.hallOpen, a: [['nikolai', 'אני? לבד? …שב רגע. תן לי לנשום.', { mood: 'surprised', look: 'down', near: -1 }], ['nikolai', 'טוב. שלוש דפיקות, ואני פותח. טוב שאמרת לי, ולא סתם לא באת.', { mood: 'tense', look: 'you', near: 1, keep: 1 }]], then: x => { f(x, 'keyBack'); x.bag.lose('key', 'nikolai'); x.bag.close('hall', true); }, thing: 'key' },
      fear: { q: 'ממה אתה מפחד?', a: [['nikolai', 'שמחר אגלה מי מהאנשים שאני אומר להם שלום היה שם.', { mood: 'uneasy', look: 'down', keep: 1 }]], then: x => x.trust('nikolai') } } },
    3: { open: x => [['nikolai', x.f.sheltered ? 'שתים־עשרה נפשות ישנו כאן, בין הספרים. אף ספר לא חסר.' : x.f.keyLev ? 'פתחתי בבוקר ומצאתי דם על הרצפה, ושלושה מקלות מאחורי ארון הספרים. הבטחת לי, יצחק.' : x.f.hallOpen ? 'משפחה אחת עמדה ליד הדלת הנעולה. חיכינו שעה. המפתח היה אצלך.' : 'האולם שלם. אפילו שמשה אחת לא נשברה. זה כל מה ששמרתי עליו.', { mood: 'uneasy', look: 'down', keep: 1 }]], asks: {
      paper: { q: 'הגיעו עיתונים?', a: [['nikolai', 'על השולחן שליד הלוח. קח. תקרא לאט, יש שם תאריכים.', { mood: 'neutral' }]] },
      why: { q: 'אתה קורא היסטוריה. למה זה קרה?', a: [['nikolai', 'שאל אותי בעוד מאה שנה. עכשיו יש לי רק שמועות. תאסוף דברים שמישהו ראה.', { mood: 'neutral', look: 'you' }]] } } } },
  pyotr: {
    1: { open: x => x.knows('pyotr') ? [['pyotr', 'יצחק. שמעתי על קייב. …אני לא יודע מה להגיד לך.', { mood: 'uneasy', look: 'down' }]] : [['pyotr', x.met('pyotr') ? 'אחי! שמעת על קייב? העם מתעורר!' : 'שמעת על קייב? אני פיוטר. בוא, מדברים על זה. העם מתעורר!', { mood: 'confident' }], ['pyotr', '…למה אתה מסתכל עליי ככה?', { mood: 'surprised' }]], asks: {
      tell: { q: 'כי אני יהודי, ובקייב שרפו בתים של יהודים.', when: x => !x.knows('pyotr'), a: [['pyotr', 'אתה? …ואני אמרתי לך את זה בפנים.', { mood: 'surprised', look: 'down', near: -1 }], ['pyotr', 'אני לא יודע על מה בדיוק אני מתנצל. אבל אני מצטער.', { mood: 'uneasy', look: 'you', near: 0, keep: 1 }]], then: x => { x.learn('pyotr'); x.trust('pyotr'); } },
      wake: { q: 'זה ״מתעורר״? הם בוזזים חנויות.', when: x => !x.knows('pyotr'), a: [['pyotr', 'כל מהפכה מתחילה בכאב. …אתה מדבר כאילו זה הבית שלך.', { mood: 'uneasy', look: 'you', keep: 1 }]] },
      here: { q: 'ואם זה יגיע לאודסה?', a: x => x.knows('pyotr') ? [['pyotr', 'אז אבוא אליך. …אני אשתדל לבוא.', { mood: 'uneasy', look: 'you', keep: 1 }]] : [['pyotr', 'אז נעמוד עם העם. איפה עוד נעמוד?', { mood: 'confident', keep: 1 }]] },
      listen: { q: 'מה ראית בכפר שלך, כשהייתם רעבים?', a: [['pyotr', 'אבא שלי, הכומר, חילק את הלחם שלנו. ואחר כך אמרו שהוא מחביא עוד.', { mood: 'uneasy', look: 'down', keep: 1 }]], then: x => x.trust('pyotr') },
      stand: { q: 'לב אוסף אנשים לשמור על הרחוב. תבוא לעמוד איתנו?', when: x => x.f.need && x.knows('pyotr'), a: x => x.tr('pyotr') ? [['pyotr', '…כן. תגיד ללב שאני בא.', { mood: 'tense', look: 'you', near: 1, keep: 1 }]] : [['pyotr', 'תן לי לחשוב על זה. באמת לחשוב.', { mood: 'uneasy', look: 'away' }]], then: x => x.tr('pyotr') && f(x, 'pyStand') } } },
    2: { open: [['pyotr', 'אנשים מתאספים ליד הנמל. ראיתי בקבוקים.', { mood: 'uneasy' }]], asks: {
      talk: { q: 'דבר איתם. אותך הם ישמעו.', a: [['pyotr', 'אותי? הם לא קוראים את הדפים שלי, יצחק. אף אחד מהם לא ידע מי אני.', { mood: 'uneasy', look: 'down', keep: 1 }]] },
      tell: { q: 'אני צריך שתדע משהו. אני יהודי.', when: x => !x.knows('pyotr'), a: x => !x.met('pyotr') ? [['pyotr', '…ואתה אומר את זה ברחוב, היום, לאדם שאתה לא מכיר. בוא, תעמוד לידי.', { mood: 'surprised', look: 'you', near: 1, keep: 1 }]] : [['pyotr', '…והיום אתה אומר לי. דווקא היום. למה לא קודם?', { mood: 'surprised', look: 'you' }], ['pyotr', 'לא. אל תענה. אני יודע למה.', { mood: 'uneasy', look: 'down', keep: 1 }]], then: x => { x.learn('pyotr'); x.trust('pyotr'); } },
      stand: { q: 'אתה בא הלילה, לעמוד עם לב?', when: x => x.f.pyStand || x.f.need && x.knows('pyotr'), a: x => x.f.pyStand || x.tr('pyotr') ? [['pyotr', 'אני בא. הידיים שלי רועדות, אבל אני בא.', { mood: 'tense', look: 'you' }]] : [['pyotr', 'אני… לא יודע. אל תחכו לי.', { mood: 'uneasy', look: 'down', near: -1, keep: 1 }]], then: x => (x.f.pyStand || x.tr('pyotr')) && f(x, 'pyStand') },
      sleep: { q: 'אפשר לישון אצלך הלילה?', a: x => x.knows('pyotr') ? [['pyotr', 'יש לי חדר אחד, ושותף שלא שואל שאלות. בוא.', { mood: 'warm', look: 'you' }]] : [['pyotr', 'אצלי? למה, קרה משהו לחדר שלך?', { mood: 'surprised' }]], then: x => x.knows('pyotr') && f(x, 'pyHome') } } },
    3: { asks: {
      stood: { q: 'הבטחת לעמוד עם לב.', when: x => x.f.pyStand, a: x => x.f.night === 'guard' ? [['pyotr', 'ועמדתי. אותי השוטר שחרר אחרי שעה. אתכם לא. …את זה אני לא מצליח להסביר לעצמי.', { mood: 'uneasy', look: 'down' }]] : [['pyotr', 'עמדתי שם. חיפשתי אותך. אותי השוטר שחרר אחרי שעה, ואת לב לא.', { mood: 'uneasy', look: 'you' }]] } } } },
  sergei: {
    1: { open: x => [['sergei', x.met('sergei') ? 'שוב אתה.' : 'מי אתה, ומה אתה עושה פה?', { mood: 'annoyed' }]], asks: {
      glad: { q: 'אתה שמח על מה שקרה בקייב?', a: [['sergei', 'על שוד? אני לא גנב. …אבל אני גם לא אבכה.', { mood: 'tense', look: 'away', keep: 1 }]] },
      what: { q: 'מה עשיתי לך?', when: x => x.knows('sergei'), a: [['sergei', 'אתה? כלום. בגלל זה קשה לי איתך.', { mood: 'uneasy', look: 'away', keep: 1 }]], then: x => x.trust('sergei') },
      mine: { q: 'ואם יבואו אליי הביתה?', when: x => x.said('glad'), a: [['sergei', '…אז תסגור את הדלת. מה אתה רוצה שאגיד לך?', { mood: 'tense', look: 'down' }]], then: x => x.trust('sergei') } } },
    2: { open: [['sergei', 'לך הביתה. הלילה לא יהיה טוב ברחוב.', { mood: 'tense' }]], asks: {
      warn: { q: 'אתה מזהיר אותי, או מאיים עליי?', a: [['sergei', 'אני אומר לך ללכת הביתה. תבין את זה איך שאתה רוצה.', { mood: 'tense', look: 'away', keep: 1 }]] },
      you: { q: 'ואתה תהיה שם?', a: [['sergei', 'אני אהיה בבית, עם הווילון סגור. …גם זה משהו.', { mood: 'uneasy', look: 'down', keep: 1 }]] } } },
    3: { open: [['sergei', 'ראיתי את החנות של לוין. דרך הווילון.', { mood: 'uneasy', look: 'down' }]], asks: {
      saw: { q: 'מה בדיוק ראית?', a: [['sergei', 'הם לקחו נעליים. לא צעקו על הצאר ולא על הכנסייה. מדדו אותן, על המדרכה.', { mood: 'uneasy', look: 'away', keep: 1 }]], card: 'shoes' },
      down: { q: 'ולא ירדת.', a: [['sergei', 'לא ירדתי. …ומה, החברים שלך מהאולם ירדו?', { mood: 'tense', look: 'you' }]] } } } },
  lev: {
    1: { open: [['lev', 'אני כבר לא מדבר על כפרים. תראה מה עושים בקייב.', { mood: 'tense' }]], asks: {
      do: { q: 'ומה אתם עושים?', a: [['lev', 'שומרים. נהיה אולי חמישים איש, רובם סטודנטים. מקלות, לא סכינים.', { mood: 'confident' }]], then: x => f(x, 'guardKnown') },
      fund: { q: 'הנה חמישים קופיות, לתחבושות.', when: x => x.said('do') && x.cash >= 50 && !x.f.fund, a: [['lev', 'זה שכר הדירה שלך, לא? …תודה. אני רושם. נחזיר לך.', { mood: 'surprised', look: 'you', near: 1 }]], then: x => { x.bag.pay(50); x.trust('lev'); f(x, 'fund'); }, thing: 'coins' },
      both, wait: { q: 'אולי עדיף לחכות לשוטרים?', when: x => x.said('do'), a: [['lev', 'בקייב חיכו לשוטרים.', { mood: 'tense', look: 'you', keep: 1 }]] },
      need: { q: 'מה חסר לכם?', when: x => x.said('do'), a: [['lev', 'מישהו שהוא לא יהודי. שהשוטרים יראו אותו ויחשבו פעמיים. אתה מכיר אנשים באולם, לא?', { mood: 'neutral', look: 'you' }]], then: x => f(x, 'need') },
      told: { q: 'פיוטר בא לעמוד איתנו.', when: x => x.f.pyStand, a: [['lev', 'פיוטר? ״העם״ עצמו? …טוב. טוב מאוד.', { mood: 'warm' }]] },
      who: { q: 'מי עומד מאחורי זה, לדעתך?', a: [['lev', 'מישהו למעלה. דבר כזה לא קורה לבד.', { mood: 'tense', keep: 1 }]] } } },
    2: { by: 'mark', open: [['lev', 'בשבע יוצאים. אתה איתנו?', { mood: 'tense' }], ['mark', 'הוא שואל את כולם. גם אותי הוא שאל.', { mood: 'uneasy', look: 'other' }]], asks: {
      both, yes: { q: 'אני בא. אני מבטיח.', when: x => !x.said('no'), a: [['lev', 'ידעתי. קח מקל מהפינה, ליד החבית. בשבע, אל תאחר.', { mood: 'warm' }]], then: x => { f(x, 'guardKnown', 'club'); x.bag.vow('guard', 'lev', 'לעמוד איתו ברחוב, בשבע', [2, 1140]); x.bag.show(); } },
      no: { q: 'אני צריך להיות במקום אחר הלילה.', when: x => !x.said('yes'), a: [['lev', 'אני לא כועס. כל אחד צריך להיות איפשהו הלילה.', { mood: 'neutral', look: 'down', keep: 1 }]], then: x => f(x, 'guardKnown') },
      fear: { q: 'אתה מפחד?', a: [['lev', 'כן.', { mood: 'uneasy', look: 'down' }], ['mark', 'הוא לא ישן שלושה ימים. ואני יודע, כי גם אני לא.', { mood: 'uneasy', look: 'other', keep: 1 }]] },
      told: { q: 'פיוטר בא לעמוד איתכם.', when: x => x.f.pyStand, a: [['lev', 'אז נהיה חמישים ואחד.', { mood: 'warm' }]] } } },
    3: { asks: {} } },
  mark: {
    1: { open: [['mark', 'בשער שאלו אותי: ״אתה מהם או מאיתנו?״ עוד לא החלטתי מה לענות.', { mood: 'uneasy', keep: 1 }]], asks: {
      priest: { q: 'היית אצל הכומר?', a: [['mark', 'הייתי ליד הדלת. הוא שאל אם אני מאמין. על זה לא חשבתי שישאלו.', { mood: 'uneasy', look: 'down', keep: 1 }]] },
      father: { q: 'כתבת לאבא?', a: [['mark', 'התחלתי. ״אבא יקר״. זה כל המכתב, בינתיים.', { mood: 'uneasy', look: 'away' }]], then: x => x.trust('mark') },
      lev: { q: 'לב אוסף אנשים לשמירה.', when: x => x.f.guardKnown, a: [['mark', 'והוא שלח אותך לשאול אותי? …תגיד לו שאני יודע לזרוק אבן.', { mood: 'neutral', look: 'you' }]], then: x => f(x, 'markStand') } } },
    3: { open: [['mark', 'כתבתי לאבא. סוף סוף.', { mood: 'neutral' }]], asks: {
      what: { q: 'ומה כתבת לו?', a: [['mark', 'שאני חי. ושעוד לא החלטתי כלום. יצא מכתב ארוך.', { mood: 'warm' }]] },
      paper: { q: 'הנייר של הכומר היה עוזר לך, בלילה ההוא?', a: [['mark', 'אף אחד לא ביקש לראות נייר. ראו שם על שלט, ושברו.', { mood: 'uneasy', look: 'down', keep: 1 }]] } } } },
  stepan: {
    1: { open: x => [['stepan', x.t.heard.length ? 'הנה הבחור עם השאלות.' : 'תתחמם, בחור. אני סטפן.', { mood: 'neutral' }]], asks: {
      kiev: { q: 'שמעת על קייב?', a: [['stepan', 'עגלון שבא משם סיפר. תלו שם נייר: הצאר נתן לעם את הרכוש של היהודים. אני לא יודע לקרוא. ככה אמרו לי.', { mood: 'neutral', keep: 1 }]], card: 'sheet' },
      true: { q: 'קראתי את כל העיתונים. אין צו כזה.', when: x => x.said('kiev') && !x.f.stepOut, a: x => x.tr('stepan') ? [['stepan', 'אין? …אז למה העגלון היה כל כך בטוח?', { mood: 'surprised', look: 'you', keep: 1 }]] : [['stepan', 'אתה אומר. גם העגלון אמר. לו לפחות היה ביד נייר.', { mood: 'neutral', look: 'away' }]], then: x => { if (x.tr('stepan')) { f(x, 'stepOut'); x.trust('stepan'); } } },
      fool: { q: 'רק טיפש מאמין לדבר כזה.', when: x => x.said('kiev') && !x.f.stepOut, a: [['stepan', 'אז אני טיפש. לך, תדבר עם החכמים.', { mood: 'annoyed', look: 'away', near: -1 }]], then: x => f(x, 'stepHurt') },
      call: { q: 'ואם יקראו לך לבוא לקחת?', a: x => x.f.stepOut ? [['stepan', 'אני באתי לעבוד, לא לקחת.', { mood: 'confident', look: 'you', keep: 1 }]] : [['stepan', 'אם כולם הולכים… אדם לא נשאר לבד מול כולם.', { mood: 'uneasy', look: 'down', keep: 1 }]] },
      village: { q: 'ספר לי על הכפר שלך.', when: x => x.t.heard.length < 2, a: [['stepan', 'בוא נשב. יש לי זמן.', { mood: 'warm' }]], jump: 'stove' } } },
    2: { open: x => [['stepan', x.f.stepOut ? 'קוראים לכולנו לנמל. אני הולך לישון.' : 'קוראים לכולנו לנמל. אומרים שמחלקים שם דברים.', { mood: 'uneasy' }]], asks: {
      true: { q: 'אף אחד לא מחלק כלום. הצאר לא נתן שום צו. קראתי.', when: x => !x.f.stepOut, a: x => !x.f.stepHurt && !x.tr('stepan') ? [['stepan', 'כולם אומרים לי משהו. תראה לי את זה כתוב. אפילו שאני לא יודע לקרוא.', { mood: 'uneasy', look: 'you', keep: 1 }]] : x.f.stepHurt ? [['stepan', 'אתה אמרת שאני טיפש. עכשיו אתה רוצה שאאמין לך?', { mood: 'annoyed', look: 'away', keep: 1 }]] : [['stepan', 'אתה בטוח? בכל העיתונים? …הם אמרו לי שכתוב.', { mood: 'surprised', look: 'you' }], ['stepan', 'אז אני חוזר לחדר. תודה שאמרת.', { mood: 'neutral', look: 'down', keep: 1 }]], then: x => !x.f.stepHurt && x.tr('stepan') && f(x, 'stepOut') },
      sorry: { q: 'אמרתי לך דבר לא יפה. סליחה.', when: x => x.f.stepHurt, a: [['stepan', '…לא הרבה אנשים אומרים לי סליחה.', { mood: 'surprised', look: 'you' }]], then: x => { x.f.stepHurt = 0; x.unsay('true'); } },
      stay: { q: 'אל תלך לשם.', a: x => x.f.stepOut ? [['stepan', 'אמרתי לך. אני לא הולך.', { mood: 'neutral' }]] : [['stepan', 'אני רק הולך לראות.', { mood: 'uneasy', look: 'away', keep: 1 }]] } } },
    3: { open: x => x.f.stepOut ? [['stepan', 'לא הלכתי. שניים מהחדר שלי הלכו, וחזרו עם מגפיים.', { mood: 'uneasy' }]] : [['stepan', 'הלכתי רק לראות. מישהו שם לי חבילה ביד. לא ידעתי מה לעשות איתה.', { mood: 'uneasy', look: 'down' }]], asks: {
      why: { q: x => x.f.stepOut ? 'והם אמרו למה?' : 'ולמה לקחת?', a: x => x.f.stepOut ? [['stepan', '״כולם לקחו.״ זה מה שאמרו. אחד מהם לא ישן מאז.', { mood: 'uneasy', look: 'down', keep: 1 }]] : [['stepan', 'כולם לקחו. …זה לא נשמע טוב, כשאומרים את זה ביום.', { mood: 'uneasy', look: 'down', keep: 1 }]], card: 'boots' },
      back: { q: 'תחזיר את זה.', when: x => !x.f.stepOut && x.said('why'), a: [['stepan', 'למי? אני לא יודע של מי זה.', { mood: 'surprised' }], ['stepan', '…אני אניח את זה ליד החנות, בלילה. אל תסתכל עליי.', { mood: 'uneasy', look: 'away' }]], then: x => f(x, 'gaveBack') } } } } };
// where people stand on the street, and who is behind which door
const S = { boy: 0, lev: .3 };
export function where(day, m) { const h = { pyotr: [-1.35, -.5, .5], nikolai: [.35, -2.7, .15], sergei: [3.35, -1.55, -.75] }, only = (o, ...k) => Object.fromEntries(k.map(n => [n, o[n]])), t = { lev: [.45, -1.62, .35], mark: [1.5, -1.6, -.3], stepan: [2.55, -3.45, -.55] }, r = { landlady: [-.85, 1.0, 1.9], boy: [-.55, -2.1, .5] };
  return [{ street: { boy: [4.6, -3.7, -.3] }, hall: h, tavern: t, room: only(r, 'landlady') },
    { street: { boy: [17.6, -3.7, -.3], ...(m < 1080 ? { landlady: [37.2, -3.7, .3] } : {}), ...(m < 1140 ? { mark: [-12.6, -3.7, .2] } : {}) }, hall: h, tavern: m < 1140 ? only(t, 'lev', 'stepan') : t, room: m < 1080 ? {} : only(r, 'landlady') },
    { street: { ...(m < 1080 ? { boy: [11.2, -3.7, .2] } : {}), pyotr: [-12.6, -3.7, .2], sergei: [5, -3.7, -.2], stepan: [22.4, -3.7, .2] }, hall: only(h, 'nikolai'), tavern: only(t, 'lev', 'mark'), room: only(r, 'landlady') },
    { street: { sergei: [5, -3.7, -.2], mark: [11.2, -3.7, .2] }, hall: only(h, 'pyotr', 'nikolai'), tavern: only(t, 'lev', 'stepan'), room: r }][day]; }
// hours: [opens, closes] for each day
export const HOURS = { hall: [[1020, 1300], [840, 1260], [600, 1050], [480, 1200]], post: [[480, 1140], [480, 1140], [480, 1020], [480, 1140]], tavern: [[960, 1440], [900, 1440], [840, 1440], [540, 1440]], room: [[0, 1440], [0, 1440], [0, 1440], [0, 1440]] };
export const DAYS = [{ name: 'יום חמישי, 26 במרץ 1881', from: 1050, to: 1380, x: 7 }, { name: 'יום שני, 27 באפריל', from: 960, to: 1260, x: 39 }, { name: 'יום ראשון, 3 במאי', from: 840, to: 1140, x: 39 }, { name: 'יום שישי, 8 במאי', from: 540, to: 960, x: 39 }];
export const MAMA = ['יצחק שלי, אבא אומר שאודסה גדולה מדי לבחור אחד. אני אומרת שאתה כבר לא ילד. הנעליים לא לוחצות? הקונה היה פה שוב. תכתוב לי עם מי אתה מדבר שם. אמא', 'יצחק שלי, גם אצלנו מדברים על קייב. דוד משה כתב משם. אני מצרפת לך את הדף שלו. חנה שואלת אם מצאת כבר תשובה בשבילה. אתה לא חייב להיות אמיץ. אמא', '', 'יצחק שלי, בבלטה שקט, בינתיים. אבא יושב כל לילה ליד הדלת. הקונה רוצה תשובה עד שבועות. אבל קודם תכתוב שאתה חי. אמא'];
