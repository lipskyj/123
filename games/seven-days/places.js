// Johannesburg: four places where you can ask about a relative. In each one a person and one source to read. The places and the people are invented.
export const WHO = { shul: 'מוטי, הגבאי', office: 'אורנה, משרד הקהילה', sport: 'אייבי, מאמן הכדורסל', club: 'גבי, מדריך בתנועת הנוער' };
export const PLACES = {
  shul: { name: 'בית הכנסת', lat: -26.150, lon: 28.048, side: 'l' },
  office: { name: 'משרד הקהילה', lat: -26.139, lon: 28.082, side: 'l' },
  sport: { name: 'מרכז הספורט', lat: -26.160, lon: 28.113, side: 'r' },
  club: { name: 'מועדון תנועת הנוער', lat: -26.166, lon: 28.022, side: 'l' }
};
// what you know now. Each line opens the next door
export const FACT = { name: 'שם המשפחה היום: קיי.', abie: 'אייבי, חבר לכיתה של דני. מאמן במרכז הספורט.', golf: 'אייבי: יוצאים צפונה, המגדלים בגב. הרחוב של דני נגמר במגרש גולף קטן, משולש.', tali: 'טלי כועסת. סבא כתב שלוש פעמים, ואיש לא ענה.' };
// the memorial board: four men called Yosef. Every wrong one is ruled out by another paper in the box
export const PLATES = [
  { n: 'יוסף קפלן', b: 'קובנה, 1912', d: 'יוהנסבורג, 1958', no: 'האיש הזה נפטר ב-1958. אבל יוסף שלכם שלח גלויה ב-1961.' },
  { n: 'יוסף לוין', b: 'קובנה, 1923', d: 'יוהנסבורג, 2001', no: 'ב-1929 הוא היה בן שש. בתמונה, יוסף הוא הגבוה מכולם.' },
  { n: 'יוסף קיי', b: 'קובנה, 1913', d: 'יוהנסבורג, 1994', ok: true },
  { n: 'יוסף כהן', b: 'ריגה, 1913', d: 'יוהנסבורג, 1990', no: 'האיש הזה נולד בריגה. המשפחה שלכם מקובנה.' }
];
const J = 'יוהנסבורג';
// Dani's class of 1974: 24 children, 10 still in the city. Invented, in the proportion of the whole community
export const CLASS = [
  ['שרון', 'סידני'], ['מארק', 'תל אביב'], ['רות', J, 'עובדת בבית החולים'], ['פיליפ', 'לונדון'], ['הלן', 'טורונטו'], ['דני קיי', J, '', 1],
  ['ברוס', 'פרת׳'], ['אייבי', J, 'מאמן את דני בכדורסל', 2], ['לינדה', 'רעננה'], ['סטיב', J, 'רופא שיניים'], ['ג׳ודי', 'סידני'], ['נוימי', J, 'גננת'],
  ['אלן', 'סן דייגו'], ['גארי', J, 'עורך דין'], ['סוזן', 'לונדון'], ['ברברה', J, 'מורה לאנגלית'], ['לס', 'מלבורן'], ['קרול', 'ירושלים'],
  ['היימי', J, 'חנות ספרים'], ['רונלד', 'אטלנטה'], ['שילה', J, 'ציירת'], ['מרווין', 'סידני'], ['ג׳ניס', J, 'רואת חשבון'], ['ניל', 'תל אביב']
];
export const TREE = '<div class="hand tree"><p class="tt">השורשים שלי. טלי קיי</p><div class="kids"><b>סבא יוסף</b><b>חנה<i>?</i></b><b>לייב<i>?</i></b><b>מרים<i>?</i></b><b class="r">רבקה<i>חיפה</i></b></div><p>סבא כתב לרבקה שלוש פעמים.<br>היא לא ענתה אף פעם.</p></div>';
// what Abie says when you show him a paper
export const TRUST = { photo: 'ילדים על רציף. יפה. אבל איך אדע שזה קשור לדני?', card: '1961? עוד לא נולדתי. את הכתב הזה אני לא מכיר.', env: 'מעטפה סגורה. כל אחד יכול להביא כזאת.', hag: 'חצי דף מההגדה. יש כאלה בכל בית.' };
