// Light transport by ray tracing against the real scene geometry.
// No surface is privileged: whatever a beam lands on becomes a receiver.
import * as THREE from 'three';
import { OPTICS, resolveFractions, type OpticalMaterial } from '../config/optics';
import { SUN_ANGULAR_DIAMETER } from '../math/optics';
import type { Entity } from '../entities/entities';

export interface Segment { from: THREE.Vector3; to: THREE.Vector3; power: number; color: THREE.Color; w0: number; w1: number; depth: number; source: string; open: boolean }
export interface Patch {
  point: THREE.Vector3; normal: THREE.Vector3; axis: THREE.Vector3; power: number; color: THREE.Color;
  w: number; h: number; kind: 'diffuse' | 'spectrum' | 'focus'; key: string;
}
export interface Receipt {
  key: string; power: number; heat: number; point: THREE.Vector3; normal: THREE.Vector3; material: string; materialHe: string;
  tags: string[]; label?: string; buildingId?: string; windowIndex?: number; entityUid?: string; npcId?: string;
  reflections: number; source: string; incidenceDeg: number; direct: boolean;
}
export interface MirrorReading { uid: string; lit: boolean; facing: boolean; incidence: number; reflection: number; outDir: THREE.Vector3 | null; blockedBy?: string }

export interface LightResult {
  segments: Segment[]; patches: Patch[]; receipts: Map<string, Receipt>; mirrors: Map<string, MirrorReading>;
  chains: { source: string; reflections: number; terminalKey: string | null; terminalLabel?: string }[];
}

export interface LightEnv {
  sunDir: THREE.Vector3; // toward the sun
  sunPower: number; // 0..1
  targets: THREE.Object3D[]; // everything a ray can hit
  sources: Entity[]; // entities that may redirect or emit light
  zoneOf?: (p: THREE.Vector3) => string;
  maxDepth?: number;
}

const ray = new THREE.Raycaster();
(ray as any).firstHitOnly = true;
const tmpQ = new THREE.Quaternion();

interface HitInfo { point: THREE.Vector3; normal: THREE.Vector3; distance: number; object: THREE.Object3D; optic: any }

const TRANSPARENT = new Set(['glass', 'lens', 'prism', 'windowGlass']);

export function castRay(origin: THREE.Vector3, dir: THREE.Vector3, far: number, targets: THREE.Object3D[], excludeUid?: string, skipTransparent = false): HitInfo | null {
  ray.set(origin, dir); ray.near = 0; ray.far = far;
  const hits = ray.intersectObjects(targets, false);
  for (const h of hits) {
    const optic = h.object.userData.optic ?? (h.object as any).parent?.userData?.optic;
    if (!optic) continue;
    if (excludeUid && h.object.userData.entityUid === excludeUid) continue;
    if (skipTransparent && TRANSPARENT.has(optic.optical)) continue;
    let n: THREE.Vector3;
    if (h.face) {
      n = h.face.normal.clone();
      const im = h.object as THREE.InstancedMesh;
      if (im.isInstancedMesh && h.instanceId !== undefined) {
        const m = new THREE.Matrix4(); im.getMatrixAt(h.instanceId, m);
        n.transformDirection(new THREE.Matrix4().multiplyMatrices(h.object.matrixWorld, m));
      } else n.transformDirection(h.object.matrixWorld);
    } else n = dir.clone().negate();
    if (n.dot(dir) > 0 && !(optic.optical === 'glass' || optic.optical === 'lens' || optic.optical === 'prism' || optic.optical === 'ice' || optic.optical === 'windowGlass')) n.negate();
    return { point: h.point.clone(), normal: n.normalize(), distance: h.distance, object: h.object, optic };
  }
  return null;
}

/** Is `p` in direct sunlight? */
export function inSun(p: THREE.Vector3, sunDir: THREE.Vector3, targets: THREE.Object3D[], excludeUid?: string): boolean {
  if (sunDir.y <= -0.01) return false;
  return castRay(p, sunDir, 1600, targets, excludeUid, true) === null; // sunlight passes through glass
}

