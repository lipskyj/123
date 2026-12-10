// Living townsfolk: daily routines on a navigation grid, reactions to real light events, speech
// bubbles, Hebrew dialogue filled from live facts, gifts they actually use, and invisible body
// proxies so beams can hit (and be blocked by) people.
import * as THREE from 'three';
import type { Game, NPCApi } from '../game/Game';
import { Rig, type RigStyle } from '../actors/rig';
import { NavGrid } from './nav';
import { NPCS, FOLK_NAMES, FOLK_GREET, FOLK_SEEN, R, say, type NPCDef, type Facts, type Mem, type Place, type ScheduleItem, type Activity } from './data';
import { Rng, hashString } from '../core/rng';
import { GEO } from '../world/geography';
import { inSun } from '../light/lightSim';
import { solarPosition, sunDirection } from '../math/solar';
import { store, toast } from '../game/store';
import type { Entity } from '../entities/entities';
import type { GameEvent } from '../core/events';

interface Override { x: number; z: number; until: number; act: Activity; why: string; face?: THREE.Vector3 }

export class NPC {
  readonly rig: Rig;
  readonly pos = new THREE.Vector3();
  yaw = 0;
  visible = true;
  path: [number, number][] = [];
  goal: [number, number] | null = null;
  arrived = false;
  speed = 0;
  act: Activity = 'idle';
  override: Override | null = null;
  bubble: { text: string; until: number } | null = null;
  bubbleCd = 0;
  talkT = 0; waveT = 0;
  lookAt: THREE.Vector3 | null = null;
  playT = 0;
  stuckT = 0;
  readonly proxy: THREE.Mesh;
  readonly anchor = new THREE.Object3D();
  held: Entity | null = null;
  mem: Mem = { talked: 0, hint: 0, homeLitCount: 0, gifts: [], flags: {} };
  seen: { label: string; time: string } | null = null;
  reacted = new Map<string, number>();
  needPath = true;
  constructor(readonly def: NPCDef, readonly folk: boolean) {
    this.rig = new Rig(def.style);
    this.proxy = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 1, 8), new THREE.MeshBasicMaterial({ visible: false }));
    this.proxy.scale.y = def.style.height;
    this.proxy.userData.optic = { optical: 'cloth', npcId: def.id, tags: ['person'], label: def.nameHe };
    this.anchor.position.set(0.05, def.style.height * 0.62, 0.32);
    this.rig.root.add(this.anchor);
  }
  get id() { return this.def.id; }
}

const PALETTE = ['#5b3a29', '#2f4858', '#6b2d2d', '#3d5a3d', '#4a4a6a', '#7a5c3a', '#33475b', '#5e3c58'];

export class NPCSystem implements NPCApi {
  readonly npcs: NPC[] = [];
  readonly group = new THREE.Group();
  readonly nav: NavGrid;
  private facts = { relaysEver: 0, ledgeStart: null as string | null, ledgeEnd: null as string | null, ledgeDoy: -1 };
  private talking: NPC | null = null;
  private dialogueLine = '';
  private lookTimer = 0;
  private bubbleTimer = 0;
  private pathBudget = 0;
  private lantern: Entity | null = null;

