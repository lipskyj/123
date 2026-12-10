import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { simulateLight } from '../src/light/lightSim';
import { EntityManager } from '../src/entities/entities';
import { PhysicsWorld } from '../src/engine/physics';

// A tiny test world: flat ground, a wall far to the south, sun low in the south-east.
function setup() {
  const scene = new THREE.Scene();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial());
  ground.userData.optic = { optical: 'snow', tags: ['ground'] };
  const wall = new THREE.Mesh(new THREE.BoxGeometry(40, 10, 1), new THREE.MeshBasicMaterial());
  wall.position.set(0, 5, 30); // south of origin (light from a south-facing mirror goes back south)
  wall.userData.optic = { optical: 'paintedWood', tags: ['wall'], buildingId: 'anyHouse' };
  const wall2 = new THREE.Mesh(new THREE.BoxGeometry(1, 20, 40), new THREE.MeshBasicMaterial());
  wall2.position.set(-30, 10, 8); // west: a shed nobody designed as a target
  wall2.userData.optic = { optical: 'stone', tags: ['wall'], buildingId: 'unplannedShed' };
  scene.add(ground, wall, wall2);
  scene.updateMatrixWorld(true);
  const phys = new PhysicsWorld(() => 0);
  const em = new EntityManager(phys);
  scene.add(em.group);
  const sunDir = new THREE.Vector3(0.3, 0.5, 0.95).normalize(); // sun in the south, high enough to clear the test wall
  return { scene, ground, wall, wall2, em, sunDir };
}

/** Turn a mounted mirror so its reflection points at `target` (uses only the law of reflection). */
function aimAt(ctx: ReturnType<typeof setup>, m: import('../src/entities/entities').Entity, target: THREE.Vector3) {
  ctx.scene.updateMatrixWorld(true);
  const c = m.faceCenter();
  const n = target.clone().sub(c).normalize().add(ctx.sunDir).normalize(); // bisector of toSun and toTarget
  m.yaw = Math.atan2(n.x, n.z) - (m.host ? m.host.yaw : 0);
  m.tilt = THREE.MathUtils.radToDeg(Math.asin(n.y));
  m.applyTransform(); ctx.scene.updateMatrixWorld(true);
}
function mounted(ctx: ReturnType<typeof setup>, x: number, z: number) {
  const s = ctx.em.spawn('mirrorStand', x, 0, z, 0);
  const m = ctx.em.spawn('bigMirror', x, 0, z, 0);
  ctx.em.attach(m, s, 0, 0);
  return m;
}

function run(ctx: ReturnType<typeof setup>) {
  ctx.scene.updateMatrixWorld(true);
  return simulateLight({ sunDir: ctx.sunDir, sunPower: 1, targets: [ctx.ground, ctx.wall, ctx.wall2, ...ctx.em.opticalMeshes()], sources: [...ctx.em.all.values()] });
}

