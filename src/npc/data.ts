// Data-driven townsfolk: who they are, where they spend the day, what they care about, and how
// they talk. Every line that mentions the world is filled from `Facts`, which the NPC system builds
// from the live simulation — an NPC can only talk about light that really exists.
import type { RigStyle } from '../actors/rig';
import { STYLES } from '../actors/rig';

export type Activity = 'inside' | 'idle' | 'work' | 'sit' | 'play' | 'chat' | 'wander';
export interface Place { building?: string; spot?: 'front' | 'side'; x?: number; z?: number; r?: number }
export interface ScheduleItem { from: number; to: number; at: Place; act: Activity }

/** Everything an NPC may know. Built from simulation state only. */
export interface Facts {
  hour: number; time: string;
  sunUp: boolean;
  ledgeSunNow: boolean; ledgeSunStart: string | null; ledgeSunEnd: string | null;
  homeName: string;
  homeLitNow: boolean; homeWindowLitNow: boolean; homeLitEver: boolean;
  selfLitNow: boolean;
  litTargetsNow: number;
  squareLitNow: boolean;
  relaysEver: number;
  lastMirror: { incidence: number; reflection: number } | null;
  playerHolding: string | null;
  seen: { label: string; time: string } | null; // last light this NPC personally witnessed
  hasGift: boolean;
}

export interface Mem { talked: number; hint: number; homeLitCount: number; gifts: string[]; flags: Record<string, boolean> }

export type Line = (f: Facts, m: Mem) => string;
export interface Topic { id: string; label: string; when?: (f: Facts, m: Mem) => boolean; say: Line }

export interface NPCDef {
  id: string; nameHe: string; roleHe: string; gender: 'f' | 'm';
  style: RigStyle; home: string; speed: number;
  schedule: ScheduleItem[];
  greet: Line;
  topics: Topic[];
  hints: Line[];
  /** Reaction when light reaches their home's windows. */
  homeLit: string;
  /** Accepts a given object? Returns the reply and whether it is kept. */
  accept?: (defId: string) => { keep: boolean; say: string };
  pitch: number;
}

// ---------------------------------------------------------------------------------------------
// shared phrases, gendered where Hebrew needs it

export const R = {
  blinded: { f: 'אוי! זה מסנוור!', m: 'אוי! זה מסנוור!' },
  warm: { f: 'איזה חום נעים על הפנים…', m: 'איזה חום נעים על הפנים…' },
  inTheWay: { f: 'אוי, אני עומדת לך באור? סליחה!', m: 'אוי, אני עומד לך באור? סליחה!' },
  relay: { f: 'רגע… איך האור הגיע עד לכאן?!', m: 'רגע… איך האור הגיע עד לכאן?!' },
  patch: { f: 'כתם של שמש! אני הולכת לעמוד בו.', m: 'כתם של שמש! אני הולך לעמוד בו.' },
  rainbow: { f: 'קשת! באמצע דצמבר!', m: 'קשת! באמצע דצמבר!' },
  squareLit: { f: 'יש שמש בכיכר! אני לא מאמינה!', m: 'יש שמש בכיכר! אני לא מאמין!' },
  gone: { f: 'האור נעלם… חבל.', m: 'האור נעלם… חבל.' },
};
export const say = (r: { f: string; m: string }, g: 'f' | 'm') => r[g];

const sunWindow = (f: Facts) => f.ledgeSunStart && f.ledgeSunEnd ? `בערך מ־${f.ledgeSunStart} עד ${f.ledgeSunEnd}` : 'רק בצהריים';
const seenLine = (f: Facts, none: string) => f.seen ? `ראיתי אור על ${f.seen.label} בשעה ${f.seen.time}. באמת אור של שמש, פה למטה!` : none;

// ---------------------------------------------------------------------------------------------

