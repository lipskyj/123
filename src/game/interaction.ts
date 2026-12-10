// Generic interaction: the same verbs work for every object, driven by its capabilities.
import * as THREE from 'three';
import type { Game } from './Game';
import type { Entity } from '../entities/entities';
import { store } from './store';

type Focus =
  | { kind: 'entity'; e: Entity }
  | { kind: 'npc'; id: string; name: string }
  | { kind: 'bench'; pos: THREE.Vector3 }
  | null;

export class Interaction {
  held: Entity | null = null;
  bag: Entity[] = [];
  focus: Focus = null;
  adjusting: Entity | null = null;
  private adjustStart = { yaw: 0, tilt: 0 };
  private ghost: THREE.Group;
  private ghostBox: THREE.Mesh;
  private ghostMat: THREE.MeshBasicMaterial;
  placeYawOffset = 0;
  ghostTarget: { pos: THREE.Vector3; host: Entity | null; socket: number; valid: boolean } | null = null;
  sitting = false;
  private ray = new THREE.Raycaster();
  private dragging = false;

  constructor(private g: Game) {
    this.ghostMat = new THREE.MeshBasicMaterial({ color: '#7dff9a', wireframe: true, transparent: true, opacity: 0.6, depthTest: false });
    this.ghostBox = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), this.ghostMat);
    this.ghost = new THREE.Group();
    this.ghost.add(this.ghostBox);
    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 8), this.ghostMat);
    arrow.rotation.x = Math.PI / 2; arrow.position.set(0, 0.05, 0.4); arrow.name = 'arrow';
    this.ghost.add(arrow);
    this.ghost.visible = false;
    this.ghost.renderOrder = 10;
    g.r.scene.add(this.ghost);
    (this.ray as any).firstHitOnly = true;
  }

  get holdAnchor() { return this.g.player.rig.carryAnchor; }

  update(dt: number) {
    const input = this.g.input;
    const p = this.g.player;
    if (this.adjusting) { this.updateAdjust(dt); return; }
    if (this.sitting) {
      if (input.hit('KeyE') || input.down('KeyW') || input.down('KeyS') || input.hit('Space')) this.stand();
      store.set({ prompt: 'יושבת על הספסל… הזמן עובר מהר יותר', prompt2: 'E / W: לקום' });
      return;
    }
    this.focus = this.findFocus();
    this.updateGhost();

    const h = this.held;
    const f = this.focus;
    let prompt: string | null = null, prompt2: string | null = null;

    if (f?.kind === 'npc') {
      prompt = `E: לדבר עם ${f.name}`;
      if (h) prompt2 = `G: לתת ל${f.name} את ${h.def.theHe}`;
      if (input.hit('KeyE')) this.g.npcs?.talk(f.id);
      else if (h && input.hit('KeyG')) this.give(f.id);
    } else if (f?.kind === 'entity') {
      const e = f.e;
      const socket = h ? this.g.entities.freeSocketFor(h, e) : -1;
      if (h && socket >= 0) {
        prompt = `E: לחבר את ${h.def.theHe} ל${e.def.nameHe}`;
        if (input.hit('KeyE')) this.attachHeld(e, socket);
      } else if (!h) {
        // Things you have set up yourself are primarily for aiming; things you find are for taking.
        const adjustable = this.adjustable(e);
        const aimFirst = adjustable && (e.movedByPlayer || e.rootOf().movedByPlayer || e.state === 'attached');
        const withParts = e.attached.some(Boolean) ? ' (יחד עם מה שמחובר)' : '';
        if (aimFirst) { prompt = `E: לכוון את ${e.def.theHe}`; prompt2 = `G: להרים${withParts}`; }
        else { prompt = `E: להרים את ${e.def.theHe}${withParts}`; if (adjustable) prompt2 = 'G: לכוון בלי להזיז'; }
        if (e.def.id === 'lantern') prompt2 = (prompt2 ? prompt2 + ' · ' : '') + `F: ${e.on ? 'לכבות' : 'להדליק'}`;
        if (input.hit('KeyE')) { if (aimFirst) this.beginAdjust(e); else this.pickUp(e); }
        else if (input.hit('KeyG')) { if (aimFirst || !adjustable) this.pickUp(e); else this.beginAdjust(e); }
        else if (e.def.id === 'lantern' && input.hit('KeyF')) this.toggleLamp(e);
      } else {
        prompt = `F: להניח את ${h.def.theHe}`;
        prompt2 = `G: להרים את ${e.def.theHe} במקום`;
        if (input.hit('KeyG')) this.swapPick(e);
      }
    } else if (f?.kind === 'bench') {
      prompt = 'E: לשבת ולחכות';
      if (input.hit('KeyE')) this.sit(f.pos);
    }

    if (h) {
      const storable = h.def.carry.storable;
      if (!prompt) prompt = this.ghostTarget?.valid ? `F: להניח את ${h.def.theHe} כאן${this.ghostTarget.host ? ' (על ' + this.ghostTarget.host.def.theHe + ')' : ''}` : 'אין מקום להניח כאן';
      prompt2 = (prompt2 ? prompt2 + ' · ' : '') + `גלגלת/Z X: סיבוב · Q: לשמוט${storable ? ' · R: לתיק' : ''}${h.def.emitter ? ' · T: להדליק' : ''}`;
      if (input.hit('KeyF') && !(f?.kind === 'entity' && this.g.entities.freeSocketFor(h, f.e) >= 0)) this.placeHeld();
      else if (input.hit('KeyQ')) this.dropHeld();
      else if (storable && input.hit('KeyR')) this.storeHeld();
      else if (h.def.emitter && input.hit('KeyT')) this.toggleLamp(h);
      if (input.down('KeyZ')) this.placeYawOffset += dt * 1.5;
      if (input.down('KeyX')) this.placeYawOffset -= dt * 1.5;
      if (input.wheel && input.down('AltLeft')) this.placeYawOffset += input.wheel * 0.15;
      // held lantern / mirror follows the camera pitch so you can aim it
      if (this.held === h && (h.def.emitter || h.def.category === 'panel')) { h.tilt = THREE.MathUtils.radToDeg(-this.g.cam.pitch * 0.9) + (h.def.emitter ? 8 : 0); h.applyTransform(); }
    }
    if (!prompt && !h) {
      const any = this.bag.length ? 'I: לפתוח את התיק' : null;
      prompt2 = any;
    }
    store.set({ prompt, prompt2 });
    void p;
  }

  adjustable(e: Entity) { return e.isOptical || !!e.def.sockets?.length && e.def.category === 'support' && e.attached.some(Boolean); }

  // ---------- focus ----------
  private findFocus(): Focus {
    const p = this.g.player.pos;
    const camFwd = this.g.r.camera.getWorldDirection(new THREE.Vector3());
    camFwd.y = 0; camFwd.normalize();
    let best: Focus = null, bestScore = 1e9;
    const consider = (pos: THREE.Vector3, f: Focus, range = 2.6) => {
      const d = new THREE.Vector3(pos.x - p.x, 0, pos.z - p.z);
      const dist = d.length();
      if (dist > range || Math.abs(pos.y - p.y) > 3) return;
      const ang = dist > 0.3 ? camFwd.dot(d.normalize()) : 1;
      if (ang < 0.25) return;
      const score = dist * (1.6 - ang);
      if (score < bestScore) { bestScore = score; best = f; }
    };
    for (const e of this.g.entities.all.values()) {
      if (e.state !== 'world' && e.state !== 'attached') continue;
      if (e === this.held) continue;
      // prefer the optical thing on top of a mount
      consider(e.state === 'attached' ? e.faceCenter() : e.worldPos(), { kind: 'entity', e }, e.state === 'attached' ? 2.9 : 2.6);
    }
    this.g.npcs?.forFocus((id, name, pos) => consider(pos, { kind: 'npc', id, name }, 3));
    for (const b of this.g.world.scenery.benches) consider(b, { kind: 'bench', pos: b }, 1.8);
    return best;
  }

  // ---------- placement ghost ----------
  private updateGhost() {
    const h = this.held;
    if (!h) { this.ghost.visible = false; this.ghostTarget = null; return; }
    const cam = this.g.r.camera;
    const dir = cam.getWorldDirection(new THREE.Vector3());
    this.ray.set(cam.position, dir); this.ray.far = 14;
    const targets = [...this.g.world.staticOptical.filter((o) => !(o as THREE.InstancedMesh).isInstancedMesh), ...this.g.entities.opticalMeshes().filter((m) => m.userData.entityUid !== h.uid && !this.isHeldPart(m))];
    const hits = this.ray.intersectObjects(targets, false);
    const p = this.g.player.pos;
    let pos: THREE.Vector3 | null = null, host: Entity | null = null, socket = -1, valid = false;
    for (const hit of hits) {
      if (hit.point.distanceTo(cam.position) < 0.5) continue;
      const uid = hit.object.userData.entityUid as string | undefined;
      if (uid) {
        const e = this.g.entities.all.get(uid);
        if (e) {
          // snap to a free compatible socket on this entity or the assembly root
          for (const cand of [e, e.rootOf()]) {
            const s = this.g.entities.freeSocketFor(h, cand);
            if (s >= 0) { host = cand; socket = s; pos = cand.parts.sockets[s].getWorldPosition(new THREE.Vector3()); break; }
          }
        }
      }
      if (!pos) {
        const n = hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
        if (n.y > 0.55) pos = hit.point.clone();
      }
      break;
    }
    if (!pos || new THREE.Vector2(pos.x - p.x, pos.z - p.z).length() > 4.5) {
      // fall back: just in front of Ingrid
      const fwd = this.g.player.forward();
      const x = p.x + fwd.x * 1.3, z = p.z + fwd.z * 1.3;
      pos = new THREE.Vector3(x, this.g.world.phys.groundAt(x, z, p.y + 1.2), z);
      host = null; socket = -1;
    }
    valid = Math.abs(pos.y - p.y) < 3.2;
    this.ghostTarget = { pos, host, socket, valid };
    const [w, hh, d] = h.def.size;
    this.ghostBox.scale.set(w, hh, Math.max(0.05, d));
    this.ghostBox.position.y = host ? hh / 2 + 0.03 : hh / 2;
    this.ghost.position.copy(pos);
    this.ghost.rotation.y = host ? 0 : this.g.player.yaw + this.placeYawOffset;
    this.ghostMat.color.set(!valid ? '#ff6b5b' : host ? '#ffd36b' : '#7dff9a');
    this.ghost.visible = true;
  }
  private isHeldPart(m: THREE.Object3D) { let o: THREE.Object3D | null = m; while (o) { if (o === this.holdAnchor) return true; o = o.parent; } return false; }

  // ---------- verbs ----------
  pickUp(e: Entity) {
    if (this.held) this.stashOrDrop(this.held);
    const root = e.state === 'attached' && !e.isOptical ? e.rootOf() : e;
    if (root.def.carry.storable && !this.held && root.attached.every((a) => !a) && this.preferBag(root)) {
      this.g.entities.store(root); this.bag.push(root);
      this.g.bus.emit('object.stored', { uid: root.uid, def: root.def.id, name: root.def.nameHe });
      this.g.audio?.sfx('pickup');
      this.syncInventory();
      return;
    }
    this.g.entities.hold(root, this.holdAnchor);
    this.held = root;
    this.g.player.carrying = true;
    this.placeYawOffset = 0;
    this.g.bus.emit('object.picked', { uid: root.uid, def: root.def.id, name: root.def.nameHe, origin: root.origin });
    this.g.audio?.sfx('pickup');
    this.syncInventory();
  }
  private preferBag(_e: Entity) { return false; } // small things go to hand first; R stores them

  private swapPick(e: Entity) { if (this.held) this.dropHeld(); this.pickUp(e); }

  private stashOrDrop(e: Entity) { if (e.def.carry.storable) this.storeHeld(); else this.dropHeld(); }

  placeHeld() {
    const h = this.held, t = this.ghostTarget;
    if (!h || !t || !t.valid) { this.g.audio?.sfx('deny'); return; }
    this.held = null; this.g.player.carrying = false;
    if (t.host && t.socket >= 0) {
      const ok = this.g.entities.attach(h, t.host, t.socket, this.g.player.yaw + this.placeYawOffset - t.host.yaw);
      if (ok) { this.afterAttach(h, t.host); return; }
    }
    this.g.entities.placeInWorld(h, t.pos, this.g.player.yaw + this.placeYawOffset);
    h.tilt = 0; h.applyTransform();
    this.g.bus.emit('object.placed', this.placedInfo(h));
    this.g.audio?.sfx('place');
    this.ghost.visible = false;
    this.syncInventory();
    this.g.light.forceNext = true;
  }

  private placedInfo(e: Entity) {
    const p = e.worldPos();
    return { uid: e.uid, def: e.def.id, name: e.def.nameHe, zone: this.g.world.zoneAt(p.x, p.z).id, pos: p.toArray().map((v) => +v.toFixed(2)), host: e.host?.def.id ?? null };
  }

  dropHeld() {
    const h = this.held;
    if (!h) return;
    const p = this.g.player.pos, f = this.g.player.forward();
    const x = p.x + f.x * 0.9, z = p.z + f.z * 0.9;
    this.held = null; this.g.player.carrying = false;
    this.g.entities.placeInWorld(h, new THREE.Vector3(x, this.g.world.phys.groundAt(x, z, p.y + 0.6), z), this.g.player.yaw);
    this.g.bus.emit('object.placed', this.placedInfo(h));
    this.g.audio?.sfx('place');
    this.syncInventory();
  }

  storeHeld() {
    const h = this.held;
    if (!h || !h.def.carry.storable) return;
    this.held = null; this.g.player.carrying = false;
    this.g.entities.store(h); this.bag.push(h);
    this.g.audio?.sfx('pickup');
    this.syncInventory();
  }

  holdFromBag(uid: string) {
    const i = this.bag.findIndex((e) => e.uid === uid);
    if (i < 0) return;
    const e = this.bag[i];
    if (this.held) { if (this.held.def.carry.storable) this.storeHeld(); else this.dropHeld(); }
    this.bag.splice(this.bag.indexOf(e), 1);
    this.g.entities.hold(e, this.holdAnchor);
    this.held = e; this.g.player.carrying = true;
    this.syncInventory();
  }

  private attachHeld(host: Entity, socket: number) {
    const h = this.held!;
    const localYaw = this.g.player.yaw - host.rootOf().yaw;
    if (this.g.entities.attach(h, host, socket, localYaw)) {
      this.held = null; this.g.player.carrying = false;
      this.afterAttach(h, host);
    }
  }

  private afterAttach(child: Entity, host: Entity) {
    const sd = host.def.sockets![child.hostSocket];
    this.g.bus.emit('object.attached', { uid: child.uid, def: child.def.id, name: child.def.nameHe, host: host.uid, hostDef: host.def.id, hostName: host.def.nameHe, tilt: sd.tilt, zone: this.g.world.zoneAt(host.worldPos().x, host.worldPos().z).id });
    this.g.audio?.sfx('attach');
    this.ghost.visible = false;
    this.syncInventory();
    this.g.light.forceNext = true;
  }

  private give(npcId: string) {
    const h = this.held;
    if (!h) return;
    if (this.g.npcs?.receive(npcId, h)) { this.held = null; this.g.player.carrying = false; this.syncInventory(); }
  }

  toggleLamp(e: Entity) {
    e.on = !e.on;
    const glow = e.parts.glow;
    if (glow) (glow.material as THREE.MeshStandardMaterial).emissiveIntensity = e.on ? 6 : 0;
    this.g.bus.emit(e.on ? 'lamp.on' : 'lamp.off', { uid: e.uid });
    this.g.audio?.sfx('click');
    this.g.light.forceNext = true;
  }

  // ---------- adjust mode ----------
  beginAdjust(e: Entity) {
    this.adjusting = e;
    this.adjustStart = { yaw: e.yaw, tilt: e.tilt };
    this.g.player.frozen = true;
    this.g.light.interval = 0; // simulate every frame while aiming
    this.g.bus.emit('adjust.begin', { uid: e.uid, def: e.def.id });
  }

  endAdjust() {
    const e = this.adjusting;
    if (!e) return;
    this.adjusting = null;
    this.g.player.frozen = false;
    this.g.light.interval = 1 / 12;
    store.set({ adjust: null });
    const dYaw = THREE.MathUtils.radToDeg(e.yaw - this.adjustStart.yaw), dTilt = e.tilt - this.adjustStart.tilt;
    if (Math.abs(dYaw) > 0.5 || Math.abs(dTilt) > 0.5) {
      const m = this.g.light.result?.mirrors.get(e.uid);
      this.g.bus.emit('mirror.rotated', { uid: e.uid, def: e.def.id, dYaw: +dYaw.toFixed(1), dTilt: +dTilt.toFixed(1), lit: m?.lit ?? false, incidence: m?.incidence, reflection: m?.reflection });
    }
  }

  private updateAdjust(dt: number) {
    const e = this.adjusting!;
    const input = this.g.input;
    if (input.hit('KeyE') || input.hit('Escape')) { this.endAdjust(); return; }
    if (input.hit('KeyG')) { this.endAdjust(); this.pickUp(e); return; }
    if (e.def.id === 'lantern' && input.hit('KeyF')) this.toggleLamp(e);
    const fine = input.down('ShiftLeft') || input.down('ShiftRight');
    const rate = (fine ? 6 : 28) * dt; // degrees per frame-second
    let dyaw = 0, dtilt = 0;
    if (input.down('KeyA') || input.down('ArrowLeft')) dyaw += rate;
    if (input.down('KeyD') || input.down('ArrowRight')) dyaw -= rate;
    if (input.down('KeyW') || input.down('ArrowUp')) dtilt += rate;
    if (input.down('KeyS') || input.down('ArrowDown')) dtilt -= rate;
    this.dragging = input.mouseDown;
    if (this.dragging) { dyaw -= input.mouseDX * (fine ? 0.03 : 0.12); dtilt -= input.mouseDY * (fine ? 0.03 : 0.12); }
    if (input.wheel) dyaw -= input.wheel * (fine ? 0.25 : 1);
    const target = e.canYaw ? e : e.host ?? e;
    target.yaw += THREE.MathUtils.degToRad(dyaw);
    if (target !== e) target.applyTransform();
    e.tilt += dtilt;
    e.applyTransform();
    if (e.rootOf().state === 'world' && (dyaw || dtilt)) this.g.entities.refreshCollider(e.rootOf());
    if ((dyaw || dtilt) && Math.random() < 0.25) this.g.audio?.sfx('creak');
    const m = this.g.light.result?.mirrors.get(e.uid);
    const [lo, hi] = e.tiltRange;
    const atLimit = e.tilt <= lo + 0.01 || e.tilt >= hi - 0.01;
    let hint = 'A/D או גרירה: לסובב · W/S: להטות · Shift: עדין · E: סיום · G: להרים';
    if (m && !m.facing && e.def.category === 'panel') hint = 'המראה מסתכלת הצידה מהשמש. מאיפה מגיע האור?';
    else if (m && !m.lit && m.facing) hint = 'יש כאן צל. האם השמש מגיעה לכאן בכלל?';
    else if (atLimit && !e.host) hint = 'היא לא מסתובבת יותר מזה כשהיא עומדת על הקרקע. אולי משהו יכול להחזיק אותה?';
    const mountHe = e.host ? `מחוברת ל${e.host.def.nameHe} (${e.socketDef?.he})` : 'עומדת חופשית';
    const yawDeg = (((THREE.MathUtils.radToDeg((e.host ? e.host.rootOf().yaw : 0) + e.yaw) % 360) + 360) % 360);
    store.set({
      adjust: { name: e.def.nameHe, yaw: yawDeg, tilt: e.tilt, mount: mountHe, hint, incidence: m?.lit ? m.incidence : null, reflection: m?.lit ? m.reflection : null },
      prompt: null, prompt2: null,
    });
  }

  // ---------- benches ----------
  private sit(pos: THREE.Vector3) {
    this.sitting = true;
    this.g.player.frozen = true;
    this.g.player.pos.set(pos.x, pos.y + 0.0, pos.z);
    this.g.timeBoost = 20;
    this.g.bus.emit('player.sit', {});
  }
  private stand() { this.sitting = false; this.g.player.frozen = false; this.g.timeBoost = 1; store.set({ prompt: null, prompt2: null }); }

  /** Forget everything in hand (used when loading a save). */
  reset() {
    if (this.adjusting) { this.adjusting = null; store.set({ adjust: null }); }
    if (this.sitting) this.stand();
    this.held = null; this.bag = []; this.focus = null; this.ghost.visible = false; this.ghostTarget = null;
    this.g.player.carrying = false;
  }

  syncInventory() {
    store.set({
      inventory: this.bag.map((e) => ({ uid: e.uid, defId: e.def.id, name: e.def.nameHe, icon: e.def.icon, desc: e.def.descHe })),
      held: this.held ? { name: this.held.def.nameHe, icon: this.held.def.icon } : null,
    });
  }
}
