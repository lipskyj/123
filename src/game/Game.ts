// The orchestrator: owns the world, player, systems and the frame loop.
import * as THREE from 'three';
import { DEFAULT_WORLD, type WorldConfig } from '../config/world';
import { Renderer } from '../engine/render';
import { Input } from '../engine/input';
import { CameraRig } from '../engine/cameraRig';
import { World } from '../world/world';
import { Player } from '../actors/player';
import { Clock } from './clock';
import { EventBus } from '../core/events';
import { store } from './store';
import { GEO } from '../world/geography';
import { EntityManager } from '../entities/entities';
import { spawnItems } from '../world/items';
import { LightSystem } from './lightSystem';
import { Interaction } from './interaction';
import { Audio } from '../engine/audio';
import { NPCSystem } from '../npc/npcs';
import { Atmosphere } from '../engine/atmosphere';
import { Notebook } from './notebook';
import { Hints } from './hints';
import { Opportunities } from './opportunities';
import { Telemetry } from './telemetry';
import { applySave, readSave, writeSave } from './save';
import { toast } from './store';

/** Optional subsystems registered later (NPCs, notebook, ...) implement this. */
export interface NPCApi {
  talk(id: string): void;
  receive(id: string, e: import('../entities/entities').Entity): boolean;
  forFocus(cb: (id: string, name: string, pos: THREE.Vector3) => void): void;
}

export class Game {
  readonly r: Renderer;
  readonly input: Input;
  readonly cam: CameraRig;
  readonly world: World;
  readonly player: Player;
  readonly clock: Clock;
  readonly bus = new EventBus();
  readonly cfg: WorldConfig;
  readonly entities: EntityManager;
  readonly light: LightSystem;
  readonly interaction: Interaction;
  readonly audio = new Audio();
  npcs: NPCApi | null = null;
  people!: NPCSystem;
  readonly notebook: Notebook;
  readonly hints: Hints;
  readonly opps: Opportunities;
  readonly telemetry: Telemetry;
  started = false;
  readonly atmosphere: Atmosphere;
  private lastZone = '';
  private autosaveT = 0;
  timeBoost = 1;
  /** Systems updated each playing frame, in order (NPCs, rules, notebook...). */
  readonly systems: { update(dt: number): void }[] = [];
  private suppressPauseUntil = 0;
  private last = performance.now();
  private envTimer = 0;
  private uiTimer = 0;
  private frames = 0; private fpsT = 0;
  running = false;
  elapsed = 0;
  sunDir = new THREE.Vector3(0, 1, 0);
  sunElev = 0;
  private envElev = -99;

  constructor(canvas: HTMLCanvasElement, cfg: WorldConfig = DEFAULT_WORLD) {
    this.cfg = cfg;
    const s = store.get().settings;
    this.r = new Renderer(canvas, s.quality);
    this.input = new Input(canvas);
    this.input.sensitivity = s.sensitivity; this.input.invertY = s.invertY;
    this.cam = new CameraRig(this.r.camera);
    this.world = new World(cfg);
    this.r.scene.add(this.world.group);
    this.player = new Player(this.world.phys);
    this.r.scene.add(this.player.rig.root);
    this.entities = new EntityManager(this.world.phys);
    this.r.scene.add(this.entities.group);
    spawnItems(cfg, this.world, this.entities);
    this.light = new LightSystem(this);
    this.interaction = new Interaction(this);
    this.player.onStep = (run) => this.audio.sfx(run ? 'stepRun' : 'step');
    this.player.onJump = () => this.audio.sfx('jump');
    this.player.onLand = () => this.audio.sfx('land');
    this.cam.blockers = this.world.staticOptical.filter((o) => !(o as THREE.InstancedMesh).isInstancedMesh);
    this.cam.minY = (x, z) => this.world.heightAt(x, z);
    this.clock = new Clock(1913, cfg.time.month, cfg.time.day, cfg.time.startHour, s.timeSpeed);
    this.clock.frozen = s.freezeTime;
    this.player.spawn(-4, -8, Math.PI);
    this.cam.yaw = 0; // camera south of player looking north toward the sunlit slope
    this.updateSun(true);
    const npcs = new NPCSystem(this);
    this.npcs = npcs; this.people = npcs;
    this.systems.push(npcs);
    this.notebook = new Notebook(this);
    this.hints = new Hints(this);
    this.opps = new Opportunities(this);
    this.opps.generate();
    this.telemetry = new Telemetry(this);
    const chimneys: THREE.Vector3[] = [];
    for (const b of this.world.buildings.values()) if (b.chimney) chimneys.push(b.group.localToWorld(b.chimney.clone()));
    this.atmosphere = new Atmosphere(this.r.scene, chimneys);
    this.systems.push(this.hints);
    this.systems.push({ update: (dt) => this.telemetry.update(dt) });
    this.systems.push({ update: (dt) => { this.autosaveT += dt; if (this.autosaveT > 60) { this.autosaveT = 0; this.saveGame(); } } });
    window.addEventListener('beforeunload', () => { if (this.started) { this.saveGame(); this.telemetry.flush(); } });
    this.bindFlowKeys();
  }

