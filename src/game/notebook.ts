// Rules engine + notebook. Rules are data: each listens to a simulation event, checks a condition
// on accumulated state, and writes an entry. Observations describe only what happened (no
// explanations); "principles" unlock only after the player has gathered the evidence herself,
// and they quote her own measurements back to her.
import type { Game } from './Game';
import type { GameEvent } from '../core/events';
import { store, toast, type NotebookEntry } from './store';

export interface Progress {
  reachedSun: boolean; pickedMirror: boolean; mirrorSunlit: boolean; litSomething: boolean; litTown: boolean;
  relay: boolean; measured: number; blocked: boolean; rainbow: boolean; heatBlack: boolean; heatWhite: boolean;
  glass: boolean; gifts: number; met: string[]; daylightBuildings: string[]; zones: string[];
}
export const emptyProgress = (): Progress => ({
  reachedSun: false, pickedMirror: false, mirrorSunlit: false, litSomething: false, litTown: false, relay: false, measured: 0,
  blocked: false, rainbow: false, heatBlack: false, heatWhite: false, glass: false, gifts: 0, met: [], daylightBuildings: [], zones: [],
});

export interface Measurement { incidence: number; reflection: number; t: string }

interface Rule {
  id: string; on: string; once?: boolean;
  when?: (e: GameEvent, s: NotebookState) => boolean;
  apply?: (e: GameEvent, s: NotebookState) => void;
  entry?: (e: GameEvent, s: NotebookState) => Omit<NotebookEntry, 'id' | 't'> | null;
  toast?: string;
}

export interface NotebookState { p: Progress; measurements: Measurement[]; fired: string[]; entries: NotebookEntry[] }

const fmt = (n: unknown) => (typeof n === 'number' ? n.toFixed(0) : '?');
const TOWN_ZONES = new Set(['town', 'square', 'river', 'west']);

