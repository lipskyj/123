// Reference light rule (side view): straight rays, equal-angle reflection, opaque blockers,
// a further bounce off anything tagged 'reflective', weakened by that surface's reflectance (from data). Used by the demo and the tests.
import { add, mul, dot, reflect, raySeg, facingNormal } from './geom.js';

export function createReferenceLight({ maxBounces = 2, reach = 3000, bounceLoss = 0.8 } = {}) {
  function trace(scene, p, r, ignore) {
    let best = null;
    for (const s of scene.segments) {
      if (ignore && s.owner === ignore) continue;
      const t = raySeg(p, r, s.a, s.b);
      if (t !== null && t < reach && (!best || t < best.t)) best = { t, seg: s };
    }
    return best ? { t: best.t, pt: add(p, mul(r, best.t)), seg: best.seg } : null;
  }
  function query(scene) {
    const d = scene.sun.dir;
    const back = mul(d, -1);
    const sunReaches = (pt, ignore) => !trace(scene, pt, back, ignore);
    const lit = new Map();
    const beams = scene.mirrors.map((m) => {
      const receives = sunReaches(m.pos, m.id) && scene.sun.alt > 0;
      const facing = dot(d, m.normal) < 0;
      const beam = { mirror: m.id, receives, facing, path: [m.pos], hits: [], groundSpot: null };
      if (!receives || !facing || (m.clean ?? 1) <= 0) return beam;
      let p = m.pos, dir = reflect(d, m.normal), ignore = m.id, intensity = (m.clean ?? 1) * (m.reflectance ?? 1);
      for (let b = 0; b < maxBounces; b++) {
        const h = trace(scene, p, dir, ignore);
        if (!h) { beam.path.push(add(p, mul(dir, reach))); beam.hits.push({ id: 'sky', tags: [], pt: null, intensity }); break; }
        beam.path.push(h.pt);
        beam.hits.push({ id: h.seg.owner, tags: h.seg.tags, pt: h.pt, intensity });
        lit.set(h.seg.owner, Math.max(lit.get(h.seg.owner) || 0, intensity));
        if (!beam.groundSpot && h.seg.tags.includes('ground')) beam.groundSpot = { id: h.seg.owner, pt: h.pt };
        if (!h.seg.tags.includes('reflective')) break;
        dir = reflect(dir, facingNormal(h.seg.a, h.seg.b, dir));
        p = h.pt; ignore = h.seg.owner; intensity *= h.seg.reflectance ?? bounceLoss;
      }
      return beam;
    });
    return { sun: scene.sun, beams, lit, sunReaches };
  }
  return { query, trace };
}