  constructor(private g: Game) {
    this.group.name = 'npcs';
    g.r.scene.add(this.group);
    const w = g.world;
    const t0 = performance.now();
    this.nav = new NavGrid({ x0: -252, x1: 150, z0: -92, z1: 76, cell: 2 }, (x, z) => {
      const h = w.heightAt(x, z);
      // steep ground
      const sx = w.heightAt(x + 1, z) - w.heightAt(x - 1, z), sz = w.heightAt(x, z + 1) - w.heightAt(x, z - 1);
      if (Math.hypot(sx, sz) / 2 > 0.55) return true;
      // frozen river only via bridges
      const bridge = w.phys.groundAt(x, z, h + 4) > h + 0.25;
      if (Math.abs(z - GEO.riverZ(x)) < 5.5 && !bridge) return true;
      for (const c of w.phys.near(x, z, 1.5)) {
        if (c.walkableTop && c.y1 < h + 1.2) continue;
        if (w.phys.contains2D(c, x, z, 0.55)) return true;
      }
      return false;
    });
    console.log(`[rjukan] nav grid ${this.nav.nx}x${this.nav.nz} in ${Math.round(performance.now() - t0)} ms`);

    const rng = new Rng(g.cfg.seed + ':folk');
    const defs: { def: NPCDef; folk: boolean }[] = NPCS.map((d) => ({ def: d, folk: false }));
    const homes = w.specs.filter((s) => s.kind === 'house' && !s.landmark);
    const names = rng.shuffle([...FOLK_NAMES]);
    for (let i = 0; i < g.cfg.npcs.extraTownsfolk && i < names.length && homes.length; i++) {
      const n = names[i];
      const home = homes[rng.int(0, homes.length - 1)];
      const style: RigStyle = {
        height: n.g === 'f' ? rng.range(1.58, 1.7) : rng.range(1.7, 1.85), coat: rng.pick(PALETTE), trousers: '#2b2b30', skirt: n.g === 'f',
        skin: rng.pick(['#f0cdb6', '#e9c3a6', '#ecc9b4']), hair: rng.pick(['#d8c08a', '#6b4a2e', '#3a2a1e', '#b0b0b0']),
        hat: rng.chance(0.7) ? rng.pick(['#3f2f4f', '#55534f', '#2f5d8a', '#7a2a2a']) : null, scarf: rng.chance(0.6) ? rng.pick(['#c0392b', '#e7c26a', '#8a6f9a']) : null,
        braids: n.g === 'f' && rng.chance(0.5), beard: n.g === 'm' && rng.chance(0.6), boots: '#2a211c',
      };
      const stops = rng.shuffle(['cafe', 'shop', 'church', 'square', 'workshop', 'school']).slice(0, 3);
      const sched: ScheduleItem[] = [{ from: 0, to: 9 + rng.range(0, 1.5), at: { building: home.id }, act: 'inside' }];
      let t = sched[0].to;
      for (const s of stops) {
        const len = rng.range(0.8, 1.8);
        sched.push({ from: t, to: t + len, at: s === 'square' ? { x: rng.range(-14, 14), z: rng.range(-26, -6), r: 4 } : { building: s, spot: rng.chance(0.5) ? 'front' : 'side' }, act: s === 'square' ? 'wander' : 'idle' });
        t += len;
      }
      sched.push({ from: t, to: 24, at: { building: home.id }, act: 'inside' });
      defs.push({ folk: true, def: {
        id: 'folk' + i, nameHe: n.name, roleHe: n.g === 'f' ? 'תושבת העיר' : 'תושב העיר', gender: n.g, style, home: home.id, speed: rng.range(1.1, 1.45), pitch: n.g === 'f' ? 1.1 : 0.85,
        schedule: sched,
        greet: () => rng.pick(FOLK_GREET[n.g]),
        topics: [{ id: 'seen', label: 'ראית היום משהו מיוחד?', say: FOLK_SEEN }],
        hints: [() => n.g === 'f' ? 'אני? אני לא מבינה כלום באור. תשאלי את גונאר, המהנדס.' : 'אני? אני לא מבין כלום באור. תשאלי את גונאר, המהנדס.'],
        homeLit: n.g === 'f' ? 'אור בבית שלי! מי עשתה את זה?' : 'אור בבית שלי! מי עשה את זה?',
      } });
    }

    for (const { def, folk } of defs) {
      const n = new NPC(def, folk);
      this.npcs.push(n);
      this.group.add(n.rig.root);
      this.group.add(n.proxy);
      this.placeAtSchedule(n);
    }
    g.light.extraTargets = () => this.npcs.filter((n) => n.visible).map((n) => n.proxy);
    this.subscribe();
    this.bindKeys();
  }

  // ---------------------------------------------------------------- places & schedule

  private spec(id: string) { return this.g.world.specs.find((s) => s.id === id); }

  /** Point in front of a building's door (front = local +z), or a side point. */
  doorPoint(id: string, out = 1.4, side = 0): [number, number] {
    const s = this.spec(id);
    if (!s) return [0, -16];
    const lz = s.d / 2 + out, lx = side;
    const cs = Math.cos(s.rot), sn = Math.sin(s.rot);
    return [s.x + lx * cs + lz * sn, s.z - lx * sn + lz * cs];
  }

  private placePoint(n: NPC, p: Place): [number, number] {
    const k = (hashString(n.id) % 7) - 3; // small personal offset so people don't stack
    if (p.building) {
      if (p.spot === 'front') return this.doorPoint(p.building, 2.6 + (k & 1) * 1.2, k * 1.1);
      if (p.spot === 'side') return this.doorPoint(p.building, 3.2, (this.spec(p.building)?.w ?? 8) / 2 - 1 + k * 0.4);
      return this.doorPoint(p.building, 0.9, 0);
    }
    return [p.x ?? 0, p.z ?? -16];
  }

