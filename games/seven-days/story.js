// Facts: core Jewish population 1970 and 2024, DellaPergola, World Jewish Population 2024, table 8.6. The family is invented.
// side: where the label sits, so that neighbours never cover each other. h: the hour there when it is 19:00 in Israel, at Passover 2026
export const CITIES = {
  ZA: { h: 18, name: 'דרום אפריקה', city: 'יוהנסבורג', lat: -26.150, lon: 28.060, km: 32, then: 118000, now: 49500, side: 'r' },
  AR: { h: 13, name: 'ארגנטינה', city: 'בואנוס איירס', lat: -34.600, lon: -58.430, then: 282000, now: 170000, side: 'l', no: 'גם כאן פסח בסתיו. אבל ב-1970 חיו כאן 282,000 יהודים. זה כמעט פי שלושה ממאה אלף.' },
  UY: { h: 13, name: 'אורוגוואי', city: 'מונטווידאו', lat: -34.880, lon: -56.150, then: 32000, now: 16100, side: 'r', no: 'גם כאן פסח בסתיו, וגם כאן נשאר חצי. אבל ב-1970 היו כאן 32,000 יהודים, ולא מאה אלף.' },
  BR: { h: 13, name: 'ברזיל', city: 'סאו פאולו', lat: -23.550, lon: -46.640, then: 90000, now: 90300, side: 'r', no: 'גם כאן פסח בסתיו. אבל מספר היהודים כמעט לא השתנה: 90,000 ב-1970, ו-90,300 היום.' },
  AU: { h: 3, name: 'אוסטרליה', city: 'מלבורן', lat: -37.860, lon: 145.000, then: 65000, now: 117000, side: 'l', no: 'גם כאן פסח בסתיו. אבל הקהילה כאן גדלה, מ-65,000 ל-117,000. במכתב כתוב ההפך.' },
  GB: { h: 17, name: 'בריטניה', city: 'לונדון', lat: 51.520, lon: -.130, then: 390000, now: 313000, side: 'l' },
  FR: { h: 18, name: 'צרפת', city: 'פריז', lat: 48.860, lon: 2.340, then: 530000, now: 438500, side: 'bl' },
  CA: { h: 12, name: 'קנדה', city: 'טורונטו', lat: 43.700, lon: -79.400, then: 286000, now: 400000, side: 't' },
  US: { h: 12, name: 'ארצות הברית', city: 'ניו יורק', lat: 40.720, lon: -73.950, then: 5520000, now: 6300000, side: 'r' },
  HU: { h: 18, name: 'הונגריה', city: 'בודפשט', lat: 47.500, lon: 19.060, then: 70000, now: 45000, side: 'r' },
  TR: { h: 19, name: 'טורקיה', city: 'איסטנבול', lat: 41.040, lon: 29.000, then: 39000, now: 15000, side: 'r' },
  MA: { h: 17, name: 'מרוקו', city: 'קזבלנקה', lat: 33.580, lon: -7.610, then: 45000, now: 2100, side: 'l' }
};
// who answers you in the wrong city
export const LOCAL = { AR: 'מאמנת במועדון הספורט', UY: 'הגבאי בבית הכנסת', BR: 'מזכיר הקהילה', AU: 'מדריכה בתנועת הנוער', GB: 'הגבאי בבית הכנסת', FR: 'מזכירת הקהילה', CA: 'מאמן במרכז הספורט', US: 'מדריך בתנועת הנוער', HU: 'הגבאי בבית הכנסת', TR: 'מזכיר הקהילה', MA: 'הגבאי בבית הכנסת' };
export const HOME = { lat: 31.78, lon: 35.2 };
export const spring = c => `כאן פסח הוא באביב. ב${c.city} העצים פורחים עכשיו, לא משירים עלים.`;

// a sentence that can be marked as a clue
export const s = (id, t) => `<span class="s" role="button" tabindex="0" data-s="${id}">${t}</span>`;
export const hour = h => `${String(h).padStart(2, '0')}:00`;
// the page of the Haggadah, torn into five
export const STRIPS = ['הָא לַחְמָא עַנְיָא דִּי אֲכָלוּ אַבְהָתָנָא בְּאַרְעָא דְמִצְרָיִם.', 'כָּל דִּכְפִין יֵיתֵי וְיֵכוֹל.', 'כָּל דִּצְרִיךְ יֵיתֵי וְיִפְסַח.', 'הָשַׁתָּא הָכָא, לְשָׁנָה הַבָּאָה בְּאַרְעָא דְיִשְׂרָאֵל.', 'הָשַׁתָּא עַבְדֵי, לְשָׁנָה הַבָּאָה בְּנֵי חוֹרִין.'];
export const strips = n => STRIPS.slice(0, n).map((t, i) => `<div class="strip ${i ? i === 4 ? 't5' : 't2' : 't1'}"><p>${t}</p></div>`).join('');
export const photo = (id, t) => ({ name: 'התמונה', front: '<div class="print"><img src="photo.webp" alt="חמישה ילדים על רציף רכבת, עומדים בשורה ומסתכלים אלינו. הנער הגבוה מחזיק מזוודה, ובידו השנייה יד של ילדה קטנה"></div>', back: `<div class="hand photoback"><p>קובנה, 1929.</p><p>מימין: רבקה (3), יוסף (16), חנה (14), לייב (11), מרים (8).</p><p>${s(id, t)}</p></div>` });
export const page = n => ({ name: 'הדף הקרוע', front: `<div id="torn" class="n${n}">${strips(n)}</div>`, small: 'דף מההגדה של אבא. הוא קרע אותו לחמישה, אחד לכל ילד.' });
// a scrap to choose from: big line, small lines
export const it = (b, l, no, o = {}) => ({ h: `<b>${b}</b>${l.map(x => `<span>${x}</span>`).join('')}`, no, ok: !no, ...o });
