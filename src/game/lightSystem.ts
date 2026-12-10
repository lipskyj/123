// Runs the light simulation and turns raw results into world state + events.
// Every event here is derived from what the ray tracer actually found.
import * as THREE from 'three';
import { simulateLight, inSun, type LightResult, type Receipt } from '../light/lightSim';
import { BeamViz } from '../light/beamViz';
import type { Game } from './Game';
import { OPTICS } from '../config/optics';
import { Textures } from '../engine/textures';

interface LitState { lit: boolean; on: number; off: number; last: Receipt }
interface ChainState { stable: string | null; stableFor: number; label?: string; current: string | null; blockedBy: string | null; reflections: number; orient: string }

export class LightSystem {
  result: LightResult | null = null;
  readonly viz: BeamViz;
  private timer = 0;
  private sunTimer = 0;
  private lit = new Map<string, LitState>();
  private chains = new Map<string, ChainState>();
  private mirrorSun = new Map<string, boolean>();
  private daylight = new Map<string, number>();
  private daylightAnnounced = new Set<string>();
  playerInSun = false;
  extraTargets: () => THREE.Object3D[] = () => [];
  private meltDecals: THREE.Mesh[] = [];
  interval = 1 / 12;
  forceNext = false;

  constructor(private g: Game) { this.viz = new BeamViz(g.r.scene); }

  sunPower() { return THREE.MathUtils.smoothstep(this.g.sunElev, -0.3, 2.5); }

  targets(): THREE.Object3D[] {
    return [...this.g.world.staticOptical, ...this.g.entities.opticalMeshes(), ...this.extraTargets()];
  }

  update(dt: number) {
    this.timer += dt;
    this.sunTimer += dt;
    if (this.timer >= this.interval || this.forceNext) {
      const simDt = this.timer;
      this.timer = 0; this.forceNext = false;
      this.g.r.scene.updateMatrixWorld();
      const sources = [...this.g.entities.all.values()].filter((e) => e.state !== 'stored' && (e.parts.face || e.def.emitter));
      this.result = simulateLight({
        sunDir: this.g.sunDir, sunPower: this.sunPower(), targets: this.targets(), sources,
        zoneOf: (p) => this.g.world.zoneAt(p.x, p.z).id,
      });
      this.process(simDt);
    }
    if (this.sunTimer > 0.5) {
      this.sunTimer = 0;
      const head = this.g.player.pos.clone().add(new THREE.Vector3(0, 1.3, 0));
      const was = this.playerInSun;
      this.playerInSun = this.sunPower() > 0.05 && inSun(head, this.g.sunDir, this.g.world.staticOptical);
      if (this.playerInSun && !was) this.g.bus.emit('player.sun', { zone: this.g.world.zoneAt(head.x, head.z).id });
      this.directSunHeat(0.5);
    }
    this.viz.update(dt, this.result);
    this.updateGlints();
  }

  /** Sunlit mirrors glow; when your eye is inside the reflected beam they flare like a second sun. */
  private updateGlints() {
    if (!this.result) return;
    const cam = this.g.r.camera.position;
    for (const [uid, m] of this.result.mirrors) {
      const e = this.g.entities.all.get(uid);
      const mat = e?.parts.face?.material as THREE.MeshStandardMaterial | undefined;
      if (!e || !mat || !mat.emissive) continue;
      let k = 0;
      if (m.lit && m.outDir) {
        const toCam = cam.clone().sub(e.faceCenter()).normalize();
        const a = Math.max(0, toCam.dot(m.outDir));
        k = 0.25 + 40 * Math.pow(a, 900) + 2.5 * Math.pow(a, 60);
      }
      mat.emissive.setRGB(1, 0.86, 0.62);
      mat.emissiveIntensity = k;
    }
  }