  scheduleItem(n: NPC, h = this.g.clock.hours): ScheduleItem {
    return n.def.schedule.find((s) => h >= s.from && h < s.to) ?? n.def.schedule[n.def.schedule.length - 1];
  }

  private placeAtSchedule(n: NPC) {
    const s = this.scheduleItem(n);
    const [x, z] = this.nearestFreePoint(...this.placePoint(n, s.at));
    n.pos.set(x, this.g.world.phys.groundAt(x, z, 999), z);
    n.act = s.act; n.goal = [x, z]; n.path = []; n.arrived = true;
    n.visible = s.act !== 'inside';
  }

  private nearestFreePoint(x: number, z: number): [number, number] {
    if (this.nav.freeAt(x, z)) return [x, z];
    const c = this.nav.nearestFree(x, z);
    return c ? this.nav.center(c[0], c[1]) : [x, z];
  }

  // ---------------------------------------------------------------- facts

  private ledgeWindow() {
    const doy = this.g.clock.doy;
    if (this.facts.ledgeDoy === doy) return;
    this.facts.ledgeDoy = doy;
    const p = new THREE.Vector3(GEO.deck.x, this.g.world.heightAt(GEO.deck.x, GEO.deck.z) + 1.6, GEO.deck.z);
    const targets = this.g.world.staticOptical;
    let start: number | null = null, end: number | null = null;
    for (let h = 7; h <= 17; h += 1 / 12) {
      const d = sunDirection(solarPosition(doy, h));
      if (d[1] <= 0) continue;
      if (inSun(p, new THREE.Vector3(d[0], d[1], d[2]), targets)) { if (start === null) start = h; end = h; }
    }
    const fmt = (h: number | null) => h === null ? null : `${Math.floor(h)}:${String(Math.round((h % 1) * 60 / 5) * 5 % 60).padStart(2, '0')}`;
    this.facts.ledgeStart = fmt(start); this.facts.ledgeEnd = fmt(end);
  }

  private ledgeLitNow() {
    const p = new THREE.Vector3(GEO.deck.x, this.g.world.heightAt(GEO.deck.x, GEO.deck.z) + 1.6, GEO.deck.z);
    return this.g.sunElev > 0 && inSun(p, this.g.sunDir, this.g.world.staticOptical);
  }

  factsFor(n: NPC): Facts {
    this.ledgeWindow();
    const res = this.g.light.result;
    const keys = res ? [...res.receipts.keys()] : [];
    const home = n.def.home;
    let lastMirror: Facts['lastMirror'] = null;
    if (res) for (const [uid, m] of res.mirrors) {
      const e = this.g.entities.all.get(uid);
      if (e && m.lit && (e.movedByPlayer || e.rootOf().movedByPlayer)) lastMirror = { incidence: m.incidence, reflection: m.reflection };
    }
    const h = this.g.interaction.held;
    return {
      hour: this.g.clock.hours, time: this.g.clock.label(),
      sunUp: this.g.sunElev > 0,
      ledgeSunNow: this.ledgeLitNow(),
      ledgeSunStart: this.facts.ledgeStart, ledgeSunEnd: this.facts.ledgeEnd,
      homeName: this.spec(home)?.nameHe ?? '',
      homeLitNow: keys.some((k) => k.startsWith(`bld:${home}:`)),
      homeWindowLitNow: keys.some((k) => k.startsWith(`bld:${home}:win:`)),
      homeLitEver: n.mem.homeLitCount > 0,
      selfLitNow: keys.includes('npc:' + n.id),
      litTargetsNow: keys.length,
      squareLitNow: keys.some((k) => k.startsWith('ground:square:')),
      relaysEver: this.facts.relaysEver,
      lastMirror,
      playerHolding: h ? h.def.nameHe : null,
      seen: n.seen,
      hasGift: n.mem.gifts.length > 0,
    };
  }

  // ---------------------------------------------------------------- reactions

