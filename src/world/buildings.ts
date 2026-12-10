// Procedural early-20th-century Norwegian buildings. Every surface is tagged with an optical
// material so the light simulation can treat any of them as a receiver — nothing is a special target.
import * as THREE from 'three';
import type { BuildingSpec } from '../config/town';
import type { Collider } from '../engine/physics';
import { Textures } from '../engine/textures';

export interface OpticalTag {
  optical: string; // key into MATERIALS (optics)
  tags: string[];
  buildingId?: string;
  windowIndex?: number;
  label?: string; // Hebrew, for notebook/HUD
}

export interface BuiltBuilding {
  spec: BuildingSpec;
  group: THREE.Group;
  colliders: Collider[];
  windows: { mesh: THREE.Mesh; world: THREE.Vector3; normal: THREE.Vector3 }[];
  glassMat: THREE.MeshStandardMaterial;
  door: THREE.Vector3; // world position just outside the door
  front: THREE.Vector3;
  baseY: number;
  chimney?: THREE.Vector3;
  optical: THREE.Mesh[];
}

const FLOOR_H = 2.9;

function tag(m: THREE.Mesh, t: OpticalTag) { m.userData.optic = t; return m; }

function houseBody(w: number, d: number, wallH: number, roofH: number) {
  // pentagon cross-section in local X/Y, extruded along Z (depth)
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, wallH); s.lineTo(0, wallH + roofH); s.lineTo(-w / 2, wallH); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
  g.translate(0, 0, -d / 2);
  // ExtrudeGeometry: side walls get uv from (x or z, y). Scale to metres -> plank texture.
  const uv = g.getAttribute('uv') as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.4, uv.getY(i) * 0.4);
  return g;
}

const snowRoofMat = new THREE.MeshStandardMaterial({ color: '#f2f6fb', roughness: 0.8 });
const fasciaMat = new THREE.MeshStandardMaterial({ color: '#2c2724', roughness: 0.9 });
const trimMat = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.7 });
const doorMats = ['#2d4a5e', '#3f5b3a', '#5a2b24', '#2a2f3a'].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 }));
const stoneMat = () => new THREE.MeshStandardMaterial({ map: Textures.stone(), roughness: 0.95 });

