// One light = 100,000 people. Sources are listed at the end of the file and shown in the game.
const ISO = { IL:376, US:840, FR:250, CA:124, GB:826, AR:32, DE:276, RU:643, AU:36, BR:76, ZA:710, HU:348, MX:484, NL:528, UA:804, BE:56, IT:380, CH:756, UY:858, CL:152, TR:792, SE:752, ES:724, AT:40, PA:591, IR:364, RO:642, MA:504, DZ:12, IQ:368, EG:818, TN:788, PL:616, BG:100, ET:231, YE:887, CZ:203, IN:356, LY:434, SY:760, BY:112, LT:440, LV:428, GR:300, RS:688, AZ:31, DK:208, NZ:554, GE:268 };
const w = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [ISO[k], v]));
export { ISO };
export const WORLDS = {
  2026: { total: 158, lights: w({ IL:72, US:63, FR:4, CA:4, GB:3, AR:2, DE:1, RU:1, AU:1, BR:1 }),
    small: w({ ZA:1, HU:1, MX:1, NL:1, UA:1, BE:1 }),
    sparks: ['IT','CH','UY','CL','TR','SE','ES','AT','PA','IR','RO','AZ','DK','NZ','MA','IN','PL','GR','ET','TN'].map(k => ISO[k]) },
  1948: { total: 114, lights: w({ US:50, RU:9, UA:9, BY:2, IL:8, RO:4, AR:4, GB:3, MA:3, FR:2, CA:2, HU:2, DE:2, DZ:1, BR:1, ZA:1, PL:1, IQ:1, TR:1, EG:1, TN:1 }),
    small: w({ BG:1, IT:1, IR:1, ET:1, YE:1, CZ:1 }), sparks: ['BE','AU','UY','IN','LY','NL','MX','CH','SY','CL','SE'].map(k => ISO[k]) },
  1939: { total: 166, lights: w({ US:48, PL:33, UA:15, RU:11, BY:4, RO:8, IL:4, HU:4, CZ:3, GB:3, FR:3, AR:3, CA:2, DE:2, NL:2, MA:2, LT:1, LV:1, BE:1, GR:1, RS:1, AT:1, BR:1, DZ:1, EG:1, TN:1, ZA:1, IQ:1 }),
    small: w({ BG:1, IT:1, TR:1, IR:1, YE:1, IN:1, MX:1 }), sparks: [] },
  // what is still lit in Europe in 1945-46; the rest of the world stays as in 1939
  1945: { total: 110, keep: w({ PL:1, UA:12, RU:11, BY:3, RO:3, HU:2, CZ:1, GB:3, FR:2, DE:1, NL:0, LT:0, LV:0, BE:0, GR:0, RS:0, AT:0, BG:1, IT:1, TR:0 }) }
};
export const USSR = ['RU','UA','BY','LT','LV'].map(k => ISO[k]);
// where a pile stands inside a big country
export const ANCHOR = { [ISO.US]:[-81,40], [ISO.CA]:[-90,53], [ISO.RU]:[42,57], [ISO.GB]:[-1.4,52.8], [ISO.IL]:[34.9,31.5], [ISO.BR]:[-47,-20], [ISO.AU]:[146,-34], [ISO.AR]:[-61,-35], [ISO.ZA]:[27,-27.5], [ISO.UA]:[31.5,49.3], [ISO.DZ]:[2.5,35], [ISO.EG]:[30.8,29.5], [ISO.IN]:[73.5,19.5], [ISO.MX]:[-99,19.8] };
export const ROADS = {
  [ISO.MA]: { to:{ [ISO.IL]:2, [ISO.FR]:1 }, main:ISO.IL, year:'1948–1973', when:'1948–1973', text:'פחד, מתיחות אחרי כל מלחמה ותקווה לחיים בישראל. גם כשמרוקו אסרה לעלות, בסוף שנות ה-50, יהודים המשיכו לצאת בחשאי. רובם הגיעו לישראל, ואחרים לצרפת ולקנדה. היום חיים במרוקו כ-2,000 יהודים.' },
  [ISO.IQ]: { to:{ [ISO.IL]:1 }, main:ISO.IL, year:'1951', when:'1950–1951', text:'אחרי שנים של רדיפה, עיראק הרשתה ליהודים לצאת רק אם יוותרו על האזרחות, ואחר כך הקפיאה את רכושם. כ-120,000 הוטסו לישראל, עם 30 ק״ג מטען ו-140 דולר לאדם.', doubt:'בשנתון של 1948 רשומים בעיראק 90,000 יהודים. מקורות אחרים מדברים על 135,000. גם מספר הוא הערכה של מישהו.' },
  [ISO.RO]: { to:{ [ISO.IL]:3 }, main:ISO.IL, year:'1948–1989', when:'1948–1989', text:'השלטון הקומוניסטי לא נתן לצאת חופשי. לאורך השנים ישראל שילמה לו עבור אישורי יציאה, אלפי דולרים לאדם. כ-276,000 יהודים הגיעו מרומניה לישראל. אחרים עברו לארצות אחרות, או נשארו.' },
  [ISO.RU]: { to:{ [ISO.IL]:10, [ISO.US]:3, [ISO.DE]:2 }, main:ISO.IL, year:'1989–2006', when:'1989–2006', text:'עשרות שנים ברית המועצות כמעט לא נתנה לצאת, ומי שביקש סומן כבוגד. ב-1989 נפתחו השערים. כ-979,000 יהודים ובני משפחותיהם הגיעו לישראל, 325,000 לארצות הברית ו-219,000 לגרמניה.' },
  [ISO.DZ]: { to:{ [ISO.FR]:1 }, main:ISO.FR, year:'1962', when:'1962', text:'אלג׳יריה קיבלה עצמאות מצרפת, ובתוך חודשים עזבו כמעט כל היהודים. כ-130,000 עברו לצרפת, וכ-10,000 לישראל.' }
};
export const SOURCES = [
  ['ישראל ערב הקמת המדינה: JPR.', 'https://www.jpr.org.uk/insights/tenfold-how-israel-became-jewish-state-numbers'],
  ['היום: Sergio DellaPergola, World Jewish Population 2024 (נתוני ינואר 2024). הסכום העולמי: אומדן ל-2026, 15.8 מיליון, JPR.', 'https://www.cbs.gov.il/he/Events/Documents/World%20DellaPergola%202024%20complete.pdf'],
  ['1948 והסכומים של 1939: American Jewish Year Book 1948–49.', 'https://www.bjpa.org/content/upload/bjpa/1948/1948_1949%20world.pdf'],
  ['אירופה 1939 ו-1946: ועדת החקירה האנגלו-אמריקנית.', 'https://avalon.law.yale.edu/20th_century/angap03.asp'],
  ['אלג׳יריה, מרוקו, עיראק, רומניה וברית המועצות: ויקיפדיה, ערכים על קהילות אלה ועל מבצע עזרא ונחמיה.', 'https://en.wikipedia.org/wiki/History_of_the_Jews_in_Algeria']
];