  private subscribe() {
    const bus = this.g.bus;
    bus.on('light.lit', (e) => this.onLit(e));
    bus.on('relay.formed', (e) => {
      this.facts.relaysEver++;
      const p = this.pointOf(e.receipt as any);
      if (p) this.nearest(p, 45)?.let((n) => this.react(n, 'relay', say(R.relay, n.def.gender), 30, p));
    });
    bus.on('beam.blocked', (e) => {
      const by = String(e.byKey ?? '');
      if (!by.startsWith('npc:')) return;
      const n = this.npcs.find((x) => 'npc:' + x.id === by);
      if (!n) return;
      const prev = String(e.prevKey ?? '');
      if (prev.startsWith('ground:') && n.override?.why === 'seek') { this.react(n, 'shadow', n.id === 'kari' ? 'תראי! יש לי צל! יש לי צל אמיתי!' : say(R.warm, n.def.gender), 20); return; }
      this.react(n, 'block', say(R.inTheWay, n.def.gender), 4);
      this.stepAside(n);
    });
    bus.on('spectrum.seen', (e) => {
      const p = this.pointOf(e as any);
      if (p) this.nearest(p, 30)?.let((n) => this.react(n, 'rainbow', say(R.rainbow, n.def.gender), 60, p));
    });
    bus.on('building.daylight', (e) => {
      const n = this.npcs.find((x) => x.def.home === e.buildingId);
      if (!n) return;
      n.mem.homeLitCount++;
      const line = n.def.homeLit;
      if (!n.visible) {
        // they come out of the house to see where the light comes from
        n.visible = true; n.override = { ...this.toXZ(this.doorPoint(n.def.home, 2.2)), until: this.g.elapsed + 25, act: 'idle', why: 'look' };
        const [x, z] = this.doorPoint(n.def.home, 0.9); n.pos.set(x, this.g.world.phys.groundAt(x, z, 999), z); n.needPath = true;
      }
      if (this.react(n, 'home', line, 45) && (n.reacted.get('homeWin') ?? -99) < this.g.elapsed - 5) toast(`${n.def.nameHe}: "${line}"`, 'npc', 5000);
      this.g.bus.emit('npc.thanks', { npc: n.id, name: n.def.nameHe, buildingId: e.buildingId, buildingName: e.name });
    });
    bus.on('object.picked', (e) => {
      if (e.origin !== 'astrid') return;
      const a = this.byId('astrid');
      if (a && a.visible && a.pos.distanceTo(this.g.player.pos) < 25) this.react(a, 'mirror', 'זאת המראה מהמסדרון שלי! תשמרי עליה, טוב?', 300);
    });
  }

  private toXZ([x, z]: [number, number]) { return { x, z }; }
  private pointOf(r: { point?: number[] | THREE.Vector3 } | undefined): THREE.Vector3 | null {
    if (!r?.point) return null;
    const p = r.point as any;
    return Array.isArray(p) ? new THREE.Vector3(p[0], p[1], p[2]) : new THREE.Vector3(p.x, p.y, p.z);
  }
  private nearest(p: THREE.Vector3, maxD: number) {
    let best: NPC | null = null, bd = maxD;
    for (const n of this.npcs) { if (!n.visible) continue; const d = n.pos.distanceTo(p); if (d < bd) { bd = d; best = n; } }
    return { let: (f: (n: NPC) => void) => { if (best) f(best); } };
  }
  byId(id: string) { return this.npcs.find((n) => n.id === id) ?? null; }

  private onLit(e: GameEvent) {
    const p = this.pointOf(e as any);
    const label = String(e.buildingName ?? e.entityName ?? e.label ?? e.materialHe ?? '');
    const key = String(e.key ?? '');
    if (p) for (const n of this.npcs) {
      const homeHit = key.startsWith(`bld:${n.def.home}:`);
      if ((n.visible && n.pos.distanceTo(p) < 45) || homeHit) n.seen = { label, time: this.g.clock.label() };
    }
    // light through a resident's own window: they notice it from inside or from the street
    const home = this.npcs.find((n) => !n.folk && key.startsWith(`bld:${n.def.home}:win:`)) ?? this.npcs.find((n) => key.startsWith(`bld:${n.def.home}:win:`));
    if (home && this.react(home, 'homeWin', home.def.homeLit, 60)) {
      home.mem.homeLitCount++;
      if (home.visible) home.lookAt = this.sourcePos(e.source as string) ?? null;
      if (home.pos.distanceTo(this.g.player.pos) > 40 || !home.visible) toast(`${home.def.nameHe}: "${home.def.homeLit}"`, 'npc', 5000);
    }
    if (key.startsWith('npc:')) {
      const n = this.byId(key.slice(4));
      if (n && n.override?.why !== 'seek') { this.react(n, 'lit', say(R.blinded, n.def.gender), 15); n.lookAt = this.sourcePos(e.source as string) ?? null; }
    }
    if (key.startsWith('ground:square:')) {
      const n = this.nearestFolk(p);
      if (n) this.react(n, 'square', say(R.squareLit, n.def.gender), 120);
    }
  }
  private nearestFolk(p: THREE.Vector3 | null) {
    if (!p) return null;
    return this.npcs.filter((n) => n.visible && n.pos.distanceTo(p) < 50).sort((a, b) => a.pos.distanceTo(p) - b.pos.distanceTo(p))[0] ?? null;
  }
  private sourcePos(uid: string) { const e = this.g.entities.all.get(uid); return e ? e.faceCenter() : null; }

