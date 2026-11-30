// Utility scoring from a factor table (one row per factor, like the "planilla").
// Row: { id, who: [kinds] | undefined, action, sensor, sign: '+'|'-', points, trait?, invert? }
// A trait scales its row by trait / 50 (50 is neutral); invert uses (100 - trait) / 50.
export function scoreActions(actor, factors, sensors) {
  const sc = {};
  for (const f of factors) {
    if (f.who && !f.who.includes(actor.kind)) continue;
    const s = sensors[f.sensor];
    if (s === undefined) continue;
    let k = 1;
    if (f.trait) { const tv = actor.traits?.[f.trait] ?? 50; k = (f.invert ? 100 - tv : tv) / 50; }
    sc[f.action] = (sc[f.action] || 0) + (f.sign === '-' ? -1 : 1) * f.points * s * k;
  }
  return sc;
}
// Randomness 0 = always the best score (use for anything that teaches).
// Above 0 = softmax with a temperature in points, so close options vary and far ones do not.
export function chooseAction(scores, randomness, rng) {
  const keys = Object.keys(scores);
  if (!keys.length) return null;
  if (!randomness) return keys.reduce((a, b) => (scores[b] > scores[a] ? b : a));
  const temp = randomness / 4;
  const m = Math.max(...keys.map((k) => scores[k]));
  const ex = keys.map((k) => Math.exp((scores[k] - m) / temp));
  const sum = ex.reduce((a, b) => a + b, 0);
  let r = rng() * sum;
  for (let i = 0; i < keys.length; i++) { r -= ex[i]; if (r <= 0) return keys[i]; }
  return keys[keys.length - 1];
}
