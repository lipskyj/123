// Generic state machine driven by data: { initial, states: { name: { on: {signal: next}, after: {seconds, to} } } }.
export const createMachine = (def) => ({ state: def.initial, since: 0 });
export function stepMachine(m, def, signals, dt) {
  m.since += dt;
  const st = def.states[m.state] || {};
  let next = null;
  for (const [sig, to] of Object.entries(st.on || {})) if (signals[sig]) { next = to; break; }
  if (!next && st.after && m.since >= st.after.seconds) next = st.after.to;
  if (next && next !== m.state) { const from = m.state; m.state = next; m.since = 0; return { from, to: next }; }
  return null;
}