function materialAt(h: HitInfo, dir: THREE.Vector3, zone: string, sourceUid?: string): { key: string; mat: OpticalMaterial } {
  let key: string = h.optic.optical;
  if (key === 'terrain') key = h.normal.y < 0.78 ? 'rock' : zone === 'river' ? 'ice' : 'snow';
  let mat = OPTICS[key] ?? OPTICS.stone;
  if (mat.oneSided && h.optic.entityUid) {
    // only the silvered front reflects
    const faceN = new THREE.Vector3(0, 0, 1).applyQuaternion(h.object.getWorldQuaternion(tmpQ));
    if (faceN.dot(dir) > 0) { key = 'mirrorBack'; mat = OPTICS.mirrorBack; }
  }
  void sourceUid;
  return { key, mat };
}

function receiptKey(h: HitInfo, zone: string): string {
  const o = h.optic;
  if (o.npcId) return 'npc:' + o.npcId;
  if (o.entityUid) return 'ent:' + o.entityUid;
  if (o.buildingId) {
    if (o.windowIndex !== undefined) return `bld:${o.buildingId}:win:${o.windowIndex}`;
    return `bld:${o.buildingId}:${(o.tags as string[])[0] ?? 'part'}`;
  }
  const t = (o.tags as string[])?.[0] ?? 'surface';
  if (t === 'ground' || t === 'square') return `ground:${zone}:${Math.round(h.point.x / 6)},${Math.round(h.point.z / 6)}`;
  return `${t}:${Math.round(h.point.x)},${Math.round(h.point.y)},${Math.round(h.point.z)}`;
}

const WHITE = new THREE.Color('#fff1d6');
const SPECTRUM = ['#ff3030', '#ff9020', '#ffee30', '#40ff50', '#30c8ff', '#4050ff', '#a030ff'].map((c) => new THREE.Color(c));