export function buildBuilding(spec: BuildingSpec, heightAt: (x: number, z: number) => number): BuiltBuilding {
  const g = new THREE.Group();
  g.position.set(spec.x, 0, spec.z);
  g.rotation.y = spec.rot;
  const optical: THREE.Mesh[] = [];
  const add = (m: THREE.Mesh, t?: OpticalTag) => {
    m.castShadow = true; m.receiveShadow = true; g.add(m);
    if (t) { tag(m, { ...t, buildingId: spec.id }); optical.push(m); }
    return m;
  };

  const isPower = spec.kind === 'power';
  const isChurch = spec.kind === 'church';
  const { w, d } = spec;
  // Foundation height from terrain under the footprint corners
  const cs = Math.cos(spec.rot), sn = Math.sin(spec.rot);
  const corner = (lx: number, lz: number) => heightAt(spec.x + lx * cs + lz * sn, spec.z - lx * sn + lz * cs);
  const hs = [corner(-w / 2, -d / 2), corner(w / 2, -d / 2), corner(-w / 2, d / 2), corner(w / 2, d / 2), corner(0, 0)];
  const hMin = Math.min(...hs), hMax = Math.max(...hs);
  const baseY = hMax + 0.35;
  g.position.y = baseY;

  const wallH = isPower ? 13 : spec.floors * FLOOR_H + (isChurch ? 3.5 : 0.2);
  const roofH = isPower ? 2.2 : isChurch ? w * 0.75 : w * 0.42;

  // foundation
  const fh = baseY - hMin + 0.6;
  const found = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, fh, d + 0.3), stoneMat());
  found.position.y = -fh / 2 + 0.05;
  add(found, { optical: 'stone', tags: ['wall', 'foundation'] });

  // walls
  let wallMat: THREE.MeshStandardMaterial;
  if (isPower) wallMat = new THREE.MeshStandardMaterial({ map: Textures.stone('#9a8f80'), roughness: 0.92 });
  else {
    const tex = Textures.planks('#ffffff', 28, true);
    wallMat = new THREE.MeshStandardMaterial({ map: tex, color: spec.color, roughness: 0.82 });
  }
  const body = new THREE.Mesh(houseBody(w, d, wallH, roofH), wallMat);
  add(body, { optical: isPower ? 'stone' : 'paintedWood', tags: ['wall'] });

  // corner trims
  if (!isPower) for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 0.22), trimMat);
    t.position.set((sx * w) / 2, wallH / 2, (sz * d) / 2); add(t);
  }

  // roof: two slabs (dark fascia + snow), with overhang
  const pitch = Math.atan2(roofH, w / 2);
  const slabLen = Math.hypot(w / 2, roofH) + 0.7;
  for (const side of [-1, 1]) {
    const under = new THREE.Mesh(new THREE.BoxGeometry(slabLen, 0.18, d + 1.0), fasciaMat);
    const snow = new THREE.Mesh(new THREE.BoxGeometry(slabLen + 0.05, 0.32, d + 0.95), snowRoofMat);
    for (const [m, dy] of [[under, 0], [snow, 0.22]] as [THREE.Mesh, number][]) {
      m.rotation.z = side * -pitch;
      const cx = (side * (w / 2 - 0.35)) / 2 - side * 0.0, cy = wallH + roofH / 2;
      m.position.set(cx + side * 0.08 + Math.sin(pitch) * dy * side, cy + 0.12 + Math.cos(pitch) * dy, 0);
      add(m, m === snow ? { optical: 'snow', tags: ['roof'] } : undefined);
    }
  }
  if (isPower) {
    // flat-ish copper roof
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.6, d + 0.8), snowRoofMat);
    roof.position.y = wallH + 0.3; add(roof, { optical: 'snow', tags: ['roof'] });
  }

  // windows
  const glassMat = new THREE.MeshStandardMaterial({ color: '#1d2a38', roughness: 0.08, metalness: 0.3, emissive: new THREE.Color('#ffb860'), emissiveIntensity: 0.0 });
  const windows: BuiltBuilding['windows'] = [];
  const winW = isPower ? 1.8 : isChurch ? 1.0 : 1.0, winH = isPower ? 4.2 : isChurch ? 2.6 : 1.3;
  const floorsForWindows = isPower ? 2 : isChurch ? 1 : spec.floors;
  const floorStep = isPower ? 6 : FLOOR_H;
  const addWindow = (lx: number, ly: number, lz: number, face: 'front' | 'back' | 'left' | 'right') => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.24, winH + 0.24, 0.12), trimMat);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), glassMat);
    const muntinV = new THREE.Mesh(new THREE.BoxGeometry(0.06, winH, 0.05), trimMat);
    const muntinH = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.06, 0.05), trimMat);
    const holder = new THREE.Group();
    const yaw = face === 'front' ? 0 : face === 'back' ? Math.PI : face === 'left' ? -Math.PI / 2 : Math.PI / 2;
    holder.rotation.y = yaw; holder.position.set(lx, ly, lz);
    frame.position.z = 0.0; glass.position.z = 0.07; muntinV.position.z = 0.1; muntinH.position.z = 0.1;
    holder.add(frame, glass, muntinV, muntinH);
    [frame, glass, muntinV, muntinH].forEach((m) => { m.castShadow = false; m.receiveShadow = true; });
    g.add(holder);
    tag(glass, { optical: 'windowGlass', tags: ['window'], buildingId: spec.id, windowIndex: windows.length });
    optical.push(glass);
    windows.push({ mesh: glass, world: new THREE.Vector3(), normal: new THREE.Vector3() });
  };
  for (let f = 0; f < floorsForWindows; f++) {
    const ly = (isPower ? 3.6 : isChurch ? 3.2 : 1.55) + f * floorStep;
    const nFront = Math.max(1, Math.floor(w / (isPower ? 4.2 : 2.7)));
    for (let i = 0; i < nFront; i++) {
      const lx = -w / 2 + (w / nFront) * (i + 0.5);
      if (f === 0 && Math.abs(lx) < 1.0 && !isPower) continue; // door spot
      addWindow(lx, ly, d / 2 + 0.06, 'front');
      addWindow(lx, ly, -d / 2 - 0.06, 'back');
    }
    const nSide = isChurch ? 5 : Math.max(1, Math.floor(d / 4));
    for (let i = 0; i < nSide; i++) {
      const lz = -d / 2 + (d / nSide) * (i + 0.5);
      if (isChurch) { addWindow(w / 2 + 0.06, ly, lz, 'right'); addWindow(-w / 2 - 0.06, ly, lz, 'left'); }
      else { addWindow(w / 2 + 0.06, ly, lz, 'right'); addWindow(-w / 2 - 0.06, ly, lz, 'left'); }
    }
  }
  // church: windows along the long sides were added via 'side' loop (church is long in d)

  // door
  const doorW = isPower ? 3.5 : spec.kind === 'workshop' ? 2.6 : 1.1, doorH = isPower ? 4.5 : spec.kind === 'workshop' ? 2.6 : 2.1;
  const door = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 0.12), doorMats[Math.abs(Math.round(spec.x * 7 + spec.z)) % doorMats.length]);
  door.position.set(isChurch ? 0 : 0, doorH / 2, d / 2 + 0.06);
  add(door, { optical: 'paintedWood', tags: ['door'] });
  const step = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.6, 0.35, 0.8), stoneMat());
  step.position.set(0, -0.17, d / 2 + 0.4); add(step);

  // sign
  if (spec.sign) {
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(isPower ? 9 : 3.4, isPower ? 2.2 : 0.85), new THREE.MeshStandardMaterial({ map: Textures.sign(spec.sign), roughness: 0.6 }));
    sg.position.set(0, isPower ? wallH - 1.6 : doorH + 0.75, d / 2 + 0.09);
    add(sg, { optical: 'paintedWood', tags: ['sign'] });
  }

  // chimney
  let chimney: THREE.Vector3 | undefined;
  if (!isPower && spec.kind !== 'church') {
    const ch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.8, 0.7), stoneMat());
    const lx = w * 0.18, ly = wallH + roofH * 0.6 + 0.6;
    ch.position.set(lx, ly, -d * 0.2); add(ch, { optical: 'stone', tags: ['chimney'] });
    chimney = new THREE.Vector3(lx, ly + 0.9, -d * 0.2);
  }

  // church tower + spire
  if (isChurch) {
    const tw = 4.6, th = wallH + 6;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(tw, th, tw), wallMat);
    tower.position.set(0, th / 2, d / 2 + tw / 2 - 0.2); add(tower, { optical: 'paintedWood', tags: ['wall', 'tower'] });
    const spire = new THREE.Mesh(new THREE.ConeGeometry(tw * 0.72, 9, 4), new THREE.MeshStandardMaterial({ color: '#33302e', roughness: 0.7 }));
    spire.rotation.y = Math.PI / 4; spire.position.set(0, th + 4.5, d / 2 + tw / 2 - 0.2); add(spire);
    const cross1 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.4, 0.15), new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.9, roughness: 0.3 }));
    cross1.position.set(0, th + 9.6, d / 2 + tw / 2 - 0.2); add(cross1, { optical: 'brass', tags: ['cross'] });
    const cross2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.15, 0.15), cross1.material);
    cross2.position.set(0, th + 9.8, d / 2 + tw / 2 - 0.2); add(cross2);
    door.position.z = d / 2 + tw - 0.1; step.position.z = d / 2 + tw + 0.3;
  }

  // power station: penstock pipes up the slope behind (north)
  if (isPower) {
    const pipeMat = new THREE.MeshStandardMaterial({ color: '#4a4c50', metalness: 0.7, roughness: 0.45 });
    for (let i = -1.5; i <= 1.5; i += 1) {
      const startL = new THREE.Vector3(i * 4.5, 6, -d / 2 - 1);
      const endL = new THREE.Vector3(i * 4.5 - 4, 0, -d / 2 - 105);
      const endW = endL.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), spec.rot).add(new THREE.Vector3(spec.x, 0, spec.z));
      endL.y = heightAt(endW.x, endW.z) + 1.4 - baseY;
      const len = startL.distanceTo(endL);
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, len, 14), pipeMat);
      pipe.position.copy(startL).add(endL).multiplyScalar(0.5);
      pipe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), endL.clone().sub(startL).normalize());
      add(pipe, { optical: 'metal', tags: ['pipe'], label: 'צינור לחץ' });
    }
  }

  g.updateMatrixWorld(true);
  for (const wdw of windows) {
    wdw.mesh.getWorldPosition(wdw.world);
    wdw.normal.set(0, 0, 1).applyQuaternion(wdw.mesh.getWorldQuaternion(new THREE.Quaternion()));
  }
  const front = new THREE.Vector3(Math.sin(spec.rot), 0, Math.cos(spec.rot));
  const doorLocal = new THREE.Vector3(0, 0, d / 2 + (isChurch ? 5.4 : 1.6));
  const doorW2 = doorLocal.applyAxisAngle(new THREE.Vector3(0, 1, 0), spec.rot).add(new THREE.Vector3(spec.x, 0, spec.z));
  doorW2.y = heightAt(doorW2.x, doorW2.z);

  const colliders: Collider[] = [
    { kind: 'box', cx: spec.x, cz: spec.z, hx: w / 2 + 0.1, hz: d / 2 + 0.1, rot: spec.rot, y0: hMin - 2, y1: baseY + wallH + roofH, owner: spec.id },
  ];
  if (isChurch) {
    const tz = d / 2 + 2.1;
    colliders.push({ kind: 'box', cx: spec.x + Math.sin(spec.rot) * tz, cz: spec.z + Math.cos(spec.rot) * tz, hx: 2.4, hz: 2.4, rot: spec.rot, y0: hMin - 2, y1: baseY + wallH + 15, owner: spec.id });
  }
  return { spec, group: g, colliders, windows, glassMat, door: doorW2, front, baseY, chimney: chimney ? g.localToWorld(chimney.clone()) : undefined, optical };
}
