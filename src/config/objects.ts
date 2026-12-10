// Data-driven object catalogue. Adding a new object = adding an entry here (+ optionally a model).
// Capabilities are generic; no object knows about any goal.

export type Category = 'panel' | 'optic' | 'lamp' | 'support' | 'part' | 'cloth' | 'misc';

export interface SocketDef {
  /** local position of the socket on the host (metres) */
  pos: [number, number, number];
  accepts: Category[];
  /** rotation freedom given to an attached object (degrees) */
  yaw: boolean; tilt: [number, number];
  he: string;
}

export interface ObjectDef {
  id: string;
  nameHe: string;
  /** definite form ("the X") for natural Hebrew prompts */
  theHe: string;
  descHe: string; // what you can SEE, never the science
  icon: string;
  model: string; // model builder key
  category: Category;
  size: [number, number, number]; // w h d (for collision + placement)
  carry: { storable: boolean; twoHanded?: boolean };
  /** free-standing rotation (without a mount) */
  freeTilt: [number, number];
  sockets?: SocketDef[];
  /** surfaces of this object can hold other things on top */
  support?: boolean;
  emitter?: { power: number; color: string; spreadDeg: number };
  heat?: { meltAt?: number; capacity: number };
  npcUse?: string[]; // what an NPC might do with it
  blocksLight?: boolean;
}