/** All rules. Order matters only for same-event rules. */
export const RULES: Rule[] = [
  { id: 'first-sun', on: 'player.sun', once: true, apply: (_e, s) => { s.p.reachedSun = true; },
    entry: () => ({ kind: 'observation', title: 'עמדתי בשמש!', body: 'למעלה על ההר השמש נוגעת בי. למטה בעיר – לא. אותו יום, אותה שעה.' }), toast: 'רשמתי במחברת: עמדתי בשמש' },
  { id: 'pick-mirror', on: 'object.picked', once: true, when: (e) => /mirror/i.test(String(e.def)), apply: (_e, s) => { s.p.pickedMirror = true; },
    entry: (e) => ({ kind: 'observation', title: `מצאתי ${e.name}`, body: 'היא מבריקה. כשהזזתי אותה, ראיתי בה את השמיים מתחלפים.' }) },
  { id: 'mirror-sunlit', on: 'mirror.sunlit', once: true, apply: (_e, s) => { s.p.mirrorSunlit = true; },
    entry: (e) => ({ kind: 'observation', title: 'המראה נוצצת', body: `${e.name} קיבלה שמש. מכיוון אחד אי אפשר להסתכל עליה, מכיוון אחר היא סתם אפורה.` }) },
  { id: 'lit-any', on: 'light.lit', once: true, when: (e) => Number(e.reflections ?? 0) >= 1, apply: (_e, s) => { s.p.litSomething = true; },
    entry: (e) => ({ kind: 'experiment', title: 'שלחתי אור!', body: `האור מהמראה הגיע אל ${label(e)}. השמש פגעה במראה בזווית של ${fmt(e.incidence)}° מהקו הישר שיוצא ממנה.`, data: { incidence: e.incidence } }), toast: 'רשמתי במחברת: שלחתי אור' },
  { id: 'lit-town', on: 'light.lit', once: true, when: (e) => Number(e.reflections ?? 0) >= 1 && TOWN_ZONES.has(String(e.zone)), apply: (_e, s) => { s.p.litTown = true; },
    entry: (e) => ({ kind: 'experiment', title: 'אור בעיר בדצמבר!', body: `כתם של שמש נחת על ${label(e)}, למטה בעיר, למרות שהשמש עצמה מוסתרת שם.` }), toast: 'הבאת אור של שמש אל העיר!' },
  { id: 'measure', on: 'mirror.rotated', when: (e) => !!e.lit && typeof e.incidence === 'number',
    apply: (e, s) => { s.p.measured++; s.measurements.push({ incidence: Number(e.incidence), reflection: Number(e.reflection), t: '' }); if (s.measurements.length > 40) s.measurements.shift(); },
    entry: (e, s) => s.p.measured <= 5 ? ({ kind: 'experiment', title: `מדידה ${s.p.measured}`, body: `סובבתי את המראה. האור נכנס בזווית ${fmt(e.incidence)}° ויצא בזווית ${fmt(e.reflection)}°.`, data: { incidence: e.incidence, reflection: e.reflection } }) : null },
  { id: 'principle-angles', on: 'mirror.rotated', once: true, when: (_e, s) => distinctAngles(s.measurements) >= 3,
    entry: (_e, s) => ({ kind: 'principle', title: 'גיליתי חוק!', body: `בדקתי ${s.measurements.length} פעמים בזוויות שונות (${s.measurements.slice(-4).map((m) => `${fmt(m.incidence)}°→${fmt(m.reflection)}°`).join(', ')}). בכל פעם הזווית שבה האור נכנס הייתה שווה לזווית שבה הוא יצא.` }), toast: 'גילית חוק חדש! פתחי את המחברת (Tab)' },
  { id: 'blocked', on: 'beam.blocked', once: true, apply: (_e, s) => { s.p.blocked = true; },
    entry: (e) => ({ kind: 'observation', title: 'משהו עמד בדרך', body: `${e.byLabel} נכנס לקרן, והכתם שהיה על ${e.prevLabel} נעלם. כשהוא זז – הכתם חזר.` }) },
  { id: 'relay', on: 'relay.formed', once: true, apply: (_e, s) => { s.p.relay = true; },
    entry: (e) => ({ kind: 'experiment', title: 'אור עם סיבוב', body: `האור קפץ ${e.reflections} פעמים – ממראה למראה – והגיע אל ${String(e.terminalLabel ?? 'מקום חדש')}.` }), toast: 'רשמתי במחברת: אור עם סיבוב' },
  { id: 'principle-relay', on: 'relay.formed', once: true, entry: () => ({ kind: 'principle', title: 'אור יכול לפנות', body: 'האור הולך בקו ישר. אבל כשהוא פוגע במראה, הוא ממשיך בקו ישר חדש. ככה אפשר להביא אותו גם למקום שלא רואה את השמש.' }) },
  { id: 'rainbow', on: 'spectrum.seen', once: true, apply: (_e, s) => { s.p.rainbow = true; },
    entry: () => ({ kind: 'observation', title: 'קשת!', body: 'אור לבן נכנס למשולש הזכוכית, ויצאו ממנו צבעים: אדום, כתום, צהוב, ירוק, כחול, סגול.' }) },
  { id: 'heat-black', on: 'heat.melt', once: true, when: (e) => e.cloth === 'blackCloth', apply: (_e, s) => { s.p.heatBlack = true; },
    entry: () => ({ kind: 'observation', title: 'הבד השחור', body: 'האור נפל על הבד השחור, והשלג מתחתיו התחיל להימס.' }) },
  { id: 'heat-white', on: 'heat.melt', once: true, when: (e) => e.cloth === 'whiteCloth', apply: (_e, s) => { s.p.heatWhite = true; },
    entry: () => ({ kind: 'observation', title: 'הבד הלבן', body: 'גם מתחת לבד הלבן השלג נמס, אבל לקח לו הרבה יותר זמן.' }) },
  { id: 'principle-heat', on: 'heat.melt', once: true, when: (_e, s) => s.p.heatBlack && s.p.heatWhite,
    entry: () => ({ kind: 'principle', title: 'שחור ולבן באור', body: 'שני בדים, אותו אור: מתחת לשחור השלג נמס מהר יותר מאשר מתחת ללבן.' }) },
  { id: 'ice', on: 'heat.melt', once: true, when: (e) => e.kind === 'ice', entry: () => ({ kind: 'observation', title: 'קרח נמס בדצמבר', body: 'כיוונתי אור על גוש הקרח, והוא התחיל להתכווץ ולטפטף.' }) },
  { id: 'daylight', on: 'building.daylight', apply: (e, s) => { if (!s.p.daylightBuildings.includes(String(e.buildingId))) s.p.daylightBuildings.push(String(e.buildingId)); },
    entry: (e, s) => s.fired.includes('daylight:' + e.buildingId) ? null : (s.fired.push('daylight:' + e.buildingId), { kind: 'experiment', title: `אור בתוך ${e.name}`, body: `האור נכנס דרך החלון אל ${e.name}. בפנים נהיה בהיר.` }) },
  { id: 'met', on: 'npc.met', apply: (e, s) => { if (!s.p.met.includes(String(e.npc))) s.p.met.push(String(e.npc)); },
    entry: (e) => ({ kind: 'person', title: String(e.name), body: String(e.role ?? '') }) },
  { id: 'thanks', on: 'npc.thanks', entry: (e) => ({ kind: 'person', title: `תודה מ${e.name}`, body: `האור הגיע אל ${e.buildingName}.` }) },
  { id: 'gift', on: 'npc.received', apply: (_e, s) => { s.p.gifts++; }, entry: (e) => ({ kind: 'person', title: `מתנה ל${e.name}`, body: `נתתי ל${e.name} את ${e.item}.` }) },
  { id: 'zone', on: 'zone.entered', apply: (e, s) => { if (!s.p.zones.includes(String(e.zone))) s.p.zones.push(String(e.zone)); },
    entry: (e, s) => s.fired.includes('zone:' + e.zone) ? null : (s.fired.push('zone:' + e.zone), { kind: 'place', title: String(e.he), body: placeNote(String(e.zone)) }) },
  { id: 'idea', on: 'opportunity.noticed', entry: (e) => ({ kind: 'idea', title: String(e.title), body: String(e.body) }) },
  { id: 'opp-done', on: 'opportunity.done', entry: (e) => ({ kind: 'experiment', title: `הצלחתי: ${e.title}`, body: String(e.body ?? '') }), toast: 'משימה שבחרת – הושלמה!' },
];

