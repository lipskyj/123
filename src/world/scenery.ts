// Seeded scenery: spruce/birch forests, boulders, street furniture, bridges and the sun-ledge deck.
import * as THREE from 'three';
import { Rng } from '../core/rng';
import { GEO, smoothstep } from './geography';
import type { PhysicsWorld } from '../engine/physics';
import type { WorldConfig } from '../config/world';
import { Textures } from '../engine/textures';
import type { BuildingSpec } from '../config/town';

export interface SceneryResult {
  group: THREE.Group;
  optical: THREE.Mesh[];
  lamps: THREE.Vector3[];
  benches: THREE.Vector3[];
  treeCount: number;
  rockCount: number;
}

function spruceGeometry(): THREE.BufferGeometry {
  // stacked cones with snow-tipped vertex colours
  const parts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(0.18, 0.28, 2.2, 6); trunk.translate(0, 1.1, 0);
  paint(trunk, new THREE.Color('#3d2b1f'));
  parts.push(trunk);
  const layers = 5;
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = 2.3 * (1 - t * 0.78), h = 2.6 - t * 0.6;
    const c = new THREE.ConeGeometry(r, h, 9, 1, true);
    c.translate(0, 1.6 + i * 1.45 + h / 2, 0);
    const pos = c.getAttribute('position');
    const col = new Float32Array(pos.count * 3);
    for (let k = 0; k < pos.count; k++) {
      const y = pos.getY(k) - (1.6 + i * 1.45);
      const top = y / h; // 0 bottom .. 1 tip
      const snow = smoothstep(0.35, 0.75, top) * 0.85 + (k % 3 === 0 ? 0.1 : 0);
      const g = new THREE.Color('#1f3a2c').lerp(new THREE.Color('#eef3f8'), Math.min(1, snow));
      col[k * 3] = g.r; col[k * 3 + 1] = g.g; col[k * 3 + 2] = g.b;
    }
    c.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push(c);
  }
  return merge(parts);
}