export const NPCS: NPCDef[] = [
  {
    id: 'sigrid', nameHe: 'סיגריד', roleHe: 'בעלת בית הקפה', gender: 'f', style: STYLES.sigrid, home: 'cafe', speed: 1.35, pitch: 1.1,
    schedule: [
      { from: 0, to: 9.5, at: { building: 'cafe' }, act: 'inside' },
      { from: 9.5, to: 13.6, at: { building: 'cafe', spot: 'front' }, act: 'work' },
      { from: 13.6, to: 14.4, at: { building: 'astrid', spot: 'front' }, act: 'chat' },
      { from: 14.4, to: 17, at: { building: 'cafe', spot: 'front' }, act: 'work' },
      { from: 17, to: 24, at: { building: 'cafe' }, act: 'inside' },
    ],
    greet: (f) => f.homeLitNow ? 'אינגריד! תראי, יש אור של שמש על בית הקפה שלי! מאיפה הוא בא?'
      : f.homeLitEver ? 'קודם היה אור על בית הקפה. ועכשיו הוא איננו… את יודעת לאן הוא הלך?'
      : f.hour < 12 ? 'בוקר טוב, אינגריד! קר היום, נכון? יש לי שוקו חם בפנים.' : 'שלום אינגריד! עוד יום בלי שמש בכיכר…',
    topics: [
      { id: 'need', label: 'מה חסר לך כאן בחורף?', say: () => 'מאז סוף ספטמבר השמש לא מגיעה לכיכר. האנשים יושבים אצלי עם נרות באמצע היום. הייתי נותנת הרבה בשביל קצת שמש על השולחנות.' },
      { id: 'seen', label: 'ראית היום משהו מיוחד?', say: (f) => seenLine(f, 'פה למטה? רק צללים. אבל למעלה על ההר בצפון השלג מאיר כמו זהב.') },
    ],
    hints: [
      () => 'תסתכלי למעלה, על צלע ההר בצפון. את רואה איפה השלג מאיר?',
      () => 'סבא שלי תמיד אמר: אם השמש לא באה אלייך, תלכי את אליה.',
      (f) => `יש שביל שעולה מאחורי בית הקפה אל המדף שעל ההר. שם יש שמש ${sunWindow(f)}.`,
    ],
    homeLit: 'אור בבית הקפה! הלקוחות שלי לא יאמינו!',
    accept: (d) => d === 'lantern' ? { keep: true, say: 'פנס! אני אתלה אותו בכניסה, שיהיה אור לאנשים כשמחשיך. תודה!' } : { keep: false, say: 'זה יפה, אבל זה שלך. את בטח תמצאי לזה שימוש.' },
  },
  {
    id: 'ole', nameHe: 'אולה', roleHe: 'בעל החנות', gender: 'm', style: STYLES.ole, home: 'shop', speed: 1.25, pitch: 0.8,
    schedule: [
      { from: 0, to: 9, at: { building: 'shop' }, act: 'inside' },
      { from: 9, to: 12, at: { building: 'shop', spot: 'front' }, act: 'work' },
      { from: 12, to: 12.8, at: { building: 'cafe', spot: 'side' }, act: 'chat' },
      { from: 12.8, to: 16.5, at: { building: 'shop', spot: 'front' }, act: 'work' },
      { from: 16.5, to: 24, at: { building: 'shop' }, act: 'inside' },
    ],
    greet: (f) => f.homeWindowLitNow ? 'אינגריד! החלון שלי זוהר! אני לא מבין איך עשית את זה, אבל אל תפסיקי!'
      : f.playerHolding ? `אה, אינגריד. מה זה ביד שלך? ${f.playerHolding}? מעניין…` : 'אה, אינגריד. באת לקנות משהו, או רק להתחמם?',
    topics: [
      { id: 'need', label: 'מה מטריד אותך?', say: () => 'חלון הראווה שלי חשוך כל החורף. אף אחד לא רואה את הסחורה. אם רק היה אפשר להאיר אותו…' },
      { id: 'seen', label: 'ראית היום משהו מיוחד?', say: (f) => seenLine(f, 'ראיתי שלג. ועוד שלג. ואת גונאר ממלמל משהו על מראות.') },
    ],
    hints: [
      () => 'במחסן שלי, מאחורי החנות, יש כל מיני דברים מבריקים. אולי משהו יעזור לך.',
      () => 'החלון שלי לא פונה אל ההר. אז האור לא יכול להגיע אליו בקו ישר מלמעלה, נכון?',
      () => 'אם האור לא מגיע ישר לחלון, אולי הוא יכול לעשות סיבוב? לפגוע במשהו אחד, ומשם להמשיך…',
    ],
    homeLit: 'החלון שלי זוהר! תראו, תראו!',
  },
  {
    id: 'astrid', nameHe: 'סבתא אסטריד', roleHe: 'השכנה הוותיקה', gender: 'f', style: STYLES.astrid, home: 'astrid', speed: 0.85, pitch: 1.2,
    schedule: [
      { from: 0, to: 10, at: { building: 'astrid' }, act: 'inside' },
      { from: 10, to: 11.6, at: { building: 'astrid', spot: 'front' }, act: 'idle' },
      { from: 11.6, to: 12.6, at: { building: 'church', spot: 'front' }, act: 'idle' },
      { from: 12.6, to: 15.5, at: { building: 'astrid', spot: 'front' }, act: 'idle' },
      { from: 15.5, to: 24, at: { building: 'astrid' }, act: 'inside' },
    ],
    greet: (f) => f.homeWindowLitNow ? 'אוי, אינגריד… יש אור על החלון שלי. אני לא זוכרת מתי זה קרה בדצמבר.'
      : 'אינגריד, ילדה יקרה. בואי, עמדי לידי רגע.',
    topics: [
      { id: 'need', label: 'למה את עצובה, סבתא?', say: () => 'כל שנה אני מחכה לשמש של מרץ. חמישה חודשים בלי שמש על החלון שלי. הלב קצת מתגעגע.' },
      { id: 'story', label: 'תספרי לי סיפור?', say: () => 'כשהייתי ילדה, אבא שלי תלה מראה קטנה ליד החלון, כדי לראות מי עולה בשביל. מראה יכולה להראות דברים שמסתתרים מעבר לפינה.' },
      { id: 'seen', label: 'ראית היום משהו מיוחד?', say: (f) => seenLine(f, 'העיניים שלי כבר לא מה שהיו. אבל את השמש על ההר אני רואה כל יום, מרחוק.') },
    ],
    hints: [
      () => 'המראה הגדולה מהמסדרון שלי סתם עומדת בחוץ ליד הבית. קחי אותה, אם את צריכה.',
      () => 'כשאני מסובבת את המראה של הארון מול המנורה, כתם קטן קופץ על התקרה. אני מזיזה אותה טיפה – והכתם בורח רחוק.',
      (f) => `השמש מגיעה למדף שעל ההר ${sunWindow(f)}. אחר כך היא נעלמת מאחורי ההרים.`,
    ],
    homeLit: 'שמש על החלון שלי… בדצמבר!',
  },
  {
    id: 'gunnar', nameHe: 'גונאר', roleHe: 'המהנדס של תחנת הכוח', gender: 'm', style: STYLES.gunnar, home: 'workshop', speed: 1.4, pitch: 0.75,
    schedule: [
      { from: 0, to: 8, at: { building: 'workshop' }, act: 'inside' },
      { from: 8, to: 11.2, at: { building: 'workshop', spot: 'front' }, act: 'work' },
      { from: 11.2, to: 13.4, at: { building: 'power', spot: 'front' }, act: 'work' },
      { from: 13.4, to: 16, at: { building: 'workshop', spot: 'front' }, act: 'work' },
      { from: 16, to: 24, at: { building: 'workshop' }, act: 'inside' },
    ],
    greet: (f) => f.relaysEver > 0 ? 'אינגריד! שמעתי שהעברת אור ממראה למראה. בדיוק כמו שסם איידה חלם!'
      : 'אינגריד! בדיוק חשבתי על משהו. רוצה לשמוע?',
    topics: [
      { id: 'eyde', label: 'על מה חשבת?', say: () => 'סם איידה, האיש שבנה את תחנת הכוח, אמר שצריך להביא את השמש לאנשים של ריוקן. הוא חשב על מראות גדולות על ההר. אף אחד עוד לא ניסה באמת.' },
      { id: 'measure', label: 'תסתכל על המראה שלי?', when: (f) => !!f.lastMirror,
        say: (f) => `ראיתי את המראה שלך. השמש פוגעת בה בזווית של ${f.lastMirror!.incidence.toFixed(0)}° מהקו הישר שיוצא מהמראה. ובאיזו זווית האור יוצא ממנה? מדדת?` },
      { id: 'need', label: 'מה אתה בונה?', say: () => 'מכונות אני יודע לתקן. אבל איך מתקנים עמק שהשמש לא מגיעה אליו? זאת שאלה בשבילך, לא בשבילי.' },
    ],
    hints: [
      () => 'כשאני זורק כדור אל קיר באלכסון, הוא לא חוזר אליי. לאן הוא הולך? תחשבי על זה כשאת משחקת עם מראה.',
      () => 'תזיזי את המראה רק קצת, ותסתכלי על כתם האור הרחוק. כמה הוא זז? הרבה או מעט?',
      () => 'אם מראה אחת לא מגיעה למקום, אולי שתיים? הראשונה תופסת את השמש, והשנייה שולחת הלאה.',
    ],
    homeLit: 'אור בבית המלאכה! עכשיו אני רואה כל בורג!',
  },
  {
    id: 'kari', nameHe: 'קארי', roleHe: 'החברה הכי טובה', gender: 'f', style: STYLES.kari, home: 'karihome', speed: 2.0, pitch: 1.45,
    schedule: [
      { from: 0, to: 9.5, at: { building: 'karihome' }, act: 'inside' },
      { from: 9.5, to: 15.5, at: { x: -6, z: -16, r: 9 }, act: 'play' },
      { from: 15.5, to: 24, at: { building: 'karihome' }, act: 'inside' },
    ],
    greet: (f, m) => f.selfLitNow ? 'תראי! יש לי צל! יש לי צל אמיתי!'
      : m.gifts.includes('handMirror') ? 'המראה שלך הכי שווה! אני מחפשת שמש בשבילה.'
      : 'אינגריד! בואי נשחק! …אבל קר לי. הלוואי שהייתה פה שמש.',
    topics: [
      { id: 'need', label: 'מה היית רוצה?', say: () => 'אמא אומרת שהשמש חוזרת לכיכר רק במרץ. זה עוד מלא זמן! אני רוצה לראות את הצל שלי.' },
      { id: 'mirror', label: 'מה היית עושה עם מראה?', when: (_f, m) => !m.gifts.includes('handMirror'),
        say: () => 'אם הייתה לי מראה קטנה, הייתי עושה כתמי אור על כל הקירות! (אפשר לתת לי דברים עם G)' },
      { id: 'seen', label: 'ראית משהו מעניין?', say: (f) => f.squareLitNow ? 'יש כתם שמש בכיכר! בואי נעמוד בו!' : seenLine(f, 'ראיתי את גונאר מדבר לבד. וגם שלג שמבריק למעלה על ההר.') },
    ],
    hints: [
      () => 'בואי נעלה למקום שיש בו שמש! רואה את השלג המבריק שם למעלה?',
      () => 'פעם ראיתי שהשלג ליד החלון של אולה הבריק בגלל חתיכת פח. מוזר, נכון?',
    ],
    homeLit: 'אמא! יש שמש בבית!',
    accept: (d) => d === 'handMirror' ? { keep: true, say: 'באמת?! מראה בשבילי? תודה! אני אחפש איתה שמש!' }
      : d === 'bigMirror' ? { keep: false, say: 'זאת כבדה מדי בשבילי! יש לך אולי מראה קטנה?' }
      : { keep: false, say: 'מה אני אעשה עם זה? תשמרי את זה את.' },
  },
];