function label(e: GameEvent) { return String(e.buildingName ?? e.entityName ?? e.label ?? e.materialHe ?? 'משהו'); }
function placeNote(z: string) {
  switch (z) {
    case 'ledge': return 'מדף על צלע ההר הצפונית. מכאן רואים את כל העיר מלמטה.';
    case 'square': return 'הכיכר של ריוקן. כל הבתים מסביב, והשמש לא מגיעה לכאן בחורף.';
    case 'river': return 'הנהר קפוא. הקרח מבריק במקומות מסוימים.';
    case 'northslope': return 'השביל עולה בזיגזג. ככל שעולים, השלג מבריק יותר.';
    case 'town': return 'הרחובות של ריוקן. בתי עץ צבעוניים, שלג על הגגות, וצל כל היום.';
    case 'southslope': return 'המדרון הדרומי, תלול ומיוער. ההר הזה מסתיר את השמש מהעיר.';
    case 'west': return 'תחנת הכוח בקצה העמק. צינורות ענקיים יורדים מההר.';
    default: return 'עוד מקום בעמק.';
  }
}
export function distinctAngles(ms: Measurement[]) {
  const set = new Set(ms.map((m) => Math.round(m.incidence / 5)));
  return set.size;
}

/** Pure rule evaluation (tested without a browser). Returns new entries. */
export function applyRules(s: NotebookState, e: GameEvent, t: string): { entries: NotebookEntry[]; toasts: string[] } {
  const entries: NotebookEntry[] = [], toasts: string[] = [];
  for (const r of RULES) {
    if (r.on !== e.type) continue;
    if (r.once && s.fired.includes(r.id)) continue;
    if (r.when && !r.when(e, s)) continue;
    r.apply?.(e, s);
    const en = r.entry?.(e, s);
    if (r.once) s.fired.push(r.id);
    if (en) {
      const entry: NotebookEntry = { id: `${r.id}:${s.entries.length}`, t, ...en };
      s.entries.push(entry); entries.push(entry);
      if (r.toast) toasts.push(r.toast);
    }
  }
  return { entries, toasts };
}

export class Notebook {
  state: NotebookState = { p: emptyProgress(), measurements: [], fired: [], entries: [] };
  lastProgressAt = 0;
  constructor(private g: Game) {
    g.bus.on('*', (e) => this.onEvent(e));
  }
  private onEvent(e: GameEvent) {
    const before = JSON.stringify(this.state.p);
    const { entries, toasts } = applyRules(this.state, e, this.g.clock.label());
    if (JSON.stringify(this.state.p) !== before) this.lastProgressAt = this.g.elapsed;
    if (!entries.length) return;
    store.set({ notebook: [...this.state.entries], notebookNew: store.get().notebookNew + entries.length });
    for (const t of toasts) toast(t, 'discovery');
    if (!toasts.length) toast('✎ נוסף משהו למחברת', 'info', 2500);
    this.g.audio.sfx('page');
  }
  load(s: NotebookState) { this.state = s; store.set({ notebook: [...s.entries], notebookNew: 0 }); }
}
