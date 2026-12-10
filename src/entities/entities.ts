// Generic entity system: every interactive object is an Entity composed from its ObjectDef capabilities.
import * as THREE from 'three';
import { OBJECTS, type ObjectDef, type SocketDef } from '../config/objects';
import { MODELS, type ModelParts } from './models';
import type { PhysicsWorld, BoxCollider } from '../engine/physics';

export type EntityState = 'world' | 'held' | 'stored' | 'attached';

let uidCounter = 1;

export class Entity {
  readonly uid: string;
  readonly def: ObjectDef;
  readonly parts: ModelParts;
  state: EntityState = 'world';
  yaw = 0; // radians: world yaw if free, local yaw if attached
  tilt = 0; // degrees, positive tilts the face toward the sky
  host: Entity | null = null;
  hostSocket = -1;
  attached: (Entity | null)[];
  collider: BoxCollider | null = null;
  temperature = 0; // arbitrary units of absorbed heat
  melt = 0; // 0..1 for ice
  on = false; // lantern
  owner: string | null = null; // NPC id if someone owns/uses it
  origin: string; // where it was first spawned (for notebook / telemetry)
  movedByPlayer = false;

  constructor(def: ObjectDef, uid?: string, origin = '') {
    this.uid = uid ?? `${def.id}#${uidCounter++}`;
    this.def = def;
    this.parts = MODELS[def.model]();
    this.attached = (def.sockets ?? []).map(() => null);
    this.origin = origin;
    this.parts.root.userData.entity = this;
    this.parts.root.traverse((o) => { o.userData.entityUid = this.uid; });
    for (const m of this.parts.optic) m.userData.optic = { ...m.userData.optic, entityUid: this.uid, label: def.nameHe };
  }

  get socketDef(): SocketDef | null {
    return this.host && this.hostSocket >= 0 ? this.host.def.sockets![this.hostSocket] : null;
  }
  get tiltRange(): [number, number] { return this.socketDef?.tilt ?? this.def.freeTilt; }
  get canYaw(): boolean { return this.socketDef ? this.socketDef.yaw : true; }
  get isOptical(): boolean { return !!this.parts.face && ['panel', 'optic', 'lamp'].includes(this.def.category); }

  /** Root entity of the assembly this entity belongs to. */
  rootOf(): Entity { let e: Entity = this; while (e.host) e = e.host; return e; }

  applyTransform() {
    const [lo, hi] = this.tiltRange;
    this.tilt = THREE.MathUtils.clamp(this.tilt, lo, hi);
    this.parts.root.rotation.y = this.yaw;
    this.parts.pivot.rotation.x = -THREE.MathUtils.degToRad(this.tilt);
    // when mounted, the panel sits with its lower edge on the socket
    this.parts.pivot.position.y = this.host ? Math.max(this.parts.pivotHeight, this.def.size[1] / 2 + 0.03) : this.parts.pivotHeight;
  }

  /** World-space normal of the primary optical face (front = +Z of the face mesh). */
  faceNormal(out = new THREE.Vector3()): THREE.Vector3 {
    const f = this.parts.face;
    if (!f) return out.set(0, 0, 1);
    return out.set(0, 0, 1).applyQuaternion(f.getWorldQuaternion(new THREE.Quaternion())).normalize();
  }
  faceCenter(out = new THREE.Vector3()) { return (this.parts.face ?? this.parts.root).getWorldPosition(out); }
  worldPos(out = new THREE.Vector3()) { return this.parts.root.getWorldPosition(out); }
}

export interface EntitySnapshot {
  uid: string; def: string; state: EntityState; pos: [number, number, number]; yaw: number; tilt: number;
  host: string | null; socket: number; temperature: number; melt: number; on: boolean; owner: string | null; origin: string; moved: boolean;
}

export class EntityManager {
  readonly all = new Map<string, Entity>();
  readonly group = new THREE.Group();
  constructor(private phys: PhysicsWorld) { this.group.name = 'entities'; }

  spawn(defId: string, x: number, y: number, z: number, yaw = 0, uid?: string, origin = ''): Entity {
    const def = OBJECTS[defId];
    if (!def) throw new Error('unknown object ' + defId);
    const e = new Entity(def, uid, origin);
    this.all.set(e.uid, e);
    e.yaw = yaw;
    this.placeInWorld(e, new THREE.Vector3(x, y, z), yaw);
    return e;
  }

  placeInWorld(e: Entity, pos: THREE.Vector3, yaw: number) {
    this.detachFromParent(e);
    e.state = 'world';
    e.yaw = yaw;
    e.parts.root.position.copy(pos);
    this.group.add(e.parts.root);
    e.applyTransform();
    this.refreshCollider(e);
    e.parts.root.updateMatrixWorld(true);
  }