  private process(dt: number) {
    const res = this.result!;
    const seen = new Set<string>();
    for (const r of res.receipts.values()) {
      if (r.power < 0.02) continue;
      seen.add(r.key);
      let s = this.lit.get(r.key);
      if (!s) this.lit.set(r.key, (s = { lit: false, on: 0, off: 0, last: r }));
      s.last = r; s.on += dt; s.off = 0;
      if (!s.lit && s.on > 0.35) {
        s.lit = true;
        this.g.bus.emit('light.lit', this.describe(r));
        if (r.tags.includes('spectrum')) this.g.bus.emit('spectrum.seen', this.describe(r));
      }
      // heat deposited into entities
      if (r.entityUid && r.heat > 0) {
        const e = this.g.entities.all.get(r.entityUid);
        if (e) e.temperature += r.heat * dt * (r.tags.includes('focused') ? 4 : 1.2);
      }
    }
    for (const [k, s] of this.lit) {
      if (seen.has(k)) continue;
      s.on = 0; s.off += dt;
      if (s.lit && s.off > 0.8) { s.lit = false; this.g.bus.emit('light.unlit', this.describe(s.last)); }
      if (!s.lit && s.off > 5) this.lit.delete(k);
    }

    // mirrors entering / leaving sunlight
    for (const [uid, m] of res.mirrors) {
      const prev = this.mirrorSun.get(uid) ?? false;
      if (m.lit !== prev) {
        this.mirrorSun.set(uid, m.lit);
        const e = this.g.entities.all.get(uid);
        if (e && e.state !== 'stored') this.g.bus.emit(m.lit ? 'mirror.sunlit' : 'mirror.shaded', { uid, name: e.def.nameHe, def: e.def.id, zone: this.g.world.zoneAt(e.worldPos().x, e.worldPos().z).id });
      }
    }

    // chains: relays and blocking
    const alive = new Set<string>();
    for (const c of res.chains) {
      alive.add(c.source);
      const src = this.g.entities.all.get(c.source);
      const orient = src ? `${src.yaw.toFixed(3)}|${src.tilt.toFixed(2)}|${src.worldPos().toArray().map((v) => v.toFixed(1)).join(',')}` : '';
      let st = this.chains.get(c.source);
      if (!st) this.chains.set(c.source, (st = { stable: null, stableFor: 0, current: null, blockedBy: null, reflections: 0, orient }));
      const moved = st.orient !== orient;
      st.orient = orient;
      if (c.terminalKey === st.current) st.stableFor += dt; else { st.current = c.terminalKey; st.stableFor = 0; }
      if (moved) { st.blockedBy = null; }
      if (st.stableFor > 1.0 && st.current !== st.stable) {
        // a new, settled destination
        const blocker = st.current && /^(npc:|ent:|player)/.test(st.current) && !moved && st.stable && !st.stable.startsWith('npc:') ? st.current : null;
        if (blocker && st.stable) {
          if (st.blockedBy !== blocker) this.g.bus.emit('beam.blocked', { source: c.source, prevKey: st.stable, prevLabel: st.label, byKey: blocker, byLabel: c.terminalLabel });
          st.blockedBy = blocker;
        } else if (st.blockedBy && st.current === st.stable) {
          st.blockedBy = null;
        } else {
          if (st.blockedBy && c.terminalKey === st.stable) this.g.bus.emit('beam.restored', { source: c.source, key: st.stable });
          st.stable = st.current; st.label = c.terminalLabel; st.reflections = c.reflections; st.blockedBy = null;
          if (c.reflections >= 2 && c.terminalKey) {
            this.g.bus.emit('relay.formed', { source: c.source, reflections: c.reflections, terminalKey: c.terminalKey, terminalLabel: c.terminalLabel, receipt: this.describe(res.receipts.get(c.terminalKey)) });
          }
        }
      }
      if (st.blockedBy && c.terminalKey === st.stable && st.stableFor > 0.6) {
        this.g.bus.emit('beam.restored', { source: c.source, key: st.stable, label: st.label });
        st.blockedBy = null;
      }
    }
    for (const k of [...this.chains.keys()]) if (!alive.has(k)) this.chains.delete(k);

    // building interiors brighten when light enters through windows
    const per = new Map<string, number>();
    for (const r of res.receipts.values()) if (r.buildingId && r.windowIndex !== undefined) per.set(r.buildingId, (per.get(r.buildingId) ?? 0) + r.power);
    for (const [id, b] of this.g.world.buildings) {
      const target = Math.min(1, (per.get(id) ?? 0) * 2.5);
      const cur = this.daylight.get(id) ?? 0;
      const next = cur + (target - cur) * Math.min(1, dt * 2);
      this.daylight.set(id, next);
      const night = this.g.nightFactor();
      b.glassMat.emissive.setRGB(1, 0.72 + 0.2 * next, 0.38 + 0.4 * next);
      b.glassMat.emissiveIntensity = 0.55 * night + 2.6 * next;
      if (next > 0.35 && !this.daylightAnnounced.has(id)) {
        this.daylightAnnounced.add(id);
        this.g.bus.emit('building.daylight', { buildingId: id, name: b.spec.nameHe, level: next });
      } else if (next < 0.08 && this.daylightAnnounced.has(id)) {
        this.daylightAnnounced.delete(id);
        this.g.bus.emit('building.dark', { buildingId: id, name: b.spec.nameHe });
      }
    }
    this.heatEffects(dt);
  }