  updateSun(force = false) {
    const d = this.clock.sunDir();
    this.sunDir.set(d[0], d[1], d[2]);
    this.sunElev = this.clock.sun().elevation;
    this.r.setSun(this.sunDir, this.sunElev);
    if (force) { this.r.updateEnvironment(); this.envElev = this.sunElev; }
  }

  start() {
    this.running = true;
    this.last = performance.now();
    const loop = () => {
      requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      if (this.testHold) return; // automated tests step the sim themselves
      this.step(dt);
      this.r.render();
    };
    requestAnimationFrame(loop);
  }

  /** One simulation step. Exposed so automated tests can drive the game deterministically. */
  step(dt: number) {
    const screen = store.get().screen;
    const playing = screen === 'playing';
    this.input.enabled = playing;
    if (playing) {
      this.elapsed += dt;
      this.bus.now = this.elapsed;
      this.clock.tick(dt, this.timeBoost);
      this.interaction.update(dt);
    }
    this.player.update(playing ? dt : 0, this.input, this.cam.yaw);
    this.cam.update(dt, this.input, this.player.pos, !playing || (!!this.interaction.adjusting && this.input.mouseDown));
    if (playing) for (const s of this.systems) s.update(dt);
    this.light.update(playing ? dt : dt * 0.5);
    this.audio.update(dt, this.light.playerInSun ? 1 : 0);
    this.atmosphere.reduced = store.get().settings.reduceMotion;
    this.atmosphere.update(dt, this.r.camera.position);
    const night = this.nightFactor();
    const lampMat = this.world.scenery.group.userData.lampMat as THREE.MeshStandardMaterial;
    lampMat.emissiveIntensity = 0.15 + 3 * night;

    this.envTimer += dt;
    let refreshEnv = false;
    if (this.envTimer > 8) { this.envTimer = 0; refreshEnv = Math.abs(this.sunElev - this.envElev) > 0.5; }
    this.updateSun(refreshEnv);

    this.frames++; this.fpsT += dt;
    this.uiTimer += dt;
    if (this.uiTimer > 0.2) {
      this.uiTimer = 0;
      const z = this.world.zoneAt(this.player.pos.x, this.player.pos.z);
      if (playing && z.id !== this.lastZone) { this.lastZone = z.id; this.bus.emit('zone.entered', { zone: z.id, he: z.he }); }
      const sunNote = this.sunElev < -0.5 ? (this.clock.hours < 12 ? 'השמש עוד לא זרחה' : 'השמש כבר שקעה')
        : this.light.playerInSun ? '☀ את עומדת בשמש!' : 'השמש מעל האופק, אבל ההרים מסתירים אותה';
      this.audio.setWind(Math.min(1, Math.max(0, this.player.pos.y / 70)));
      store.set({
        inSun: this.light.playerInSun, sunNote,
        time: this.clock.label(), date: this.clock.dateLabelHe(), sunElev: this.sunElev,
        zone: z.he, compass: this.cam.yaw, fps: Math.round(this.frames / Math.max(0.001, this.fpsT)),
      });
      if (this.fpsT > 1) { this.frames = 0; this.fpsT = 0; }
    }
    this.input.endFrame();
  }

  nightFactor() { return THREE.MathUtils.smoothstep(-this.sunElev, -3, 6); }