  /** Speak a line as a bubble; `cooldown` (s) stops the same reaction repeating. */
  react(n: NPC, kind: string, text: string, cooldown = 10, lookAt?: THREE.Vector3) {
    const last = n.reacted.get(kind) ?? -Infinity;
    if (this.g.elapsed - last < cooldown) return false;
    n.reacted.set(kind, this.g.elapsed);
    this.speak(n, text);
    if (lookAt) n.lookAt = lookAt.clone();
    this.g.bus.emit('npc.reacted', { npc: n.id, name: n.def.nameHe, kind, text });
    return true;
  }

  speak(n: NPC, text: string, secs = Math.max(3.5, text.length * 0.075)) {
    n.bubble = { text, until: this.g.elapsed + secs };
    n.talkT = secs;
    if (n.visible && n.pos.distanceTo(this.g.player.pos) < 40) this.g.audio.sfx('talk');
    this.tts(n, text);
  }

  private tts(n: NPC, text: string) {
    if (!store.get().settings.speech || typeof speechSynthesis === 'undefined') return;
    if (n.pos.distanceTo(this.g.player.pos) > 25 && this.talking !== n) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'he-IL'; u.pitch = n.def.pitch; u.rate = n.id === 'kari' ? 1.1 : 0.95;
    const v = speechSynthesis.getVoices().find((v) => v.lang.startsWith('he'));
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  private stepAside(n: NPC) {
    const a = n.yaw + Math.PI / 2 * (Math.random() < 0.5 ? 1 : -1);
    const [x, z] = this.nearestFreePoint(n.pos.x + Math.sin(a) * 2.5, n.pos.z + Math.cos(a) * 2.5);
    n.override = { x, z, until: this.g.elapsed + 20, act: 'idle', why: 'aside' };
    n.needPath = true;
  }

  // ---------------------------------------------------------------- NPCApi

  forFocus(cb: (id: string, name: string, pos: THREE.Vector3) => void) {
    for (const n of this.npcs) if (n.visible) cb(n.id, n.def.nameHe, n.pos.clone().setY(n.pos.y + 1));
  }

  talk(id: string) {
    const n = this.byId(id);
    if (!n) return;
    this.talking = n;
    n.mem.talked++;
    n.lookAt = this.g.player.pos.clone();
    if (n.mem.talked === 1) this.g.bus.emit('npc.met', { npc: n.id, name: n.def.nameHe, role: n.def.roleHe });
    this.g.bus.emit('npc.talked', { npc: n.id, name: n.def.nameHe });
    this.dialogueLine = n.def.greet(this.factsFor(n), n.mem);
    this.showDialogue(n);
    this.g.input.releaseLock();
    this.tts(n, this.dialogueLine);
  }

  private options(n: NPC) {
    const f = this.factsFor(n);
    const o = n.def.topics.filter((t) => !t.when || t.when(f, n.mem)).map((t) => ({ id: t.id, label: t.label }));
    o.push({ id: 'hint', label: 'יש לך רעיון בשבילי?' });
    o.push({ id: 'bye', label: 'להתראות!' });
    return o;
  }

  private showDialogue(n: NPC) {
    store.set({ screen: 'dialogue', dialogue: { npcId: n.id, name: n.def.nameHe, role: n.def.roleHe, line: this.dialogueLine, options: this.options(n) } });
  }

  choose(id: string) {
    const n = this.talking;
    if (!n) return;
    if (id === 'bye') { this.talking = null; n.waveT = 1.4; this.g.resume(); return; }
    const f = this.factsFor(n);
    if (id === 'hint') {
      const k = Math.min(n.mem.hint, n.def.hints.length - 1);
      this.dialogueLine = n.def.hints[k](f, n.mem);
      n.mem.hint++;
      this.g.bus.emit('hint.given', { npc: n.id, level: k + 1, source: 'npc' });
    } else {
      const t = n.def.topics.find((x) => x.id === id);
      if (!t) return;
      this.dialogueLine = t.say(f, n.mem);
      this.g.bus.emit('npc.topic', { npc: n.id, topic: id });
    }
    this.g.audio.sfx('talk');
    n.talkT = 2.5;
    this.tts(n, this.dialogueLine);
    this.showDialogue(n);
  }

  private bindKeys() {
    window.addEventListener('keydown', (e) => {
      if (store.get().screen !== 'dialogue' || !this.talking) return;
      const m = /^Digit([1-9])$/.exec(e.code);
      if (m) {
        const o = store.get().dialogue?.options[Number(m[1]) - 1];
        if (o) this.choose(o.id);
      } else if (e.code === 'KeyE') this.choose('bye');
    });
  }

  receive(id: string, e: Entity): boolean {
    const n = this.byId(id);
    if (!n) return false;
    const r = n.def.accept?.(e.def.id) ?? { keep: false, say: n.def.gender === 'f' ? 'תודה, אבל זה שלך. את תמצאי לזה שימוש.' : 'תודה, אבל זה שלך. את תמצאי לזה שימוש.' };
    this.speak(n, r.say);
    n.lookAt = this.g.player.pos.clone();
    if (!r.keep) { this.g.audio.sfx('deny'); return false; }
    e.owner = n.id;
    n.mem.gifts.push(e.def.id);
    this.g.audio.sfx('discover');
    if (e.def.id === 'lantern') {
      const [x, z] = this.doorPoint(n.def.home, 0.7, 1.6);
      this.g.entities.placeInWorld(e, new THREE.Vector3(x, this.g.world.phys.groundAt(x, z, 999), z), this.spec(n.def.home)?.rot ?? 0);
      this.lantern = e;
    } else {
      this.g.entities.hold(e, n.anchor);
      e.parts.root.position.set(0, -0.15, 0);
      n.held = e;
    }
    this.g.bus.emit('npc.received', { npc: n.id, name: n.def.nameHe, def: e.def.id, item: e.def.nameHe, uid: e.uid });
    return true;
  }

  // ---------------------------------------------------------------- update

  update(dt: number) {
    const g = this.g;
    this.pathBudget = 2;
    this.lookTimer -= dt;
    if (this.lookTimer <= 0) { this.lookTimer = 1.5; this.seekLight(); }
    for (const n of this.npcs) this.updateNPC(n, dt);
    if (this.lantern) { const want = g.nightFactor() > 0.25; if (this.lantern.on !== want) { this.lantern.on = want; const gl = this.lantern.parts.glow; if (gl) gl.visible = want; } }
    this.bubbleTimer -= dt;
    if (this.bubbleTimer <= 0) { this.bubbleTimer = 1 / 30; this.updateBubbles(); }
  }

  /** Sunlit ground patches attract people (warmth); Kari stands right in them. */
  private seekLight() {
    const res = this.g.light.result;
    if (!res) return;
    const pts: THREE.Vector3[] = [];
    for (const [k, r] of res.receipts) if (k.startsWith('ground:') && r.power > 0.02) pts.push(r.point.clone());
    if (!pts.length) return;
    for (const n of this.npcs) {
      if (!n.visible || this.talking === n || (n.override && n.override.why !== 'seek')) continue;
      if (n.override?.why === 'seek') continue;
      const p = pts.reduce((a, b) => (a.distanceTo(n.pos) < b.distanceTo(n.pos) ? a : b));
      const d = p.distanceTo(n.pos);
      if (d > 42 || n.reacted.has('seek:' + Math.round(p.x) + ',' + Math.round(p.z))) continue;
      n.reacted.set('seek:' + Math.round(p.x) + ',' + Math.round(p.z), this.g.elapsed);
      const inPatch = n.id === 'kari';
      const off = inPatch ? 0 : (n.id.length % 2 ? 1.6 : -1.6);
      const [x, z] = this.nearestFreePoint(p.x + off, p.z + (inPatch ? 0 : 0.6));
      n.override = { x, z, until: this.g.elapsed + 40, act: inPatch ? 'play' : 'idle', why: 'seek', face: p };
      n.needPath = true;
      this.speak(n, say(R.patch, n.def.gender));
      this.g.bus.emit('npc.seeklight', { npc: n.id, name: n.def.nameHe, x: p.x, z: p.z });
    }
  }

  private updateNPC(n: NPC, dt: number) {
    const g = this.g;
    const sched = this.scheduleItem(n);
    if (n.override && (g.elapsed > n.override.until || (n.override.why === 'seek' && !this.patchStillThere(n.override.face)))) { n.override = null; n.needPath = true; }
    const talkingNow = this.talking === n && store.get().screen === 'dialogue';
    if (this.talking === n && !talkingNow) this.talking = null;

    let gx: number, gz: number, act: Activity;
    if (n.override) { gx = n.override.x; gz = n.override.z; act = n.override.act; }
    else {
      [gx, gz] = this.placePoint(n, sched.at); act = sched.act;
      [gx, gz] = this.nearestFreePoint(gx, gz);
    }
    if (act === 'play' && !n.override) {
      // run between random spots around the play area
      n.playT -= dt;
      const r = sched.at.r ?? 6;
      if (n.playT <= 0 && n.arrived) { n.playT = 2 + Math.random() * 4; const a = Math.random() * Math.PI * 2, d = Math.random() * r; n.goal = this.nearestFreePoint(gx + Math.cos(a) * d, gz + Math.sin(a) * d); n.needPath = true; }
      if (n.goal) { gx = n.goal[0]; gz = n.goal[1]; }
    } else if (act === 'wander' && !n.override) {
      n.playT -= dt;
      const r = sched.at.r ?? 4;
      if (n.playT <= 0 && n.arrived) { n.playT = 6 + Math.random() * 8; const a = Math.random() * Math.PI * 2; n.goal = this.nearestFreePoint(gx + Math.cos(a) * r, gz + Math.sin(a) * r); n.needPath = true; }
      if (n.goal) { gx = n.goal[0]; gz = n.goal[1]; }
    }

    // appear from / disappear into buildings
    if (act === 'inside') {
      if (!n.visible) { n.act = 'inside'; return; }
    } else if (!n.visible) {
      const [x, z] = this.nearestFreePoint(...this.doorPoint(n.def.home, 1.2));
      n.pos.set(x, g.world.phys.groundAt(x, z, 999), z); n.visible = true; n.needPath = true;
    }
    n.act = act;

    if (!n.goal || Math.hypot(n.goal[0] - gx, n.goal[1] - gz) > 0.8) { n.goal = [gx, gz]; n.needPath = true; }
    if (n.needPath && this.pathBudget > 0) {
      this.pathBudget--;
      n.needPath = false;
      if (Math.hypot(gx - n.pos.x, gz - n.pos.z) < 0.6) { n.path = []; }
      else n.path = this.nav.findPath(n.pos.x, n.pos.z, gx, gz) ?? [[gx, gz]];
      n.arrived = n.path.length === 0;
    }

    // walking
    let speed = 0;
    if (!talkingNow && n.path.length) {
      const [tx, tz] = n.path[0];
      const dx = tx - n.pos.x, dz = tz - n.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.35) { n.path.shift(); if (!n.path.length) n.arrived = true; }
      else {
        const pp = g.player.pos;
        const blockedByPlayer = Math.hypot(pp.x - n.pos.x, pp.z - n.pos.z) < 1.1 && (pp.x - n.pos.x) * dx + (pp.z - n.pos.z) * dz > 0;
        const run = act === 'play' || n.override?.why === 'seek' && n.id === 'kari';
        const v = blockedByPlayer ? 0 : n.def.speed * (run ? 1.25 : 1);
        const step = Math.min(d, v * dt);
        const nx = n.pos.x + (dx / d) * step, nz = n.pos.z + (dz / d) * step;
        const r = g.world.phys.resolve(nx, nz, n.pos.y, 0.3, n.def.style.height, 0.45, n.held?.uid);
        const moved = Math.hypot(r.x - n.pos.x, r.z - n.pos.z);
        n.pos.x = r.x; n.pos.z = r.z;
        speed = moved / Math.max(dt, 1e-4);
        n.stuckT = v > 0 && moved < step * 0.3 ? n.stuckT + dt : 0;
        if (n.stuckT > 1.5) { n.stuckT = 0; if (n.path.length > 1) n.path.shift(); else n.needPath = true; }
        const want = Math.atan2(dx, dz);
        n.yaw += wrap(want - n.yaw) * Math.min(1, dt * 8);
      }
    }
    if (act === 'inside' && n.arrived) { n.visible = false; }
    n.pos.y = g.world.phys.groundAt(n.pos.x, n.pos.z, n.pos.y + 0.5);

    // facing when standing
    if (!n.path.length || talkingNow) {
      const target = talkingNow ? g.player.pos : n.lookAt ?? n.override?.face ?? (g.player.pos.distanceTo(n.pos) < 5 ? g.player.pos : null);
      if (target) n.yaw += wrap(Math.atan2(target.x - n.pos.x, target.z - n.pos.z) - n.yaw) * Math.min(1, dt * 4);
    }
    if (n.lookAt && n.bubble === null) n.lookAt = null;

    n.talkT = Math.max(0, n.talkT - dt);
    n.waveT = Math.max(0, n.waveT - dt);
    if (n.bubble && g.elapsed > n.bubble.until) n.bubble = null;

    // Kari plays with her mirror: sweeping it slowly so any light that reaches it dances around
    if (n.held) {
      const t = g.elapsed;
      n.anchor.rotation.set(-0.25 + Math.sin(t * 0.7) * 0.3, Math.sin(t * 0.45) * 0.9, 0);
    }

    n.rig.root.visible = n.visible;
    n.rig.root.position.copy(n.pos);
    n.rig.root.rotation.y = n.yaw;
    n.rig.update(dt, {
      speed, grounded: true, carrying: !!n.held, talking: talkingNow || n.talkT > 0 ? 1 : 0, wave: n.waveT > 0 ? 1 : 0,
      sit: 0, lookYaw: 0, work: act === 'work' && !n.path.length && !talkingNow ? 1 : 0,
    });
    n.proxy.position.set(n.pos.x, n.pos.y + n.def.style.height / 2, n.pos.z);
    n.proxy.updateMatrixWorld();
  }

