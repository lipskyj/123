// The playground world: tags, toys and creatures around the core game, all driven by data,
// all reading light through the adapter, all talking through events. It never awards an idea.
import { fromDeg, norm, sub, toDeg } from './geom.js';
import { createBus, createFlags } from './bus.js';
import { makeRng, seedFor } from './rng.js';
import { createMachine, stepMachine } from './state-machine.js';
import { scoreActions, chooseAction } from './utility.js';

const P = ([x, y]) => ({ x, y });
const has = (o, tag) => o.tags.includes(tag);

export function sunAltitude(hour, sun) {
  if (hour <= sun.sunrise || hour >= sun.sunset) return -1;
  return sun.noonAltitude * Math.sin((Math.PI * (hour - sun.sunrise)) / (sun.sunset - sun.sunrise));
}

export function createWorld({ data, light, day = 1, hour = 12.6, bus = createBus() }) {
  const E = data.entities, T = data.tags, F = data.factors, EV = data.events;
  const flags = createFlags(bus);
  const floor = [E.terrain.groundFrom + 2, E.terrain.groundTo - 2];
  const W = { t: 0, day, hour, alt: sunAltitude(hour, E.sun), attempts: [], result: null };
  W.mirrors = E.mirrors.map((m) => ({ id: m.id, name: m.name, pos: P(m.pos), normalDeg: m.normalDeg, normal: fromDeg(m.normalDeg), clean: m.clean ?? 1, reflectance: m.reflectance ?? 0.9, tags: m.tags }));
  W.things = E.things.map((t) => ({ ...t, ice: has(t, 'hasIce') ? 1 : null, sustained: 0, melting: false, melted: false, x: t.startX, dir: -1, running: true }));
  W.creatures = E.creatures.map((c, i) => ({ ...c, i, def: c.machine || null, machine: c.mechanism === 'stateMachine' ? createMachine(c.machine) : null, action: c.mechanism === 'utility' ? 'stayPut' : null, nextDecide: 0.3 * i, targetX: c.x }));
  let rng = makeRng(seedFor(day, 'town'));
  let dirty = true, pendingCause = null, lastChange = null;
  // Who moved things: 'player' (her own try), 'shown' (a "show me" demonstration), 'clock', 'world'.
  // An attempt is recorded only on commitAttempt() (slider released, button pressed), never per drag step.
  const HELP = { player: 'alone', hinted: 'hinted', shown: 'shown' };

  const pay = (extra) => (code) => ({ t: +W.t.toFixed(2), hour: +W.hour.toFixed(2), evidence: EV[code]?.evidence || [], ...extra });
  const emit = (code, extra = {}) => bus.emit(code, pay(extra)(code));
  const thing = (id) => W.things.find((t) => t.id === id);

  function segments() {
    const segs = [], pl = E.terrain.polyline.map(P);
    for (let i = 0; i < pl.length - 1; i++) {
      const a = pl[i], b = pl[i + 1], isFloor = a.y === b.y && a.y <= 41;
      segs.push({ a, b, owner: 'terrain', tags: isFloor ? ['opaque', 'ground'] : ['opaque'] });
    }
    const box = (owner, tags, x0, y0, x1, y1, reflectance) => {
      const c = [P([x0, y0]), P([x1, y0]), P([x1, y1]), P([x0, y1])];
      for (let i = 0; i < 4; i++) segs.push({ a: c[i], b: c[(i + 1) % 4], owner, tags, reflectance });
    };
    for (const t of W.things) {
      if (t.segment) segs.push({ a: P(t.segment[0]), b: P(t.segment[1]), owner: t.id, tags: t.tags, reflectance: t.reflectance });
      else if (t.box) box(t.id, t.tags, t.box[0][0], t.box[0][1], t.box[1][0], t.box[1][1], t.reflectance);
      else if (t.size) box(t.id, t.tags, t.x - t.size[0] / 2, 41, t.x + t.size[0] / 2, 41 + t.size[1]);
    }
    return segs;
  }
  const scene = () => ({ sun: { alt: W.alt, dir: fromDeg(-W.alt) }, mirrors: W.mirrors, segments: segments() });

  function recompute() {
    const cause = pendingCause || 'world';
    pendingCause = null; dirty = false;
    W.result = light.query(scene());
    for (const b of W.result.beams) {
      flags.set('mirrorLit:' + b.mirror, b.receives && b.facing, 'EVT_MIRROR_LIT', 'EVT_MIRROR_SHADED', pay({ mirror: b.mirror, cause }));
      const last = b.hits.length ? b.hits[b.hits.length - 1].id : 'nothing';
      const moved = flags.change('spot:' + b.mirror, last, 'EVT_SPOT_MOVED', pay({ mirror: b.mirror, cause }));
      if (moved && thing(last) && has(thing(last), 'mobile')) emit('EVT_BEAM_BLOCKED', { mirror: b.mirror, by: last, cause });
    }
    for (const t of W.things) {
      const lit = (W.result.lit.get(t.id) || 0) > 0;
      if (has(t, 'target')) flags.set('lit:' + t.id, lit, 'EVT_LIGHT_ON_TARGET', 'EVT_LIGHT_OFF_TARGET', pay({ target: t.id, cause }));
      if (has(t, 'botheredByLight')) {
        const was = flags.get('dazzle:' + t.id);
        flags.set('dazzle:' + t.id, lit, 'EVT_DAZZLED', null, pay({ who: t.id, cause }));
        if (lit && was === false) t.dazzledUntil = W.t + (T.botheredByLight.dazzleSeconds || 4);
      }
    }
  }

  function stepIce(dt) {
    const rule = T.hasIce;
    for (const t of W.things) {
      if (t.ice === null) continue;
      const lit = W.result.lit.get(t.id) || 0;
      if (lit <= 0 || t.melted) { t.sustained = 0; continue; }
      t.sustained += dt;
      if (t.sustained < rule.meltAfterSeconds) continue;
      if (!t.melting) { t.melting = true; emit('EVT_ICE_MELTING', { who: t.id }); }
      t.ice = Math.max(0, t.ice - rule.meltPerSecond * lit * dt);
      if (t.ice === 0) { t.melted = true; emit('EVT_ICE_MELTED', { who: t.id }); }
    }
  }

  const clampFloor = (x) => Math.min(floor[1], Math.max(floor[0], x));
  const moveTo = (c, x, dt) => { const d = x - c.x, s = c.speed * dt; c.x = Math.abs(d) <= s ? x : c.x + Math.sign(d) * s; };

  function stepCreatures(dt) {
    const spots = W.result.beams.map((b) => b.groundSpot).filter(Boolean);
    const nearest = (x) => spots.reduce((best, s) => (!best || Math.abs(s.pt.x - x) < Math.abs(best.pt.x - x) ? s : best), null);
    for (const c of W.creatures) {
      const near = nearest(c.x);
      if (c.mechanism === 'stateMachine') {
        const signals = { spotNear: !!near && Math.abs(near.pt.x - c.x) <= c.seeRadius, spotGone: !spots.length };
        const tr = stepMachine(c.machine, c.def, signals, dt);
        if (tr) emit('EVT_CREATURE_STATE', { who: c.id, ...tr });
        const st = c.machine.state;
        if (st === 'chasing' && near) moveTo(c, clampFloor(near.pt.x), dt);
        else if (st === 'searching') moveTo(c, clampFloor(c.x + Math.sin(W.t * 1.3 + c.i) * 4), dt);
      } else if (c.mechanism === 'utility') {
        if (W.t >= c.nextDecide) {
          c.nextDecide = W.t + (F.decideEverySeconds || 2);
          const sensors = { always: 1, patchExists: near ? 1 : 0, noPatch: near ? 0 : 1,
            coldHere: W.result.sunReaches({ x: c.x, y: 42 }) ? 0 : 1, patchDistance10: near ? Math.abs(near.pt.x - c.x) / 10 : 0 };
          const scores = scoreActions(c, F.rows, sensors);
          const pick = chooseAction(scores, c.traits?.randomness || 0, rng);
          if (pick === 'wander') c.targetX = clampFloor(c.x + (rng() - 0.5) * 60);
          if (pick !== c.action) { emit('EVT_ACTOR_CHOICE', { who: c.id, from: c.action, to: pick }); c.action = pick; }
        }
        if (c.action === 'goToPatch' && near) moveTo(c, clampFloor(near.pt.x + (c.i - 2) * 6), dt);
        else if (c.action === 'wander') moveTo(c, c.targetX, dt);
      }
    }
  }

  function step(dt) {
    W.t += dt;
    for (const t of W.things) {
      if (!t.size || !t.running) continue;
      t.x += t.dir * t.speed * dt;
      if (t.x < t.path[0]) { t.x = t.path[0]; t.dir = 1; }
      if (t.x > t.path[1]) { t.x = t.path[1]; t.dir = -1; }
      dirty = true;
    }
    if (dirty) recompute();
    stepIce(dt);
    stepCreatures(dt);
  }

  const api = {
    bus, W,
    get light() { return W.result; },
    setHour(h, cause = 'clock') { W.hour = h; W.alt = sunAltitude(h, E.sun); dirty = true; pendingCause = cause; if (HELP[cause]) lastChange = { what: 'hour', value: +h.toFixed(2), help: HELP[cause] }; },
    setMirrorDeg(id, deg, cause = 'player') { const m = W.mirrors.find((x) => x.id === id); m.normalDeg = deg; m.normal = fromDeg(deg); dirty = true; pendingCause = cause; if (HELP[cause]) lastChange = { what: 'mirror', value: +deg.toFixed(1), help: HELP[cause] }; },
    // One attempt per committed try: call on slider release or a button press.
    commitAttempt() {
      if (dirty) recompute();
      if (!lastChange) return null;
      const b = W.result.beams[0];
      const a = { t: +W.t.toFixed(2), hour: +W.hour.toFixed(2), ...lastChange, mirrorDeg: +W.mirrors[0].normalDeg.toFixed(1), lightLandsOn: b.hits.length ? b.hits[b.hits.length - 1].id : 'nothing' };
      W.attempts.push(a); lastChange = null; return a;
    },
    setCart(running, x) { const c = W.things.find((t) => t.size); c.running = running; if (x !== undefined) c.x = x; dirty = true; },
    // Mirror angle that sends the current sunlight to a point (a "show me" helper for hints and tests).
    normalToHit(id, pt) { const m = W.mirrors.find((x) => x.id === id); const r = norm(sub(pt, m.pos)); const d = fromDeg(-W.alt); return (toDeg(norm(sub(r, d))) + 360) % 360; },
    newDay(dayNo = W.day + 1) {
      W.day = dayNo; rng = makeRng(seedFor(dayNo, 'town'));
      for (const t of W.things) if (t.ice !== null) Object.assign(t, { ice: 1, sustained: 0, melting: false, melted: false });
      emit('EVT_NEW_DAY', { day: dayNo }); dirty = true;
    },
    step,
  };
  recompute();
  return api;
}