describe('light simulation', () => {
  let ctx: ReturnType<typeof setup>;
  beforeEach(() => { ctx = setup(); });

  it('a mirror facing the sun reflects onto the wall at the point predicted by the law of reflection', () => {
    const m = ctx.em.spawn('bigMirror', 0, 0, 0, 0); // faces +z (south, toward sun)
    m.tilt = 16; m.applyTransform();
    const res = run(ctx);
    const reading = res.mirrors.get(m.uid)!;
    expect(reading.lit).toBe(true);
    expect(reading.incidence).toBeCloseTo(reading.reflection, 6);
    const hit = res.receipts.get('bld:anyHouse:wall');
    expect(hit).toBeTruthy();
    // predicted: r = d - 2(d.n)n from mirror centre to plane z = -29.5
    const n = m.faceNormal(); const c = m.faceCenter();
    const d = ctx.sunDir.clone().negate();
    const r = d.clone().addScaledVector(n, -2 * d.dot(n));
    const t = (29.5 - c.z) / r.z;
    const predicted = c.clone().addScaledVector(r, t);
    expect(hit!.point.distanceTo(predicted)).toBeLessThan(0.05);
  });

  it('rotating the mirror moves the reflected light patch', () => {
    const m = ctx.em.spawn('bigMirror', 0, 0, 0, 0);
    m.tilt = 16; m.applyTransform();
    const a = run(ctx).receipts.get('bld:anyHouse:wall')!.point.clone();
    m.yaw = THREE.MathUtils.degToRad(8); m.applyTransform();
    const b = run(ctx).receipts.get('bld:anyHouse:wall')!.point.clone();
    expect(a.distanceTo(b)).toBeGreaterThan(2);
    m.tilt = 18; m.applyTransform();
    const c = run(ctx).receipts.get('bld:anyHouse:wall')!.point.clone();
    expect(c.y).toBeGreaterThan(b.y + 1); // tilting up raises the patch
  });

  it('the SAME mirror can light a different, unplanned target just by turning it', () => {
    const m = mounted(ctx, 0, 0);
    aimAt(ctx, m, new THREE.Vector3(0, 6, 29.5));
    expect(run(ctx).receipts.has('bld:anyHouse:wall')).toBe(true);
    expect(run(ctx).receipts.has('bld:unplannedShed:wall')).toBe(false);
    aimAt(ctx, m, new THREE.Vector3(-29.5, 5, 6));
    const res = run(ctx);
    expect(res.receipts.has('bld:unplannedShed:wall')).toBe(true);
    expect(res.receipts.has('bld:anyHouse:wall')).toBe(false);
  });

  it('a mirror in shadow produces no beam; a mirror facing away produces none either', () => {
    const m = ctx.em.spawn('bigMirror', 0, 0, 0, 0);
    m.tilt = 16; m.applyTransform();
    const blocker = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 1), new THREE.MeshBasicMaterial());
    blocker.position.copy(ctx.sunDir.clone().multiplyScalar(8)); blocker.lookAt(0, 0, 0);
    blocker.userData.optic = { optical: 'wood', tags: ['fence'] };
    ctx.scene.add(blocker); ctx.scene.updateMatrixWorld(true);
    let res = simulateLight({ sunDir: ctx.sunDir, sunPower: 1, targets: [ctx.ground, ctx.wall, blocker, ...ctx.em.opticalMeshes()], sources: [m] });
    expect(res.mirrors.get(m.uid)!.lit).toBe(false);
    expect(res.receipts.size).toBe(0);
    ctx.scene.remove(blocker);
    m.yaw = Math.PI; m.applyTransform();
    res = run(ctx);
    expect(res.mirrors.get(m.uid)!.facing).toBe(false);
    expect(res.receipts.size).toBe(0);
  });

  it('an object in the beam path blocks the light from reaching the target', () => {
    const m = ctx.em.spawn('bigMirror', 0, 0, 0, 0);
    m.tilt = 16; m.applyTransform();
    expect(run(ctx).receipts.has('bld:anyHouse:wall')).toBe(true);
    const box = ctx.em.spawn('crate', -2.8, 0, 10, 0); // in the reflected beam, not between mirror and sun
    box.parts.root.position.y = 0.3; box.parts.root.scale.setScalar(3); box.parts.root.updateMatrixWorld(true);
    const res = run(ctx);
    expect(res.receipts.has('bld:anyHouse:wall')).toBe(false);
    expect([...res.receipts.keys()].some((k) => k.startsWith('ent:' + box.uid))).toBe(true);
  });

  it('two mirrors form a relay: light reaches a target only via both reflections', () => {
    const m1 = mounted(ctx, 0, 0);
    const m2 = mounted(ctx, 6, 14);
    ctx.scene.updateMatrixWorld(true);
    aimAt(ctx, m1, m2.faceCenter());
    // second mirror: from m1 toward the shed. normal = bisector of (-incoming) and toTarget
    const inc = m2.faceCenter().sub(m1.faceCenter()).normalize();
    const toShed = new THREE.Vector3(-29.5, 5, 10).sub(m2.faceCenter()).normalize();
    const n2 = toShed.clone().sub(inc).normalize();
    m2.yaw = Math.atan2(n2.x, n2.z); m2.tilt = THREE.MathUtils.radToDeg(Math.asin(n2.y)); m2.applyTransform();
    let res = run(ctx);
    const chain = res.chains.find((c) => c.source === m1.uid)!;
    expect(chain.reflections).toBe(2);
    expect(chain.terminalKey).toBe('bld:unplannedShed:wall');
    expect(res.receipts.get('bld:unplannedShed:wall')!.reflections).toBe(2);
    // turn the second mirror away -> the shed goes dark again
    m2.yaw += 0.6; m2.applyTransform();
    res = run(ctx);
    expect(res.chains.find((c) => c.source === m1.uid)!.terminalKey).not.toBe('bld:unplannedShed:wall');
  });

  it('glass lets light through; black cloth heats up much more than white cloth', () => {
    const m = ctx.em.spawn('bigMirror', 0, 0, 0, 0);
    m.tilt = 16; m.applyTransform();
    const glass = ctx.em.spawn('glassPane', 0, 0, 8, Math.PI);
    glass.parts.root.position.y = -2; glass.parts.root.scale.set(8, 8, 1); glass.parts.root.updateMatrixWorld(true);
    const res = run(ctx);
    expect(res.receipts.has('ent:' + glass.uid)).toBe(true); // the beam crossed the glass...
    expect(res.receipts.has('bld:anyHouse:wall')).toBe(true); // ...and still reached the wall
    // black vs white cloth in the same beam
    const sim = (id: string) => {
      const c2 = setup(); const mm = c2.em.spawn('bigMirror', 0, 0, 0, 0); mm.tilt = 10; mm.applyTransform();
      const cl = c2.em.spawn(id, -1.5, 0, 5.2, 0); cl.parts.root.position.y = 0.02; cl.parts.root.scale.setScalar(4); cl.parts.root.updateMatrixWorld(true);
      return run(c2).receipts.get('ent:' + cl.uid)!;
    };
    const black = sim('blackCloth'), white = sim('whiteCloth');
    expect(black.heat).toBeGreaterThan(white.heat * 3);
    void m;
  });

  it('the lens concentrates sunlight into a small hot spot', () => {
    const l = ctx.em.spawn('lens', 0, 0, 0, 0);
    l.tilt = 0; l.applyTransform();
    const cloth = ctx.em.spawn('blackCloth', 0, 0, 0, 0);
    // lens sits 0.6 m above the cloth in the sunbeam's path
    l.parts.root.position.copy(new THREE.Vector3(0, 0.02 - l.parts.pivotHeight, 0).addScaledVector(ctx.sunDir, 0.6)); l.parts.root.updateMatrixWorld(true);
    const n = ctx.sunDir.clone(); l.yaw = Math.atan2(n.x, n.z); l.tilt = THREE.MathUtils.radToDeg(Math.asin(n.y)); l.applyTransform();
    const res = run(ctx);
    const r = res.receipts.get('ent:' + cloth.uid);
    expect(r).toBeTruthy();
    expect(r!.tags).toContain('focused');
    expect(res.patches.some((p) => p.kind === 'focus' && p.w < 0.05)).toBe(true);
  });
});