  // ---------- flow ----------
  newGame() {
    if (this.started) { try { sessionStorage.setItem('rjukan.autostart', 'new'); } catch { /* ignore */ } location.reload(); return; }
    this.started = true;
    store.set({ screen: 'playing' }); this.input.requestLock(); this.audio.start(); this.applySettings();
    this.bus.emit('game.started', { seed: this.cfg.seed });
  }
  continueGame() {
    const s = readSave();
    if (!s) { this.newGame(); return; }
    if (s.seed !== this.cfg.seed || this.started) {
      try { sessionStorage.setItem('rjukan.autostart', 'continue'); } catch { /* ignore */ }
      const u = new URL(location.href); u.searchParams.set('seed', s.seed); location.href = u.toString();
      return;
    }
    applySave(this, s);
    this.started = true;
    store.set({ screen: 'playing' }); this.input.requestLock(); this.audio.start(); this.applySettings();
    this.bus.emit('game.loaded', { seed: s.seed });
    toast('המשחק נטען. ממשיכים מאיפה שעצרת.', 'info');
  }
  resume() { store.set({ screen: 'playing', dialogue: null }); this.input.requestLock(); this.audio.start(); }
  pause() { if (store.get().screen === 'playing') { store.set({ screen: 'paused' }); this.input.releaseLock(); this.saveGame(); } }
  openScreen(s: 'inventory' | 'notebook') { store.set({ screen: s }); this.input.releaseLock(); }
  toTitle() { store.set({ screen: 'title' }); this.input.releaseLock(); }
  saveGame(manual = false) {
    if (!this.started) return false;
    const ok = writeSave(this);
    store.set({ hasSave: ok || store.get().hasSave });
    if (manual) toast(ok ? 'המשחק נשמר ✓' : 'לא הצלחתי לשמור (הדפדפן חוסם אחסון)', 'info');
    return ok;
  }
  applySettings() {
    const s = store.get().settings;
    this.input.sensitivity = s.sensitivity; this.input.invertY = s.invertY;
    this.clock.speed = s.timeSpeed; this.clock.frozen = s.freezeTime;
    this.audio.setVolumes(s.volume, s.music);
  }
  holdFromInventory(uid: string) { this.interaction.holdFromBag(uid); this.resume(); }
  dialogueChoose(id: string) { (this.npcs as any)?.choose?.(id); }
  private bindFlowKeys() {
    window.addEventListener('keydown', (e) => {
      const scr = store.get().screen;
      if (e.code === 'Escape') {
        if (scr === 'playing' && (this.interaction.adjusting || this.interaction.sitting)) {
          if (this.interaction.adjusting) this.interaction.endAdjust();
          this.suppressPauseUntil = performance.now() + 400;
          return;
        }
        if (scr === 'playing') this.pause();
        else if (scr !== 'title' && scr !== 'loading') this.resume();
      } else if (e.code === 'KeyI') {
        if (scr === 'playing') this.openScreen('inventory'); else if (scr === 'inventory') this.resume();
      } else if (e.code === 'Tab') {
        if (scr === 'playing') this.openScreen('notebook'); else if (scr === 'notebook') this.resume();
      } else if (e.code === 'Backquote') store.set({ dev: !store.get().dev });
    });
    this.input.onLockChange = (locked) => { if (!locked && store.get().screen === 'playing' && !this.allowUnlocked && performance.now() > this.suppressPauseUntil) this.pause(); };
    this.r.renderer.domElement.addEventListener('click', () => { if (store.get().screen === 'playing') this.input.requestLock(); });
  }
  /** Automated tests run without pointer lock. */
  allowUnlocked = false;
  /** Automated tests: pause the real-time loop while they step deterministically. */
  testHold = false;

  /** Teleport helper (debug + tests). */
  teleport(x: number, z: number) { this.player.spawn(x, z, this.player.yaw); this.cam.target.copy(this.player.pos); }
  ledge() { return GEO.ledge; }
  /** Debug/test helpers. */
  give(defId: string) {
    const p = this.player.pos; const e = this.entities.spawn(defId, p.x, p.y, p.z, 0, undefined, 'debug');
    this.interaction.pickUp(e); return e;
  }
  setTime(h: number) { this.clock.hours = h; this.updateSun(true); this.people?.reset(); }
  /** TEST ONLY: orient a mirror so the law of reflection sends sunlight (or `from`) to a point. */
  aimAt(uid: string, x: number, y: number, z: number, from?: [number, number, number]) {
    const e = this.entities.all.get(uid)!;
    this.r.scene.updateMatrixWorld();
    const c = e.faceCenter();
    const inc = from ? c.clone().sub(new THREE.Vector3(...from)).normalize() : this.sunDir.clone().negate();
    const n = new THREE.Vector3(x, y, z).sub(c).normalize().sub(inc).normalize();
    const hostYaw = e.host ? e.host.rootOf().yaw : 0;
    e.yaw = Math.atan2(n.x, n.z) - hostYaw; e.tilt = THREE.MathUtils.radToDeg(Math.asin(n.y));
    e.applyTransform(); this.r.scene.updateMatrixWorld(); this.light.forceNext = true;
    return { yaw: e.yaw, tilt: e.tilt, range: e.tiltRange };
  }
}