export const OBJECTS: Record<string, ObjectDef> = {
  bigMirror: {
    id: 'bigMirror', nameHe: 'מראה גדולה', theHe: 'המראה הגדולה', icon: '🪞', model: 'mirror', category: 'panel',
    descHe: 'מראה כבדה במסגרת עץ. רואים בה את השמיים.', size: [1.0, 1.3, 0.08],
    carry: { storable: false, twoHanded: true }, freeTilt: [-18, 18], npcUse: ['reflect'],
  },
  handMirror: {
    id: 'handMirror', nameHe: 'מראת יד', theHe: 'מראת היד', icon: '🔍', model: 'handMirror', category: 'panel',
    descHe: 'מראה קטנה ועגולה. נכנסת לכיס.', size: [0.3, 0.32, 0.04],
    carry: { storable: true }, freeTilt: [-30, 30], npcUse: ['reflect'],
  },
  metalSheet: {
    id: 'metalSheet', nameHe: 'פח מבריק', theHe: 'הפח המבריק', icon: '🛡️', model: 'metalSheet', category: 'panel',
    descHe: 'לוח פח מתחנת הכוח. מבריק, אבל קצת מעוקם.', size: [1.1, 0.9, 0.04],
    carry: { storable: false, twoHanded: true }, freeTilt: [-18, 18],
  },
  glassPane: {
    id: 'glassPane', nameHe: 'שמשת זכוכית', theHe: 'שמשת הזכוכית', icon: '🪟', model: 'glassPane', category: 'panel',
    descHe: 'זכוכית שקופה ממסגרת חלון ישנה. צריך להיזהר איתה.', size: [0.9, 1.0, 0.03],
    carry: { storable: false, twoHanded: true }, freeTilt: [-18, 18],
  },
  whiteScreen: {
    id: 'whiteScreen', nameHe: 'סדין לבן על מסגרת', theHe: 'הסדין הלבן', icon: '⬜', model: 'screenWhite', category: 'panel',
    descHe: 'סדין לבן מתוח על מסגרת עץ.', size: [1.2, 1.2, 0.05],
    carry: { storable: false, twoHanded: true }, freeTilt: [-15, 15],
  },
  blackCloth: {
    id: 'blackCloth', nameHe: 'בד שחור', theHe: 'הבד השחור', icon: '⬛', model: 'clothBlack', category: 'cloth',
    descHe: 'פיסת צמר שחורה מהחנות של אולה.', size: [1.0, 0.02, 1.0],
    carry: { storable: true }, freeTilt: [0, 0], heat: { capacity: 2 },
  },
  whiteCloth: {
    id: 'whiteCloth', nameHe: 'בד לבן', theHe: 'הבד הלבן', icon: '🏳️', model: 'clothWhite', category: 'cloth',
    descHe: 'פיסת פשתן לבנה.', size: [1.0, 0.02, 1.0],
    carry: { storable: true }, freeTilt: [0, 0], heat: { capacity: 2 },
  },
  lens: {
    id: 'lens', nameHe: 'זכוכית מגדלת', theHe: 'הזכוכית המגדלת', icon: '🔎', model: 'lens', category: 'optic',
    descHe: 'עדשה עבה מבית המלאכה. דברים נראים דרכה גדולים.', size: [0.22, 0.3, 0.06],
    carry: { storable: true }, freeTilt: [-60, 60],
  },
  prism: {
    id: 'prism', nameHe: 'מנסרת זכוכית', theHe: 'המנסרה', icon: '🔺', model: 'prism', category: 'optic',
    descHe: 'גביש משולש שנפל מנברשת הכנסייה.', size: [0.18, 0.22, 0.18],
    carry: { storable: true }, freeTilt: [-40, 40],
  },
  mirrorStand: {
    id: 'mirrorStand', nameHe: 'כן עם ציר', theHe: 'הכן', icon: '🗜️', model: 'stand', category: 'support',
    descHe: 'חצובה מברזל עם ציר בראשה. אפשר לחבר אליה משהו שטוח.', size: [0.7, 1.15, 0.7],
    carry: { storable: false, twoHanded: true }, freeTilt: [0, 0],
    sockets: [{ pos: [0, 1.15, 0], accepts: ['panel', 'optic', 'lamp'], yaw: true, tilt: [-80, 80], he: 'ציר' }],
  },
  woodFrame: {
    id: 'woodFrame', nameHe: 'מסגרת עץ גבוהה', theHe: 'מסגרת העץ', icon: '🪜', model: 'frame', category: 'support',
    descHe: 'מסגרת עץ גבוהה בצורת A. יש בה חור לבורג למעלה.', size: [1.2, 2.2, 0.8],
    carry: { storable: false, twoHanded: true }, freeTilt: [0, 0],
    sockets: [{ pos: [0, 2.15, 0], accepts: ['panel', 'optic', 'lamp', 'part'], yaw: true, tilt: [-12, 12], he: 'ראש המסגרת' }],
  },
  hinge: {
    id: 'hinge', nameHe: 'ציר נחושת', theHe: 'הציר', icon: '⚙️', model: 'hinge', category: 'part',
    descHe: 'ציר מתכת קטן שמסתובב בשני כיוונים.', size: [0.16, 0.14, 0.16],
    carry: { storable: true }, freeTilt: [0, 0],
    sockets: [{ pos: [0, 0.14, 0], accepts: ['panel', 'optic', 'lamp'], yaw: true, tilt: [-85, 85], he: 'ציר' }],
  },
  crate: {
    id: 'crate', nameHe: 'ארגז עץ', theHe: 'הארגז', icon: '📦', model: 'crate', category: 'support',
    descHe: 'ארגז עץ יציב. אפשר להעמיד עליו דברים, או לעמוד עליו.', size: [0.8, 0.7, 0.8],
    carry: { storable: false, twoHanded: true }, freeTilt: [0, 0], support: true, blocksLight: true,
    sockets: [{ pos: [0, 0.7, 0], accepts: ['panel', 'optic', 'lamp', 'part', 'cloth'], yaw: true, tilt: [-15, 15], he: 'מכסה הארגז' }],
  },
  lantern: {
    id: 'lantern', nameHe: 'פנס קרביד', theHe: 'הפנס', icon: '🔦', model: 'lantern', category: 'lamp',
    descHe: 'פנס אופניים עם מחזיר מבריק מאחורי הלהבה. F מדליק ומכבה.', size: [0.2, 0.28, 0.25],
    carry: { storable: true }, freeTilt: [-45, 45], emitter: { power: 0.35, color: '#ffe1a8', spreadDeg: 6 },
  },
  iceBlock: {
    id: 'iceBlock', nameHe: 'גוש קרח', theHe: 'גוש הקרח', icon: '🧊', model: 'ice', category: 'misc',
    descHe: 'גוש קרח שקוף למחצה מהנהר הקפוא.', size: [0.5, 0.4, 0.5],
    carry: { storable: false, twoHanded: true }, freeTilt: [0, 0], heat: { meltAt: 6, capacity: 4 }, support: true,
  },
  rope: {
    id: 'rope', nameHe: 'חבל', theHe: 'החבל', icon: '🪢', model: 'rope', category: 'part',
    descHe: 'חבל קנבוס. אפשר לקשור איתו דבר לדבר.', size: [0.3, 0.12, 0.3],
    carry: { storable: true }, freeTilt: [0, 0],
  },
};
