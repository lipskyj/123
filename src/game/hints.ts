// Layered hints. The stage is derived purely from what the player has actually achieved; each
// stage has three layers: a nudge, a pointer, and a concrete suggestion. Nothing explains the
// physics. H asks for the next layer; after a long time without progress a small "💡 H" appears.
import type { Game } from './Game';
import type { Progress } from './notebook';
import { store } from './store';

export type Stage = 'findSun' | 'findMirror' | 'catchSun' | 'sendLight' | 'reachTown' | 'goFurther' | 'explore';

export function stageOf(p: Progress): Stage {
  if (!p.reachedSun && !p.mirrorSunlit) return 'findSun';
  if (!p.pickedMirror && !p.mirrorSunlit) return 'findMirror';
  if (!p.mirrorSunlit) return 'catchSun';
  if (!p.litSomething) return 'sendLight';
  if (!p.litTown) return 'reachTown';
  if (!p.relay || p.measured < 3) return 'goFurther';
  return 'explore';
}

export const HINTS: Record<Stage, string[]> = {
  findSun: [
    'כל העיר בצל. אבל האם יש מקום בעמק שבו השמש כן נוגעת?',
    'תסתכלי על צלע ההר בצפון: איפה השלג מבריק?',
    'שביל זיגזג עולה מאחורי בית הקפה אל מדף על ההר. בצהריים יש שם שמש.',
  ],
  findMirror: [
    'יש כאן שמש. מה אפשר לעשות איתה, אם אי אפשר לקחת אותה הביתה?',
    'דברים מבריקים מתנהגים מוזר בשמש. איפה יש בעיר דברים מבריקים?',
    'ליד הבית של סבתא אסטריד עומדת מראה גדולה, ויש עוד מראה כאן על המדף. גשי אליה ולחצי E.',
  ],
  catchSun: [
    'המראה איתך. האם השמש פוגעת בה?',
    'מראה מקבלת שמש רק במקום שהשמש מגיעה אליו, וכשהצד המבריק פונה לשמש.',
    'הניחי את המראה על המדף (F), ואז לחצי E כדי לסובב אותה עד שהיא נוצצת.',
  ],
  sendLight: [
    'המראה נוצצת. לאן הולך האור שהיא מקבלת?',
    'חפשי כתם בהיר על השלג או על סלע. כשמסובבים את המראה – הוא זז.',
    'לחצי E על המראה, וסובבי לאט עם A/D ו-W/S. עקבי אחרי הכתם עד שהוא יורד לכיוון העיר.',
  ],
  reachTown: [
    'הכתם קיים. אבל אפשר להביא אותו עד אנשים שמחכים לו?',
    'העיר נמצאת למטה, מדרום למדף. המראה צריכה "להסתכל" גם לשמש וגם לעיר.',
    'הטי את המראה כלפי מטה (W/S) וסובבי אותה (A/D) עד שהכתם נוחת על גג או קיר בעיר. מעמד מראה מאפשר הטיה גדולה.',
  ],
  goFurther: [
    'מה עוד אפשר לעשות עם אור? יש אנשים בעיר שמחכים לו – שאלי אותם.',
    'חלק מהחלונות לא רואים את המדף בכלל. אולי צריך יותר ממראה אחת?',
    'הציבי מראה שנייה למטה בעיר, וכווני אליה את האור מהמדף. ממנה – אל החלון. או: סובבי את המראה כמה פעמים ובדקי במחברת את הזוויות.',
  ],
  explore: [
    'מה קורה לאור כשהוא פוגע בזכוכית? בקרח? בבד שחור?',
    'יש לגונאר דברים מעניינים: עדשה, משולש זכוכית, פחי מתכת. מה הם עושים לאור?',
    'נסי לבנות משהו משלך: כמה מראות, מעמדים, ארגזים. לאן עוד אפשר להביא אור?',
  ],
};

export class Hints {
  private level = 0;
  private stage: Stage = 'findSun';
  private shownAt = -999;
  private nudged = false;
  constructor(private g: Game) {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyH' && store.get().screen === 'playing') this.next();
    });
  }
  current(): Stage { return stageOf(this.g.notebook.state.p); }
  next() {
    const st = this.current();
    if (st !== this.stage) { this.stage = st; this.level = 0; }
    const text = HINTS[st][Math.min(this.level, 2)];
    this.level = Math.min(this.level + 1, 3);
    this.shownAt = this.g.elapsed;
    this.nudged = false;
    store.set({ hint: `💡 ${text}` });
    this.g.bus.emit('hint.given', { source: 'h', stage: st, level: Math.min(this.level, 3) });
  }
  update() {
    const st = this.current();
    if (st !== this.stage) { this.stage = st; this.level = 0; }
    const hint = store.get().hint;
    if (hint && !this.nudged && this.g.elapsed - this.shownAt > 14) store.set({ hint: null });
    // stuck detection: four minutes of play without new progress → offer (not show) a hint
    const idle = this.g.elapsed - Math.max(this.g.notebook.lastProgressAt, this.shownAt);
    if (!hint && idle > 240 && !this.nudged) { this.nudged = true; store.set({ hint: 'צריכה רעיון? לחצי H' }); }
    if (this.nudged && hint && idle < 240) { this.nudged = false; store.set({ hint: null }); }
  }
  snapshot() { return { level: this.level, stage: this.stage }; }
  load(s: { level: number; stage: Stage }) { this.level = s.level; this.stage = s.stage; }
}