  private patchStillThere(p?: THREE.Vector3) {
    const res = this.g.light.result;
    if (!res || !p) return false;
    for (const [k, r] of res.receipts) if ((k.startsWith('ground:') || k.startsWith('npc:')) && r.point.distanceTo(p) < 3.5) return true;
    return false;
  }

  private tmp = new THREE.Vector3();
  private updateBubbles() {
    const cam = this.g.r.camera;
    const w = window.innerWidth, h = window.innerHeight;
    const out: { id: string; text: string; x: number; y: number; visible: boolean; speaker: string }[] = [];
    for (const n of this.npcs) {
      if (!n.bubble || !n.visible) continue;
      const p = this.tmp.copy(n.pos); p.y += n.def.style.height + 0.35;
      const dist = p.distanceTo(cam.position);
      p.project(cam);
      const vis = p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1 && dist < 60;
      out.push({ id: n.id, text: n.bubble.text, x: (p.x * 0.5 + 0.5) * w, y: (-p.y * 0.5 + 0.5) * h, visible: vis, speaker: n.def.nameHe });
    }
    // keep bubbles from overlapping: nearer ones (lower on screen) stay, others move up
    out.sort((a, b) => b.y - a.y);
    for (let i = 1; i < out.length; i++) for (let j = 0; j < i; j++) {
      if (Math.abs(out[i].x - out[j].x) < 230 && Math.abs(out[i].y - out[j].y) < 52) out[i].y = out[j].y - 54;
    }
    const prev = store.get().bubbles;
    if (out.length || prev.length) store.set({ bubbles: out });
  }

  // ---------------------------------------------------------------- persistence

  snapshot() {
    return this.npcs.map((n) => ({ id: n.id, mem: n.mem, seen: n.seen, held: n.held?.uid ?? null }));
  }
  restore(s: { id: string; mem: Mem; seen: NPC['seen']; held: string | null }[]) {
    for (const x of s) {
      const n = this.byId(x.id);
      if (!n) continue;
      n.mem = x.mem; n.seen = x.seen;
      if (x.held) {
        const e = this.g.entities.all.get(x.held);
        if (e) { this.g.entities.hold(e, n.anchor); e.parts.root.position.set(0, -0.15, 0); e.owner = n.id; n.held = e; }
      }
      if (n.mem.gifts.includes('lantern')) {
        const e = [...this.g.entities.all.values()].find((q) => q.def.id === 'lantern' && q.owner === n.id);
        if (e) this.lantern = e;
      }
      this.placeAtSchedule(n);
    }
  }
  reset() { for (const n of this.npcs) { n.override = null; n.bubble = null; this.placeAtSchedule(n); } }
}

function wrap(a: number) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
