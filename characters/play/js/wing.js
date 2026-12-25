// The paraglider: a curved, inflated wing in coloured cells, its lines, and the seat the flyer hangs in.
import * as T from 'three';
export const PIVOT = 2.3; // loops and rolls turn around this height, between the flyer and the wing
export function wing(tall = 1.7) {
  const root = new T.Group(), N = 26, SUB = 4, M = 18, TH = 1.02, R = 3.7, TOP = 5.5, pos = [], col = [], ix = [], under = [], COL = ['#0f7c86', '#f6efe0', '#f2b84b'].map(c => new T.Color(c));
  const at = (u, v) => { // u: tip to tip, v: once around the section
    const cell = Math.abs(Math.sin(u * N / 2 * Math.PI)), chord = 1.95 * Math.sqrt(1 - .82 * u * u), a = v * 2 * Math.PI, x = (1 + Math.cos(a)) / 2, y = Math.sign(Math.sin(a)) * .55 * (.2969 * Math.sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1036 * x ** 4) * (Math.sin(a) > 0 ? 1.15 : .55), t = y * chord + Math.sign(Math.sin(a) + 1e-6) * cell * .045 * Math.sqrt(x * (1 - x) * 4), r = R + t, w = u * TH;
    return new T.Vector3(Math.sin(w) * r * 1.12, TOP - R + Math.cos(w) * r, (.42 - x) * chord + .35); };
  const n = N * SUB; for (let i = 0; i <= n; i++) for (let j = 0; j <= M; j++) { const u = i / n * 2 - 1, p = at(u, j / M); pos.push(p.x, p.y, p.z); const k = Math.min(N - 1, Math.floor(i / SUB)), e = Math.min(k, N - 1 - k), c = e < 2 ? COL[2] : e === 5 || e === 6 ? COL[1] : COL[0]; col.push(c.r, c.g, c.b); }
  for (let i = 0; i < n; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals();
  const cloth = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: T.DoubleSide, emissive: '#ffffff', emissiveIntensity: .0 }), top = new T.Mesh(g, cloth); top.castShadow = true; top.frustumCulled = false; root.add(top);
  // light comes through thin cloth: add a little of its own colour on the shaded side
  cloth.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*.16;\n#include <opaque_fragment>'); };
  const lines = [], hip = tall * .62; for (const s of [-1, 1]) { const riser = new T.Vector3(s * .27, tall * 1.16, .06); lines.push(new T.Vector3(s * .17, hip, 0), riser); for (const v of [.62, .84]) for (let k = 0; k < 4; k++) { const knot = at(s * (.16 + k * .24), v).lerp(riser, .36); lines.push(riser, knot); for (const d of [-.055, .055]) lines.push(knot, at(s * (.16 + k * .24) + d, v)); } }
  const lg = new T.BufferGeometry().setFromPoints(lines), lm = new T.LineSegments(lg, new T.LineBasicMaterial({ color: '#33424a', transparent: true, opacity: .75 })); lm.frustumCulled = false; root.add(lm);
  const dark = new T.MeshStandardMaterial({ color: '#d9962f', roughness: .75 }), seat = new T.Mesh(new T.SphereGeometry(1, 28, 18), dark); seat.scale.set(.25, .1, .27); seat.position.set(0, tall * .485, .1); const back = new T.Mesh(new T.SphereGeometry(1, 28, 18), dark); back.scale.set(.17, .17, .08); back.position.set(0, tall * .585, -.2); back.rotation.x = -.16; root.add(seat, back); for (const m of [seat, back]) m.castShadow = true;
  for (const s of [-1, 1]) { const b = new T.Mesh(new T.CylinderGeometry(.014, .014, 1, 8), dark), a = new T.Vector3(s * .16, tall * .5, .06), c = new T.Vector3(s * .27, tall * 1.16, .06); b.position.copy(a).add(c).multiplyScalar(.5); b.scale.y = a.distanceTo(c); b.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), c.sub(a).normalize()); root.add(b); }
  root.visible = false; return root; }
