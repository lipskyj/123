// What every chapter shares: the last two steps, the price of things, and the reasons that come from the clock
import { CITIES, hour } from './story.js';
export const COST = [['לקרוא בקופסה', 'חינם'], ['רמז', 'חינם'], ['לדפוק בבית הנכון', 'חינם'], ['לדפוק בבית לא נכון', 'שעה'], ['ביקור או טעות בעיר', 'חצי יום'], ['טיסה', 'יום'], ['תשובה לא נכונה ליד הדלת', 'יום']];
export const LAND = who => ['land', 'מוצאים את הארץ', `קוראים את הניירות, הופכים אותם, ולוחצים על משפטים שמסגירים איפה ${who}. אחר כך משווים לשעון ולמספרים שעל כדור הארץ.`];
export const clock = (k, id, more) => CITIES[k].h !== CITIES[id].h ? `השעון לא מתאים. כשבישראל 19:00, כאן ${hour(CITIES[k].h)}.` : more[k];