  buildingDaylight(id: string) { return this.daylight.get(id) ?? 0; }

  private directSunHeat(dt: number) {
    const sp = this.sunPower();
    if (sp < 0.05) return;
    for (const e of this.g.entities.all.values()) {
      if (e.state !== 'world' || !e.def.heat) continue;
      const p = e.worldPos().add(new THREE.Vector3(0, 0.15, 0));
      if (inSun(p, this.g.sunDir, this.targets(), e.uid)) {
        const opt = e.parts.face?.userData.optic?.optical as string | undefined;
        const absorb = opt ? OPTICS[opt]?.absorb ?? 0.3 : 0.3;
        e.temperature += sp * absorb * 0.35 * dt;
      }
    }
  }

  private heatEffects(dt: number) {
    for (const e of this.g.entities.all.values()) {
      if (!e.def.heat) continue;
      e.temperature = Math.max(0, e.temperature - dt * 0.08 * e.temperature); // cooling to the cold air
      if (e.def.id === 'iceBlock' && e.temperature > (e.def.heat.meltAt ?? 6) * 0.25) {
        const before = e.melt;
        e.melt = Math.min(1, e.melt + dt * 0.05 * (e.temperature / (e.def.heat.meltAt ?? 6)));
        const s = 1 - e.melt * 0.85;
        e.parts.root.scale.set(s, Math.max(0.12, s), s);
        if (before < 0.15 && e.melt >= 0.15) this.g.bus.emit('heat.melt', { uid: e.uid, kind: 'ice', name: e.def.nameHe });
        if (e.melt >= 1 && e.state === 'world') {
          const p = e.worldPos();
          this.spawnPuddle(p);
          this.g.bus.emit('heat.melted', { uid: e.uid, kind: 'ice' });
          if (this.g.interaction.adjusting === e) this.g.interaction.endAdjust();
          this.g.entities.remove(e);
        }
      }
      if ((e.def.id === 'blackCloth' || e.def.id === 'whiteCloth') && e.state === 'world' && e.temperature > 1.4 && !(e as any).meltedSnow) {
        (e as any).meltedSnow = true;
        const p = e.worldPos();
        const dec = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), new THREE.MeshStandardMaterial({ color: '#5d6a74', roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.75, polygonOffset: true, polygonOffsetFactor: -2 }));
        dec.rotation.x = -Math.PI / 2; dec.position.set(p.x, this.g.world.heightAt(p.x, p.z) + 0.015, p.z);
        this.g.r.scene.add(dec); this.meltDecals.push(dec);
        this.g.bus.emit('heat.melt', { uid: e.uid, kind: 'snow', cloth: e.def.id, name: e.def.nameHe });
      }
    }
  }

  spawnPuddle(p: THREE.Vector3) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.45, 24), new THREE.MeshStandardMaterial({ color: '#2a3a48', roughness: 0.03, metalness: 0.4, envMapIntensity: 1.4, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(p.x, this.g.world.heightAt(p.x, p.z) + 0.02, p.z);
    m.userData.optic = { optical: 'water', tags: ['puddle'], label: 'שלולית' };
    m.receiveShadow = true;
    this.g.r.scene.add(m);
    this.g.world.staticOptical.push(m);
    void Textures;
  }

  describe(r?: Receipt) {
    if (!r) return {};
    const zone = r.tags.find((t) => t.startsWith('zone:'))?.slice(5) ?? '';
    let ownerName: string | undefined;
    if (r.buildingId) ownerName = this.g.world.buildings.get(r.buildingId)?.spec.nameHe;
    let entityName: string | undefined;
    if (r.entityUid) entityName = this.g.entities.all.get(r.entityUid)?.def.nameHe;
    return {
      key: r.key, power: +r.power.toFixed(3), material: r.material, materialHe: r.materialHe, tags: r.tags, label: r.label,
      buildingId: r.buildingId, buildingName: ownerName, windowIndex: r.windowIndex, entityUid: r.entityUid, entityName, npcId: r.npcId,
      zone, reflections: r.reflections, source: r.source, incidence: +r.incidenceDeg.toFixed(1), point: r.point.toArray().map((v) => +v.toFixed(2)),
    };
  }

  isLit(key: string) { return !!this.lit.get(key)?.lit; }
  litKeys() { return [...this.lit.entries()].filter(([, s]) => s.lit).map(([k]) => k); }
}
