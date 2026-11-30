// Tiny 2D vector helpers. Side view: x runs south (left) to north (right), y is height (up).
export const v = (x, y) => ({ x, y });
export const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
export const mul = (a, k) => ({ x: a.x * k, y: a.y * k });
export const dot = (a, b) => a.x * b.x + a.y * b.y;
export const len = (a) => Math.hypot(a.x, a.y);
export const norm = (a) => { const l = len(a) || 1; return { x: a.x / l, y: a.y / l }; };
export const fromDeg = (deg) => { const r = (deg * Math.PI) / 180; return { x: Math.cos(r), y: Math.sin(r) }; };
export const toDeg = (a) => (Math.atan2(a.y, a.x) * 180) / Math.PI;
// Law of reflection: the outgoing ray makes the same angle with the normal as the incoming one.
export const reflect = (d, n) => { const k = 2 * dot(d, n); return { x: d.x - k * n.x, y: d.y - k * n.y }; };
// Ray p + t*r against segment a-b. Returns t (>0) or null.
export function raySeg(p, r, a, b) {
  const s = { x: b.x - a.x, y: b.y - a.y };
  const den = r.x * s.y - r.y * s.x;
  if (Math.abs(den) < 1e-12) return null;
  const q = { x: a.x - p.x, y: a.y - p.y };
  const t = (q.x * s.y - q.y * s.x) / den;
  const u = (q.x * r.y - q.y * r.x) / den;
  return t > 1e-6 && u >= -1e-9 && u <= 1 + 1e-9 ? t : null;
}
// Unit normal of a segment, turned to face against the incoming ray direction r.
export function facingNormal(a, b, r) {
  const n = norm({ x: -(b.y - a.y), y: b.x - a.x });
  return dot(n, r) > 0 ? mul(n, -1) : n;
}
