// Moves the bones of a person: walk, run (above 3.5 m/s), stand, talk, ride.
// In-house rigging for realistic character models (for example the ones generated in Spline).
// Takes a plain, unrigged standing figure and, in the browser, gives it a skeleton, skin weights and
// walk / idle / talk motion. No outside rigging service, account or credits.
//
//   const body = rigBody(gltfScene, { height: 1.68 });   scene.add(body.g);
//   every frame: animate(body, dt, speedInMetresPerSecond, time);   body.talk = seconds to gesture
//
// The figure must stand upright facing +Z. Arms stay with the chest (these characters hold a mug,
// a camera or a lantern), so the legs, hips, chest and head are what move.
import * as T from "three";

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;

// Joint heights as fractions of the figure's height. Override per character in opts.joints.
const JOINTS = { ankle: 0.055, knee: 0.27, hip: 0.5, waist: 0.6, chest: 0.71, neck: 0.835, legGap: 0.055 };

export function rigBody(source, opts = {}) {
  const J = { ...JOINTS, ...(opts.joints || {}) };
  let src = null;
  source.updateMatrixWorld(true);
  source.traverse((m) => { if (m.isMesh && !src) src = m });
  if (!src) throw Error("no mesh in model");
  // Bake the model into plain float positions: feet on the ground, centred, scaled to the wanted height.
  const from = src.geometry, n = from.attributes.position.count, v = new T.Vector3();
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), box = new T.Box3();
  const normalMatrix = new T.Matrix3().getNormalMatrix(src.matrixWorld);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(from.attributes.position, i).applyMatrix4(src.matrixWorld); v.toArray(pos, i * 3); box.expandByPoint(v) }
  if (from.attributes.normal) for (let i = 0; i < n; i++) v.fromBufferAttribute(from.attributes.normal, i).applyMatrix3(normalMatrix).normalize().toArray(nor, i * 3);
  const H = box.max.y - box.min.y, k = (opts.height || 1.7) / H, cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
  // the legs are centred under the feet, which is steadier than the whole box (hoods and props stick out)
  let fx = 0, fz = 0, fn = 0;
  for (let i = 0; i < n; i++) if (pos[i * 3 + 1] - box.min.y < H * 0.08) { fx += pos[i * 3]; fz += pos[i * 3 + 2]; fn++ }
  const ox = fn ? fx / fn : cx, oz = fn ? fz / fn : cz;
  for (let i = 0; i < n; i++) { pos[i * 3] = (pos[i * 3] - ox) * k; pos[i * 3 + 1] = (pos[i * 3 + 1] - box.min.y) * k; pos[i * 3 + 2] = (pos[i * 3 + 2] - oz) * k }
  const h = H * k;
  if (opts.shape) opts.shape(pos, n, h);

  // Skeleton
  const bone = (name, parent, x, y, z) => { const b = new T.Bone(); b.name = name; b.userData.rest = new T.Vector3(x, y, z); if (parent) { parent.add(b); b.position.copy(b.userData.rest).sub(parent.userData.rest) } else b.position.set(x, y, z); return b };
  const hips = bone("hips", null, 0, J.hip * h, 0), waist = bone("waist", hips, 0, J.waist * h, 0), chest = bone("chest", waist, 0, J.chest * h, 0), head = bone("head", chest, 0, J.neck * h, 0);
  const leg = (s) => { const thigh = bone("thigh" + s, hips, s * J.legGap * h, J.hip * h, 0), shin = bone("shin" + s, thigh, s * J.legGap * h, J.knee * h, 0), foot = bone("foot" + s, shin, s * J.legGap * h, J.ankle * h, 0); return { thigh, shin, foot } };
  const L = leg(-1), R = leg(1);
  const bones = [hips, waist, chest, head, L.thigh, L.shin, L.foot, R.thigh, R.shin, R.foot];
  const B = Object.fromEntries(bones.map((b, i) => [b.name, i]));

  // Skin weights: a blend up the body, and a left/right blend below the hips.
  const skinIndex = new Uint16Array(n * 4), skinWeight = new Float32Array(n * 4), headHalf = (opts.headWidth || 0.085) * h;
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3], y = pos[i * 3 + 1] / h, w = {};
    let wHead = smooth(J.neck - 0.02, J.neck + 0.03, y) * (1 - smooth(headHalf, headHalf * 1.5, Math.abs(x)) * (1 - smooth(J.neck + 0.03, J.neck + 0.1, y)));
    const wChest = smooth(J.waist + 0.01, J.chest, y), wWaist = smooth(J.hip, J.waist, y);
    w.head = wHead; w.chest = (1 - wHead) * wChest; w.waist = (1 - wHead) * (1 - wChest) * wWaist;
    const below = 1 - w.head - w.chest - w.waist;
    if (below > 0.001) {
      // the trunk hands over to the legs from the hip line down to mid thigh; a long coat follows the legs there
      const toLegs = 1 - smooth(J.hip - 0.13, J.hip + 0.01, y);
      w.hips = below * (1 - toLegs);
      const legs = below * toLegs;
      if (legs > 0.001) {
        const band = lerp(0.008, 0.03, smooth(J.knee, J.hip, y)) * h, right = smooth(-band, band, x);
        const toShin = 1 - smooth(J.knee - 0.035, J.knee + 0.035, y), toFoot = 1 - smooth(J.ankle - 0.01, J.ankle + 0.04, y);
        for (const [s, side] of [["-1", 1 - right], ["1", right]]) {
          w["thigh" + s] = legs * side * (1 - toShin); w["shin" + s] = legs * side * toShin * (1 - toFoot); w["foot" + s] = legs * side * toShin * toFoot;
        }
      }
    }
    const top = Object.entries(w).filter((e) => e[1] > 0.003).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((t, e) => t + e[1], 0);
    top.forEach(([name, value], j) => { skinIndex[i * 4 + j] = B[name]; skinWeight[i * 4 + j] = value / sum });
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  if (from.attributes.normal) geo.setAttribute("normal", new T.BufferAttribute(nor, 3));
  if (from.attributes.uv) geo.setAttribute("uv", from.attributes.uv);
  geo.setIndex(from.index);
  geo.setAttribute("skinIndex", new T.BufferAttribute(skinIndex, 4));
  geo.setAttribute("skinWeight", new T.BufferAttribute(skinWeight, 4));
  if (!from.attributes.normal) geo.computeVertexNormals();
  // The lower edge of the coat has no bones. It waves in the shader, more at the back, as fast as the figure runs.
  const wave = { flap: { value: 0 }, beat: { value: 0 }, tall: { value: h } }, cloth = src.material.clone();
  cloth.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, wave);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float flap,beat,tall;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
      float up=transformed.y/tall,hem=smoothstep(.33,.39,up)*(1.-smoothstep(.43,.56,up))*flap*(transformed.z<0.?1.:.45);
      transformed.z-=hem*(.035+.03*sin(beat*17.+transformed.x*16.+up*20.));
      transformed.x+=hem*.014*sin(beat*13.+up*30.);`);
  };
  const mesh = new T.SkinnedMesh(geo, cloth);
  mesh.frustumCulled = false; // bones move the surface outside the rest-pose bounds
  const g = new T.Group();
  mesh.add(hips); g.add(mesh);
  mesh.bind(new T.Skeleton(bones));
  return { g, mesh, wave, h, hips, waist, chest, head, L, R, phase: 0, talk: 0, seed: (opts.seed ?? Math.random()) * 10, hipY: J.hip * h, triangles: (from.index ? from.index.count : n) / 3 };
}

// speed in m/s (0 standing). t: running time in seconds.
export function animate(P, dt, speed, t) {
  const run = Math.min(1, Math.max(0, (speed - 4.3) / 4.4)), amp = Math.min(1, speed / 1.3) * 0.42 * (1 + run * 0.95), idle = 1 - Math.min(1, speed / 0.4), tt = t + P.seed;
  P.phase += dt * speed * 3.1 / P.h * 1.7 * (1 - run * 0.45);
  const s = Math.sin(P.phase), c = Math.cos(P.phase);
  P.wave.flap.value += (Math.min(1, speed / 9) - P.wave.flap.value) * Math.min(1, dt * 6); P.wave.beat.value = tt;
  // legs: the thigh swings, the knee folds as the leg comes through, the foot stays near level
  for (const [leg, d] of [[P.L, 1], [P.R, -1]]) {
    const thigh = -amp * s * d - run * 0.14, knee = amp * (1.25 + run * 0.7) * Math.max(0, c * d) + amp * 0.1;
    leg.thigh.rotation.x = thigh; leg.shin.rotation.x = knee; leg.foot.rotation.x = -(thigh + knee) * 0.6;
  }
  // The hands stay in the pockets, so a run is told by the body: it leans in, springs, and rolls from the shoulders.
  // body: bob twice a stride, counter-twist of hips and chest, breathing and a slow weight shift when standing
  P.hips.position.y = P.hipY - (1 - Math.abs(c)) * 0.035 * amp * 2 + run * (Math.abs(c) * 0.075 - 0.02) + idle * Math.sin(tt * 1.6) * 0.004;
  P.hips.position.x = idle * Math.sin(tt * 0.45) * 0.012;
  P.hips.rotation.set(amp * 0.06 + run * 0.27, -s * 0.09 * amp, idle * Math.sin(tt * 0.45) * 0.02 + c * 0.03 * amp);
  P.waist.rotation.set(amp * 0.05 + run * 0.09, s * 0.07 * amp, -idle * Math.sin(tt * 0.45) * 0.012);
  P.chest.rotation.set(run * 0.05 * Math.abs(s), s * (0.1 + run * 0.16) * amp, -c * (0.02 + run * 0.07) * amp);
  P.chest.scale.setScalar(1 + idle * Math.sin(tt * 1.6) * 0.008);
  let nod = 0, turn = -s * 0.08 * amp + idle * Math.sin(tt * 0.31) * 0.16, tilt = idle * Math.sin(tt * 0.23) * 0.035;
  if (P.talk > 0) { P.talk -= dt; const k = Math.min(1, P.talk * 3); nod = (Math.sin(tt * 6) * 0.05 + 0.03) * k; tilt += Math.sin(tt * 2.3) * 0.05 * k; turn *= 1 - 0.6 * k; P.chest.rotation.x = Math.sin(tt * 3) * 0.02 * k }
  // The eyes stay on the road.
  P.head.rotation.set(nod - run * 0.26, turn - run * s * 0.1 * amp, tilt + run * c * 0.05 * amp);
}