export function simulateLight(env: LightEnv): LightResult {
  const res: LightResult = { segments: [], patches: [], receipts: new Map(), mirrors: new Map(), chains: [] };
  const maxDepth = env.maxDepth ?? 8;
  const zoneOf = env.zoneOf ?? (() => 'town');
  const sun = env.sunDir.clone().normalize();
  const incoming = sun.clone().negate();

  const addReceipt = (r: Receipt) => {
    const prev = res.receipts.get(r.key);
    if (!prev) res.receipts.set(r.key, r);
    else { prev.power += r.power; prev.heat += r.heat; prev.reflections = Math.max(prev.reflections, r.reflections); }
  };

  const trace = (origin: THREE.Vector3, dir: THREE.Vector3, power: number, color: THREE.Color, width: number, spread: number, depth: number, source: string, excludeUid: string | undefined, travelled: number, chain: { terminalKey: string | null; terminalLabel?: string; reflections: number }) => {
    if (power < 0.015 || depth > maxDepth) return;
    const far = Math.max(5, 900 - travelled);
    const h = castRay(origin, dir, far, env.targets, excludeUid);
    const end = h ? h.point : origin.clone().addScaledVector(dir, Math.min(far, 260));
    const d = h ? h.distance : Math.min(far, 260);
    const div = SUN_ANGULAR_DIAMETER + spread;
    res.segments.push({ from: origin.clone(), to: end.clone(), power, color: color.clone(), w0: width, w1: width + d * div, depth, source, open: !h });
    if (!h) { chain.terminalKey = null; return; }

    const zone = zoneOf(h.point);
    const { key: matKey, mat } = materialAt(h, dir, zone, excludeUid);
    const cosI = Math.abs(dir.dot(h.normal));
    const fr = resolveFractions(mat, cosI);
    const beamW = width + d * div;
    const key = receiptKey(h, zone);
    const incidenceDeg = THREE.MathUtils.radToDeg(Math.acos(Math.min(1, cosI)));
    // Irradiance-like measure: power spread over the footprint (bigger, slanted patches are dimmer)
    const footprint = Math.max(0.05, (beamW * beamW) / Math.max(0.15, cosI));
    const irr = power / Math.max(0.6, footprint);
    addReceipt({
      key, power: irr, heat: irr * fr.abs, point: h.point.clone(), normal: h.normal.clone(), material: matKey, materialHe: mat.he,
      tags: [...((h.optic.tags as string[]) ?? []), 'zone:' + zone], label: h.optic.label, buildingId: h.optic.buildingId, windowIndex: h.optic.windowIndex,
      entityUid: h.optic.entityUid, npcId: h.optic.npcId, reflections: chain.reflections, source, incidenceDeg, direct: false,
    });
    chain.terminalKey = key; chain.terminalLabel = h.optic.label ?? mat.he;

    // visible light patch (diffuse scatter)
    const diffP = power * (fr.diff + 0.25 * fr.abs);
    if (diffP > 0.01 && !mat.prism && !mat.lens) {
      const axis = dir.clone().addScaledVector(h.normal, -dir.dot(h.normal));
      if (axis.lengthSq() < 1e-6) axis.set(1, 0, 0).cross(h.normal);
      axis.normalize();
      res.patches.push({ point: h.point.clone(), normal: h.normal.clone(), axis, power: diffP / Math.max(0.6, footprint) * 1.2, color: color.clone(), w: beamW, h: beamW / Math.max(0.15, cosI), kind: 'diffuse', key });
    }
    // specular reflection: the law of reflection
    if (fr.spec * power > 0.02) {
      const r = dir.clone().addScaledVector(h.normal, -2 * dir.dot(h.normal)).normalize();
      const sub = { terminalKey: null as string | null, reflections: chain.reflections + 1 };
      trace(h.point.clone().addScaledVector(h.normal, 0.01), r, power * fr.spec, color, beamW, spread + mat.spread, depth + 1, source, h.optic.entityUid, travelled + d, sub);
      if (fr.spec > 0.5) { chain.terminalKey = sub.terminalKey; chain.reflections = sub.reflections; (chain as any).terminalLabel = (sub as any).terminalLabel; }
    }
    // transmission
    if (fr.trans * power > 0.02) {
      if (mat.lens) traceLens(h, dir, power * fr.trans, color, beamW, depth, source, travelled + d, chain);
      else if (mat.prism) tracePrism(h, dir, power * fr.trans, beamW, depth, source, travelled + d);
      else if (matKey === 'windowGlass') { /* light enters the room: the window receipt above carries it */ }
      else if (h.optic.entityUid) trace(h.point.clone().addScaledVector(dir, 0.06), dir.clone(), power * fr.trans, color, beamW, spread, depth + 1, source, h.optic.entityUid, travelled + d, chain);
    }
  };

  const traceLens = (h: HitInfo, dir: THREE.Vector3, power: number, color: THREE.Color, beamW: number, depth: number, source: string, travelled: number, chain: any) => {
    const f = OPTICS.lens.lens!.focal;
    const lensD = 0.2;
    const center = h.object.getWorldPosition(new THREE.Vector3());
    const captured = Math.min(1, (lensD * lensD) / Math.max(lensD * lensD, beamW * beamW));
    const p = power * captured;
    const q = castRay(center.clone().addScaledVector(dir, 0.05), dir, 40, env.targets, h.optic.entityUid);
    const dist = q ? q.distance + 0.05 : 40;
    const spot = Math.abs(dist - f) * (lensD / f) + f * SUN_ANGULAR_DIAMETER + 0.004;
    const end = q ? q.point : center.clone().addScaledVector(dir, Math.min(dist, 3));
    res.segments.push({ from: center.clone(), to: end.clone(), power: p, color: color.clone(), w0: lensD, w1: Math.max(spot, 0.01), depth: depth + 1, source, open: !q });
    if (!q) return;
    const zone = zoneOf(q.point);
    const { key: mk, mat } = materialAt(q, dir, zone);
    const fr = resolveFractions(mat, Math.abs(dir.dot(q.normal)));
    const conc = Math.min(400, (lensD * lensD) / (spot * spot));
    const key = receiptKey(q, zone);
    const irr = p * conc / Math.max(1, (lensD * lensD) / 0.04); // normalised
    addReceipt({ key, power: irr, heat: irr * fr.abs * 3, point: q.point.clone(), normal: q.normal.clone(), material: mk, materialHe: mat.he,
      tags: [...((q.optic.tags as string[]) ?? []), 'zone:' + zone, 'focused'], label: q.optic.label, buildingId: q.optic.buildingId, windowIndex: q.optic.windowIndex,
      entityUid: q.optic.entityUid, npcId: q.optic.npcId, reflections: chain.reflections, source, incidenceDeg: 0, direct: false });
    const axis = new THREE.Vector3(1, 0, 0).cross(q.normal).normalize();
    res.patches.push({ point: q.point.clone(), normal: q.normal.clone(), axis, power: Math.min(8, 0.5 + irr), color: color.clone(), w: Math.max(0.02, spot), h: Math.max(0.02, spot), kind: 'focus', key });
  };

  const tracePrism = (h: HitInfo, dir: THREE.Vector3, power: number, beamW: number, depth: number, source: string, travelled: number) => {
    // Dispersion by a 60-degree crown-glass prism near minimum deviation: red bends least (~38.3 deg), violet most (~40 deg).
    const axis = new THREE.Vector3(0, 0, 1).applyQuaternion(h.object.getWorldQuaternion(tmpQ)).normalize();
    const perp = 1 - Math.abs(axis.dot(dir));
    if (perp < 0.3) return;
    const center = h.object.getWorldPosition(new THREE.Vector3());
    const ns = [1.513, 1.516, 1.519, 1.522, 1.526, 1.529, 1.532];
    let first: { q: HitInfo; dir: THREE.Vector3 } | null = null, last: { q: HitInfo; dir: THREE.Vector3 } | null = null;
    ns.forEach((n, i) => {
      const dev = 2 * Math.asin(n * Math.sin(Math.PI / 6)) - Math.PI / 3;
      const out = dir.clone().applyAxisAngle(axis, dev).normalize();
      const q = castRay(center.clone().addScaledVector(out, 0.12), out, 60, env.targets, h.optic.entityUid);
      const end = q ? q.point : center.clone().addScaledVector(out, 6);
      res.segments.push({ from: center.clone(), to: end, power: (power / 7) * 1.6, color: SPECTRUM[i].clone(), w0: 0.03, w1: 0.03 + (q?.distance ?? 6) * 0.004, depth: depth + 1, source, open: !q });
      if (q) { if (!first) first = { q, dir: out }; last = { q, dir: out }; }
    });
    const a = first as { q: HitInfo; dir: THREE.Vector3 } | null, b = last as { q: HitInfo; dir: THREE.Vector3 } | null;
    if (a && b) {
      const mid = a.q.point.clone().lerp(b.q.point, 0.5);
      const spanAxis = b.q.point.clone().sub(a.q.point);
      const w = Math.max(0.08, spanAxis.length() + 0.06);
      const n = a.q.normal.clone();
      const ax = spanAxis.lengthSq() > 1e-6 ? spanAxis.addScaledVector(n, -spanAxis.dot(n)).normalize() : new THREE.Vector3(1, 0, 0).cross(n).normalize();
      const zone = zoneOf(mid);
      const key = receiptKey(a.q, zone);
      res.patches.push({ point: mid, normal: n, axis: ax, power: Math.min(3, power * 1.5), color: WHITE.clone(), w, h: Math.max(0.06, beamW * 0.4), kind: 'spectrum', key });
      addReceipt({ key, power: power * 0.6, heat: 0, point: mid, normal: n, material: 'spectrum', materialHe: 'קשת צבעים', tags: [...((a.q.optic.tags as string[]) ?? []), 'zone:' + zone, 'spectrum'],
        label: a.q.optic.label, buildingId: a.q.optic.buildingId, entityUid: a.q.optic.entityUid, npcId: a.q.optic.npcId, reflections: 0, source, incidenceDeg: 0, direct: false });
    }
    void travelled;
  };

  // ---- sources ----
  for (const e of env.sources) {
    if (e.state === 'stored') continue;
    const face = e.parts.face;
    if (!face) continue;
    const n = e.faceNormal(new THREE.Vector3());
    const c = e.faceCenter(new THREE.Vector3());
    const mkey = (face.userData.optic?.optical as string) ?? '';
    const mat = OPTICS[mkey];

    // emitters (lantern)
    if (e.def.emitter) {
      if (e.on) {
        const col = new THREE.Color(e.def.emitter.color);
        const chain = { terminalKey: null as string | null, reflections: 0 };
        trace(c.clone().addScaledVector(n, 0.03), n.clone(), e.def.emitter.power, col, 0.12, THREE.MathUtils.degToRad(e.def.emitter.spreadDeg), 0, e.uid, e.uid, 600, chain);
        res.chains.push({ source: e.uid, ...chain });
      }
      continue;
    }
    if (!mat || env.sunPower <= 0.01) {
      if (mat?.specular) res.mirrors.set(e.uid, { uid: e.uid, lit: false, facing: false, incidence: 0, reflection: 0, outDir: null });
      continue;
    }
    if (mat.lens || mat.prism) {
      // sunlight passing through a lens or prism
      const lit = inSun(c, sun, env.targets, e.uid);
      if (!lit) continue;
      const fake: HitInfo = { point: c.clone(), normal: n.clone(), distance: 0, object: face, optic: face.userData.optic };
      const chain = { terminalKey: null as string | null, reflections: 0 };
      if (mat.lens) traceLens(fake, incoming, env.sunPower * 0.92, WHITE, 0.2, 0, e.uid, 0, chain);
      else tracePrism(fake, incoming, env.sunPower * 0.9, 0.15, 0, e.uid, 0);
      res.chains.push({ source: e.uid, ...chain });
      continue;
    }
    const facing = mat.oneSided ? n.dot(sun) > 0.01 : true;
    const nFacing = n.dot(sun) >= 0 ? n.clone() : n.clone().negate();
    const cosI = Math.abs(nFacing.dot(sun));
    const fr = resolveFractions(mat, cosI);
    if (fr.spec < 0.02) continue;
    const lit = facing && inSun(c.clone().addScaledVector(nFacing, 0.04), sun, env.targets, e.uid);
    const out = incoming.clone().addScaledVector(nFacing, -2 * incoming.dot(nFacing)).normalize();
    const inc = THREE.MathUtils.radToDeg(Math.acos(Math.min(1, cosI)));
    // angle of reflection measured from the same normal
    const refl = THREE.MathUtils.radToDeg(Math.acos(Math.min(1, Math.abs(out.dot(nFacing)))));
    res.mirrors.set(e.uid, { uid: e.uid, lit, facing, incidence: inc, reflection: refl, outDir: lit ? out : null });
    if (!lit) continue;
    const [w, hgt] = e.def.size;
    const area = w * hgt;
    const power = env.sunPower * fr.spec * Math.min(1, area) * (0.35 + 0.65 * cosI);
    const chain = { terminalKey: null as string | null, reflections: 1 };
    trace(c.clone().addScaledVector(nFacing, 0.02), out, power, WHITE, Math.sqrt(area * Math.max(0.2, cosI)), mat.spread, 1, e.uid, e.uid, 0, chain);
    res.chains.push({ source: e.uid, ...chain });
  }
  return res;
}