  private detachFromParent(e: Entity) {
    if (e.host) {
      e.host.attached[e.hostSocket] = null;
      e.host = null; e.hostSocket = -1;
    }
    e.parts.root.removeFromParent();
    if (e.collider) { this.phys.remove(e.collider); e.collider = null; }
  }

  refreshCollider(e: Entity) {
    if (e.collider) { this.phys.remove(e.collider); e.collider = null; }
    if (e.state !== 'world' || e.def.category === 'cloth') return;
    const [w, h, d] = e.def.size;
    if (w * d < 0.05 && h < 0.4) return; // tiny things don't block
    const p = e.parts.root.position;
    let top = p.y + h;
    for (const a of e.attached) if (a) top = Math.max(top, p.y + h + a.def.size[1]);
    e.collider = { kind: 'box', cx: p.x, cz: p.z, hx: Math.max(0.12, w / 2), hz: Math.max(0.12, d / 2), rot: e.yaw, y0: p.y - 0.2, y1: e.def.support ? p.y + h : top, owner: e.uid, walkableTop: !!e.def.support };
    this.phys.add(e.collider);
  }

  hold(e: Entity, anchor: THREE.Object3D) {
    this.detachFromParent(e);
    e.state = 'held';
    anchor.add(e.parts.root);
    e.parts.root.position.set(0, e.def.carry.twoHanded ? -e.parts.pivotHeight * 0.55 : -0.1, e.def.carry.twoHanded ? 0.12 : 0.05);
    e.yaw = 0; e.tilt = 0; e.applyTransform();
    e.movedByPlayer = true;
  }

  store(e: Entity) {
    this.detachFromParent(e);
    e.state = 'stored';
  }

  canAttach(child: Entity, host: Entity, socket: number): boolean {
    const s = host.def.sockets?.[socket];
    if (!s || host.attached[socket] || child === host) return false;
    // no cycles
    let h: Entity | null = host; while (h) { if (h === child) return false; h = h.host; }
    return s.accepts.includes(child.def.category);
  }

  attach(child: Entity, host: Entity, socket: number, localYaw = 0) {
    if (!this.canAttach(child, host, socket)) return false;
    this.detachFromParent(child);
    child.state = 'attached';
    child.host = host; child.hostSocket = socket;
    host.attached[socket] = child;
    host.parts.sockets[socket].add(child.parts.root);
    child.parts.root.position.set(0, 0, 0);
    child.yaw = localYaw;
    child.applyTransform();
    if (host.rootOf().state === 'world') this.refreshCollider(host.rootOf());
    return true;
  }

  /** Free socket on `host` that accepts `child`, or -1. */
  freeSocketFor(child: Entity, host: Entity): number {
    return (host.def.sockets ?? []).findIndex((_, i) => this.canAttach(child, host, i));
  }

  remove(e: Entity) { this.detachFromParent(e); this.all.delete(e.uid); }

  /** All meshes the light simulation can hit (excluding stored items). */
  opticalMeshes(): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (const e of this.all.values()) if (e.state !== 'stored') out.push(...e.parts.optic.filter((m) => m.visible));
    return out;
  }

  snapshot(): EntitySnapshot[] {
    return [...this.all.values()].map((e) => ({
      uid: e.uid, def: e.def.id, state: e.state, pos: e.parts.root.position.toArray() as [number, number, number], yaw: e.yaw, tilt: e.tilt,
      host: e.host?.uid ?? null, socket: e.hostSocket, temperature: e.temperature, melt: e.melt, on: e.on, owner: e.owner, origin: e.origin, moved: e.movedByPlayer,
    }));
  }

  restore(snaps: EntitySnapshot[], holdAnchor: THREE.Object3D): Entity | null {
    for (const e of [...this.all.values()]) this.remove(e);
    let held: Entity | null = null;
    const byId = new Map<string, Entity>();
    for (const s of snaps) {
      const e = this.spawn(s.def, s.pos[0], s.pos[1], s.pos[2], s.yaw, s.uid, s.origin);
      Object.assign(e, { tilt: s.tilt, temperature: s.temperature, melt: s.melt, on: s.on, owner: s.owner, movedByPlayer: s.moved });
      byId.set(s.uid, e);
      const n = parseInt(s.uid.split('#')[1] || '0', 10); if (n >= uidCounter) uidCounter = n + 1;
    }
    for (const s of snaps) {
      const e = byId.get(s.uid)!;
      if (s.state === 'attached' && s.host && byId.get(s.host)) { this.attach(e, byId.get(s.host)!, s.socket, s.yaw); e.tilt = s.tilt; e.applyTransform(); }
      else if (s.state === 'stored') this.store(e);
      else if (s.state === 'held') { this.hold(e, holdAnchor); held = e; }
      else e.applyTransform();
    }
    return held;
  }
}
