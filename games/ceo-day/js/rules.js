// The rules of the day. No drawing and no language model in here, so a script can play a thousand days (tools/sim.mjs).
// The model only LISTENS: it reports what the CEO decided and who it helps or hurts. These rules decide what that is worth.
export const min = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
export const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60)).padStart(2, '0');
export const KEYS = ['trust', 'growth', 'people', 'focus'];
export const T = {
  start: '08:20', gauge: 46,      // every gauge starts here, 0 to 100
  walk: 4,                        // minutes to get from one place to another
  ask: 6,                         // THE signature rule: every time you speak in a meeting, six minutes pass
  cap: 12, capSum: 20,            // the most one decision can move one gauge, and all gains together
  price: -5,                      // no decision is free: if the model saw no cost, the meeting's own cost applies
  blind: .5,                      // gains when a fact that matters was still hidden from you
  secret: 3,                      // trust for each thing people chose to tell you
  vague: { trust: -4, focus: -6 },// leaving without a decision people can repeat
  line: { avg: 51, low: 33 },     // what the board wants to see
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Day {
  constructor(meetings, saved) {
    this.M = meetings;
    this.S = saved ? structuredClone(saved) : { t: min(T.start), g: Object.fromEntries(KEYS.map(k => [k, T.gauge])), done: {}, known: [], log: [], talk: null, over: null };
  }
  clock() { return hhmm(this.S.t); }
  // walk to a meeting; early arrivals wait for it. Returns what closed on the way (perhaps the meeting itself)
  go(id) { const m = this.get(id), lost = this.pass(T.walk); while (!this.S.done[id] && !this.open().includes(m) && this.S.t < min(m.to)) lost.push(...this.pass(1)); return lost; }
  get(id) { return this.M.find(m => m.id === id); }
  open() { const rest = this.M.some(m => !m.final && !this.S.done[m.id]); // the board receives you early when nothing else is left
    return this.M.filter(m => !this.S.done[m.id] && (m.final ? this.S.t >= min(m.at) || !rest : this.S.t >= min(m.at) && this.S.t < min(m.to))); }
  todo() { return this.M.filter(m => !this.S.done[m.id] && this.S.t < min(m.to)); }
  move(fx, id, why) {
    const real = {};
    for (const k of KEYS) { const v = Math.round(fx[k] || 0); if (!v) continue; const o = this.S.g[k]; this.S.g[k] = clamp(o + v, 0, 100); real[k] = this.S.g[k] - o; }
    this.S.log.push({ t: this.S.t, id, why, fx: real }); return real;
  }
  pass(minutes) { // returns the meetings that closed while you were elsewhere
    const lost = []; this.S.t += minutes;
    for (const m of this.M) if (!this.S.done[m.id] && this.S.talk?.id !== m.id && this.S.t >= min(m.to) && m.miss) {
      this.S.done[m.id] = { missed: true, summary: m.miss.text }; this.move(m.miss.fx, m.id, m.miss.text); lost.push(m);
    }
    return lost;
  }
  enter(id) { this.S.talk = { id, turns: 0 }; }
  speak() { this.S.talk.turns++; return this.pass(T.ask); }
  learn(id) { const m = this.get(this.S.talk.id), k = m.people.find(p => p === id && m.agent[p].secret); if (!k || this.S.known.includes(m.id + ':' + k)) return false; this.S.known.push(m.id + ':' + k); this.move({ trust: T.secret }, m.id, 'They told you what they were hiding'); return true; }
  hidden(m) { return (m.matters || []).filter(p => !this.S.known.includes(m.id + ':' + p)); }
  // d = { summary, clear, fx:{gauge:number}, why:{gauge:text} } as the model reported it
  weigh(m, d) {
    if (!d || !d.clear) return { fx: { ...T.vague }, blind: false, vague: true };
    const fx = {}; let up = 0;
    for (const k of KEYS) { const v = clamp(Math.round(+d.fx?.[k] || 0), -T.cap, T.cap); if (v) fx[k] = v; if (v > 0) up += v; }
    if (up > T.capSum) for (const k in fx) if (fx[k] > 0) fx[k] = Math.floor(fx[k] * T.capSum / up);
    if (up > 0 && !Object.values(fx).some(v => v < 0)) fx[m.cost] = Math.min(fx[m.cost] || 0, 0) + T.price;
    const blind = this.hidden(m).length > (m.matters || []).length - (m.need || 0); if (blind) for (const k in fx) if (fx[k] > 0) fx[k] = Math.ceil(fx[k] * T.blind);
    if (m.weight) for (const k in fx) fx[k] = Math.round(fx[k] * m.weight);
    return { fx, blind, vague: false };
  }
  decide(d) { const m = this.get(this.S.talk.id), w = this.weigh(m, d); w.fx = this.move(w.fx, m.id, d?.summary || 'You left without a decision'); this.S.done[m.id] = { summary: d?.summary || 'The CEO left without deciding.', vague: w.vague, blind: w.blind, why: d?.why || {}, fx: w.fx }; this.S.talk = null; return w; }
  // the last conversation: how honestly the CEO accounts for the day moves trust and focus, nothing else
  answer(s) { const c = v => clamp(Math.round(+v || 0), -8, 8); this.move({ trust: c(s?.honest), focus: c(s?.sharp) }, 'board', 'How you accounted for your day'); this.S.done.board = { summary: 'You answered to the board.' }; this.S.talk = null; this.finish(); }
  score() { const v = Object.values(this.S.g); return { avg: v.reduce((a, b) => a + b, 0) / v.length, low: Math.min(...v) }; }
  finish() { const s = this.score(); this.S.over = { win: s.avg >= T.line.avg && s.low >= T.line.low, ...s, weak: KEYS.reduce((a, b) => this.S.g[a] <= this.S.g[b] ? a : b) }; }
}