/** Procedurally generated townsfolk (count from WorldConfig). */
export const FOLK_NAMES: { name: string; g: 'f' | 'm' }[] = [
  { name: 'ברגה', g: 'f' }, { name: 'הנס', g: 'm' }, { name: 'לייף', g: 'm' }, { name: 'אינגה', g: 'f' },
  { name: 'טורה', g: 'f' }, { name: 'מגנוס', g: 'm' }, { name: 'סולווי', g: 'f' }, { name: 'ארנה', g: 'm' },
];
export const FOLK_GREET: { f: string[]; m: string[] } = {
  f: ['יום טוב, אינגריד!', 'קר היום, הא?', 'את לא קופאת? לכי הביתה להתחמם!', 'ראית את גונאר? הוא שוב מדבר על מראות.'],
  m: ['יום טוב, אינגריד!', 'קר היום, הא?', 'את לא קופאת? לכי הביתה להתחמם!', 'ראית את גונאר? הוא שוב מדבר על מראות.'],
};
export const FOLK_SEEN = (f: Facts) => f.squareLitNow ? 'מישהו הביא שמש לכיכר! כולם יוצאים לראות!' : f.seen ? `ראיתי אור על ${f.seen.label}. ממש פלא!` : 'פה למטה? חושך כמו תמיד בדצמבר.';