function paint(g: THREE.BufferGeometry, c: THREE.Color) {
  const n = g.getAttribute('position').count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

function merge(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const nonIdx = parts.map((p) => (p.index ? p.toNonIndexed() : p));
  let total = 0; nonIdx.forEach((p) => (total += p.getAttribute('position').count));
  const pos = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const p of nonIdx) {
    const pp = p.getAttribute('position'), cc = p.getAttribute('color');
    for (let i = 0; i < pp.count; i++) {
      pos[(o + i) * 3] = pp.getX(i); pos[(o + i) * 3 + 1] = pp.getY(i); pos[(o + i) * 3 + 2] = pp.getZ(i);
      col[(o + i) * 3] = cc.getX(i); col[(o + i) * 3 + 1] = cc.getY(i); col[(o + i) * 3 + 2] = cc.getZ(i);
    }
    o += pp.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function birchGeometry(): THREE.BufferGeometry {
  const trunk = new THREE.CylinderGeometry(0.12, 0.18, 6, 6); trunk.translate(0, 3, 0);
  paint(trunk, new THREE.Color('#e8e4dc'));
  const parts: THREE.BufferGeometry[] = [trunk];
  for (let i = 0; i < 6; i++) {
    const b = new THREE.CylinderGeometry(0.03, 0.06, 2.2, 4);
    b.translate(0, 1.1, 0); b.rotateZ(0.7 + (i % 2) * 0.2); b.rotateY((i / 6) * Math.PI * 2); b.translate(0, 3 + i * 0.45, 0);
    paint(b, new THREE.Color('#5a4a3e'));
    parts.push(b);
  }
  return merge(parts);
}

function rockGeometry(seed: number): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const r = new Rng(seed);
  const pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    v.multiplyScalar(0.75 + r.next() * 0.45); v.y *= 0.65;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  const ni = g.toNonIndexed(); ni.computeVertexNormals();
  const n = ni.getAttribute('normal'), col = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) {
    const s = smoothstep(0.45, 0.8, n.getY(i));
    const c = new THREE.Color('#57524d').lerp(new THREE.Color('#f1f5fa'), s);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  ni.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return ni;
}

export function buildScenery(cfg: WorldConfig, heightAt: (x: number, z: number) => number, phys: PhysicsWorld, buildings: BuildingSpec[]): SceneryResult {
  const group = new THREE.Group();
  const optical: THREE.Mesh[] = [];
  const rng = new Rng(cfg.seed).fork('scenery');
  const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });

  const blocked = (x: number, z: number, pad: number) => {
    for (const b of buildings) {
      const r = Math.hypot(b.w, b.d) / 2 + pad + 2;
      if (Math.hypot(x - b.x, z - b.z) < r) return true;
    }
    if (Math.abs(z + 5) < 5 + pad && Math.abs(x) < 210) return true;
    if (Math.abs(z + 48) < 4 + pad && Math.abs(x) < 160) return true;
    if (Math.abs(z - 56) < 4 + pad && x > -160 && x < 140) return true;
    if (x > GEO.square.x0 - 4 && x < GEO.square.x1 + 4 && z > GEO.square.z0 - 4 && z < GEO.square.z1 + 4) return true;
    if (Math.abs(z - GEO.riverZ(x)) < 7 + pad) return true;
    if (Math.hypot((x - GEO.ledge.x) / 46, (z - GEO.ledge.z) / 14) < 1) return true;
    if (Math.abs(x - GEO.deck.x) < 20 && Math.abs(z - GEO.deck.z) < 7) return true;
    return false;
  };

  // --- trees (instanced) ---
  const spruceG = spruceGeometry(), birchG = birchGeometry();
  const spruceT: THREE.Matrix4[] = [], birchT: THREE.Matrix4[] = [];
  const tries = Math.floor(4200 * cfg.vegetation.treeDensity);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  for (let i = 0; i < tries; i++) {
    const x = rng.range(-300, 300), z = rng.range(-320, 230);
    const h = heightAt(x, z);
    const slopeN = Math.abs(heightAt(x + 1, z) - heightAt(x - 1, z)) + Math.abs(heightAt(x, z + 1) - heightAt(x, z - 1));
    if (slopeN > 1.9) continue; // too steep (cliffs)
    const inTown = Math.abs(x) < 200 && z > -70 && z < 70;
    // keep a clear sightline between the sun ledge and the town below
    const sightline = z < -55 && z > -176 && Math.abs(x - 20) < 75;
    const density = sightline ? 0.04 : inTown ? 0.06 : z < -60 ? 0.55 : z > 75 ? 0.5 : 0.3;
    if (!rng.chance(density)) continue;
    if (blocked(x, z, 1.5)) continue;
    if (GEO.path.some(([px, pz]) => Math.hypot(x - px, z - pz) < 6)) continue;
    const sc = rng.range(0.7, 1.5) * (inTown ? 0.8 : 1);
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng.range(0, Math.PI * 2));
    p.set(x, h - 0.2, z); s.set(sc, sc * rng.range(0.9, 1.2), sc);
    const birch = rng.chance(z > -60 && z < 70 ? 0.4 : 0.12);
    (birch ? birchT : spruceT).push(m4.compose(p, q, s).clone());
    phys.add({ kind: 'cyl', cx: x, cz: z, r: 0.35 * sc, y0: h - 1, y1: h + 6 * sc, owner: 'tree' });
  }
  const spruces = new THREE.InstancedMesh(spruceG, vmat, spruceT.length);
  spruceT.forEach((m, i) => spruces.setMatrixAt(i, m));
  const birches = new THREE.InstancedMesh(birchG, vmat, birchT.length);
  birchT.forEach((m, i) => birches.setMatrixAt(i, m));
  for (const im of [spruces, birches]) { im.castShadow = true; im.receiveShadow = true; im.userData.optic = { optical: 'foliage', tags: ['tree'], label: 'עץ' }; group.add(im); optical.push(im); }

  // --- rocks ---
  const rockGs = [rockGeometry(1), rockGeometry(2), rockGeometry(3)];
  const rockMats = rockGs.map(() => [] as THREE.Matrix4[]);
  const rTries = Math.floor(900 * cfg.vegetation.rockDensity);
  for (let i = 0; i < rTries; i++) {
    const x = rng.range(-300, 300), z = rng.range(-320, 230);
    if (blocked(x, z, 1)) continue;
    const steep = Math.abs(heightAt(x + 1, z) - heightAt(x - 1, z)) + Math.abs(heightAt(x, z + 1) - heightAt(x, z - 1));
    if (!rng.chance(steep > 0.8 ? 0.8 : Math.abs(x) < 200 && Math.abs(z) < 70 ? 0.08 : 0.3)) continue;
    const sc = rng.range(0.4, steep > 0.8 ? 3.2 : 1.4);
    const k = rng.int(0, 2);
    q.setFromEuler(new THREE.Euler(rng.range(-0.2, 0.2), rng.range(0, 6.28), rng.range(-0.2, 0.2)));
    const h = heightAt(x, z);
    p.set(x, h - sc * 0.15, z); s.set(sc * rng.range(0.8, 1.4), sc, sc * rng.range(0.8, 1.4));
    rockMats[k].push(m4.compose(p, q, s).clone());
    if (sc > 0.7) phys.add({ kind: 'cyl', cx: x, cz: z, r: sc * 0.9, y0: h - 2, y1: h + sc * 0.5, owner: 'rock', walkableTop: true });
  }
  let rockCount = 0;
  rockGs.forEach((g, i) => {
    const im = new THREE.InstancedMesh(g, vmat, rockMats[i].length);
    rockMats[i].forEach((m, j) => im.setMatrixAt(j, m));
    im.castShadow = im.receiveShadow = true;
    im.userData.optic = { optical: 'stone', tags: ['rock'], label: 'סלע' };
    group.add(im); optical.push(im); rockCount += rockMats[i].length;
  });

  // --- street lamps along Sam Eydes gate ---
  const lamps: THREE.Vector3[] = [];
  const postMat = new THREE.MeshStandardMaterial({ color: '#1f2226', metalness: 0.6, roughness: 0.5 });
  const lampMat = new THREE.MeshStandardMaterial({ color: '#fff2d0', emissive: new THREE.Color('#ffc979'), emissiveIntensity: 2.2 });
  for (let x = -180; x <= 180; x += 26) {
    for (const zz of [-9.5]) {
      const z = zz + (x % 52 === 0 ? 0 : 9.0);
      if (x > -24 && x < 24 && z < -2) continue;
      const h = heightAt(x, z);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 4.2, 6), postMat);
      post.position.set(x, h + 2.1, z); post.castShadow = true; group.add(post);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), lampMat);
      lamp.position.set(x, h + 4.3, z); group.add(lamp);
      lamps.push(lamp.position.clone());
      phys.add({ kind: 'cyl', cx: x, cz: z, r: 0.15, y0: h, y1: h + 4.3, owner: 'lamp' });
    }
  }
  group.userData.lampMat = lampMat;

  // --- bridges over the frozen Måna ---
  const woodMat = new THREE.MeshStandardMaterial({ map: Textures.planks('#7a5b40', 32, false), roughness: 0.85 });
  for (const bx of [0, -120]) {
    const rz = GEO.riverZ(bx);
    const zA = rz - 11, zB = rz + 11;
    const yA = heightAt(bx, zA), yB = heightAt(bx, zB);
    const y = Math.max(yA, yB) + 0.25;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 22), woodMat);
    deck.position.set(bx, y, rz); deck.castShadow = deck.receiveShadow = true;
    deck.userData.optic = { optical: 'wood', tags: ['bridge'], label: 'גשר' };
    group.add(deck); optical.push(deck);
    phys.add({ kind: 'box', cx: bx, cz: rz, hx: 2.1, hz: 11, rot: 0, y0: y - 3, y1: y + 0.15, owner: 'bridge', walkableTop: true });
    for (const sx of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 22), woodMat);
      rail.position.set(bx + sx * 2.0, y + 1.0, rz); rail.castShadow = true; group.add(rail);
      for (let k = -10; k <= 10; k += 2.5) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.0, 0.15), woodMat);
        post.position.set(bx + sx * 2.0, y + 0.5, rz + k); group.add(post);
      }
      phys.add({ kind: 'box', cx: bx + sx * 2.05, cz: rz, hx: 0.1, hz: 11, rot: 0, y0: y, y1: y + 1.1, owner: 'bridge-rail' });
    }
  }

  // --- the sun-ledge deck (Solhylla): a wooden platform cantilevered over the shelf's edge ---
  {
    const { x, z } = GEO.deck;
    const y = GEO.ledge.h + 0.35;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(30, 0.4, 7), woodMat);
    deck.position.set(x, y, z); deck.castShadow = deck.receiveShadow = true;
    deck.userData.optic = { optical: 'wood', tags: ['deck'], label: 'במת העץ' };
    group.add(deck); optical.push(deck);
    phys.add({ kind: 'box', cx: x, cz: z, hx: 15, hz: 3.5, rot: 0, y0: y - 6, y1: y + 0.2, owner: 'deck', walkableTop: true });
    // support posts down to the slope
    for (let k = -14; k <= 14; k += 4.6) for (const dz of [-3.2, 3.2]) {
      const gy = heightAt(x + k, z + dz);
      const hgt = Math.max(0.3, y - gy);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, hgt, 0.22), woodMat);
      post.position.set(x + k, gy + hgt / 2 - 0.2, z + dz); post.castShadow = true; group.add(post);
    }
    // a knee-high fence at the edge, low enough for reflected light to pass over
    for (let k = -14.5; k <= 14.5; k += 2.9) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.7, 0.12), woodMat);
      post.position.set(x + k, y + 0.55, z + 3.4); group.add(post);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(30, 0.1, 0.12), woodMat);
    rail.position.set(x, y + 0.85, z + 3.4); group.add(rail);
    phys.add({ kind: 'box', cx: x, cz: z + 3.4, hx: 15, hz: 0.12, rot: 0, y0: y, y1: y + 0.95, owner: 'deck-rail' });
  }

  // --- benches and woodpiles (decor, some walkable) ---
  const benches: THREE.Vector3[] = [];
  const benchSpots: [number, number, number][] = [[-12, -26, 0], [12, -26, 0], [-16, -6, Math.PI], [16, -6, Math.PI], [GEO.ledge.x - 8, GEO.ledge.z - 1, 0]];
  for (const [x, z, r] of benchSpots) {
    const h = heightAt(x, z);
    const b = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 0.5), woodMat); seat.position.y = 0.45;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 0.08), woodMat); back.position.set(0, 0.8, -0.22);
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.45), postMat); l1.position.set(-0.85, 0.22, 0);
    const l2 = l1.clone(); l2.position.x = 0.85;
    b.add(seat, back, l1, l2); b.position.set(x, h, z); b.rotation.y = r;
    b.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    group.add(b); benches.push(new THREE.Vector3(x, h, z));
    phys.add({ kind: 'box', cx: x, cz: z, hx: 1, hz: 0.3, rot: r, y0: h, y1: h + 0.5, owner: 'bench', walkableTop: true });
  }

  // square: snow-free cobbles patch + a well/fountain frozen
  {
    const sq = GEO.square;
    const cob = new THREE.Mesh(new THREE.PlaneGeometry(sq.x1 - sq.x0, sq.z1 - sq.z0, 20, 14), new THREE.MeshStandardMaterial({ map: (() => { const t = Textures.stone('#c9c4bb').clone(); t.repeat.set(16, 11); t.needsUpdate = true; return t; })(), roughness: 0.9, color: '#eef1f5', normalMap: Textures.snowNormal(), normalScale: new THREE.Vector2(0.4, 0.4) }));
    cob.rotation.x = -Math.PI / 2;
    const pos = cob.geometry.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const wx = (sq.x0 + sq.x1) / 2 + pos.getX(i), wz = (sq.z0 + sq.z1) / 2 - pos.getY(i);
      pos.setZ(i, heightAt(wx, wz) + 0.04);
    }
    cob.geometry.computeVertexNormals();
    cob.position.set((sq.x0 + sq.x1) / 2, 0, (sq.z0 + sq.z1) / 2);
    cob.receiveShadow = true;
    cob.userData.optic = { optical: 'snowPacked', tags: ['ground', 'square'], label: 'כיכר העיר' };
    group.add(cob); optical.push(cob);
    // monument plinth in the middle of the square
    const h = heightAt(0, -16);
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.7, 1.2, 10), new THREE.MeshStandardMaterial({ map: Textures.stone(), roughness: 0.95 }));
    plinth.position.set(0, h + 0.6, -16); plinth.castShadow = plinth.receiveShadow = true;
    plinth.userData.optic = { optical: 'stone', tags: ['monument'], label: 'אנדרטה' };
    group.add(plinth); optical.push(plinth);
    const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 4, 4), plinth.material);
    obelisk.position.set(0, h + 3.2, -16); obelisk.rotation.y = Math.PI / 4; obelisk.castShadow = true;
    obelisk.userData.optic = plinth.userData.optic; group.add(obelisk); optical.push(obelisk);
    phys.add({ kind: 'cyl', cx: 0, cz: -16, r: 1.7, y0: h, y1: h + 5, owner: 'monument' });
  }

  return { group, optical, lamps, benches, treeCount: spruceT.length + birchT.length, rockCount };
}
