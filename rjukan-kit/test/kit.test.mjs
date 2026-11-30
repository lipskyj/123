// Run from rjukan-kit/:  node --test test/kit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createKit, createLightAdapter, scoreActions, chooseAction } from '../src/index.js';
import { reflect, fromDeg, dot } from '../src/geom.js';

const dir = fileURLToPath(new URL('../data/', import.meta.url));
const j = (f) => JSON.parse(fs.readFileSync(dir + f, 'utf8'));
const data = () => ({ entities: j('entities.json'), tags: j('tags.json'), factors: j('factors.json'), events: j('events.json') });
const kit = (opts) => { const k = createKit(data(), opts); k.setCart(false, 600); k.step(0.01); return k; };
const aim = (k, pt, cause = 'player') => { k.setMirrorDeg('mirrorA', k.normalToHit('mirrorA', pt), cause); k.step(0.01); k.commitAttempt(); };
const codes = (k, from = 0) => k.bus.log.slice(from).map((e) => e.code);
const lastHit = (k) => { const h = k.light.beams[0].hits; return h.length ? h[h.length - 1].id : 'nothing'; };

test('reflection keeps the angle: in and out make equal angles with the normal', () => {
  for (const [dDeg, nDeg] of [[-10, 194], [-5, 170], [-30, 200]]) {
    const d = fromDeg(dDeg), n = fromDeg(nDeg), r = reflect(d, n);
    assert.ok(Math.abs(Math.abs(dot(d, n)) - Math.abs(dot(r, n))) < 1e-12);
    assert.ok(Math.abs(Math.hypot(r.x, r.y) - 1) < 1e-12);
  }
});

test('at noon the default aim lights the square', () => {
  const k = kit();
  assert.equal(lastHit(k), 'square');
  assert.ok(k.light.lit.get('square') > 0);
});

test('a moving cart cuts the beam: one blocked event, then light returns', () => {
  const k = kit();
  const n0 = k.bus.log.length;
  k.setCart(false, 470); k.step(0.01);           // the cart sits in the beam's path
  assert.equal(lastHit(k), 'cart');
  k.step(0.01); k.step(0.01);                    // nothing changes: no repeat events
  const c = codes(k, n0);
  assert.equal(c.filter((x) => x === 'EVT_BEAM_BLOCKED').length, 1);
  assert.equal(c.filter((x) => x === 'EVT_LIGHT_OFF_TARGET').length, 1);
  const blocked = k.bus.log.find((e) => e.code === 'EVT_BEAM_BLOCKED');
  assert.deepEqual(blocked.evidence, ['straight', 'blocks']);
  k.setCart(false, 600); k.step(0.01);
  assert.equal(lastHit(k), 'square');
});

test('light bounces off the ice rink into the neighbour\'s window and dazzles her once', () => {
  const k = kit();
  const n0 = k.bus.log.length;
  aim(k, { x: 335, y: 41 });
  const ids = k.light.beams[0].hits.map((h) => h.id);
  assert.deepEqual(ids, ['rink', 'neighbour']);
  k.step(0.01); k.step(0.01);
  assert.equal(codes(k, n0).filter((x) => x === 'EVT_DAZZLED').length, 1);
});

test('ice melts only after sustained light, and the melted event fires once', () => {
  const k = kit();
  aim(k, { x: 398, y: 55 });
  assert.equal(lastHit(k), 'snowman');
  const sm = k.W.things.find((t) => t.id === 'snowman');
  for (let i = 0; i < 20; i++) k.step(0.1);      // 2 s: below the 3 s threshold
  assert.equal(sm.ice, 1);
  for (let i = 0; i < 400; i++) k.step(0.1);     // 40 s more
  assert.equal(sm.ice, 0);
  assert.equal(codes(k).filter((x) => x === 'EVT_ICE_MELTED').length, 1);
  assert.equal(codes(k).filter((x) => x === 'EVT_ICE_MELTING').length, 1);
});

test('light that wanders off resets the melt: no instant melting from a passing beam', () => {
  const k = kit();
  const sm = k.W.things.find((t) => t.id === 'snowman');
  for (let r = 0; r < 10; r++) {
    aim(k, { x: 398, y: 55 }); for (let i = 0; i < 20; i++) k.step(0.1);
    aim(k, { x: 430, y: 41 }); k.step(0.1);
  }
  assert.equal(sm.ice, 1);
});

test('no events while nothing changes', () => {
  const k = kit();
  const n0 = k.bus.log.length;
  for (let i = 0; i < 300; i++) k.step(0.05);
  const c = codes(k, n0).filter((x) => !['EVT_ACTOR_CHOICE', 'EVT_CREATURE_STATE'].includes(x));
  assert.deepEqual(c, []);
});

test('the sun moving shades the mirror late in the day: no light to return', () => {
  const k = kit();
  const n0 = k.bus.log.length;
  k.setHour(15.4); k.step(0.01);
  assert.equal(k.light.beams[0].receives, false);
  assert.equal(lastHit(k), 'nothing');
  const shaded = k.bus.log.slice(n0).find((e) => e.code === 'EVT_MIRROR_SHADED');
  assert.ok(shaded);
  assert.equal(shaded.cause, 'clock');
  assert.ok(shaded.evidence.includes('moves'));
});

test('the cat chases the spot (state machine) and settles after searching', () => {
  const k = kit();
  const cat = k.W.creatures.find((c) => c.id === 'cat');
  for (let i = 0; i < 20; i++) k.step(0.1);
  assert.equal(cat.machine.state, 'chasing');
  const x0 = cat.x;
  for (let i = 0; i < 30; i++) k.step(0.1);
  assert.ok(Math.abs(cat.x - 430) < Math.abs(x0 - 430) || Math.abs(cat.x - 430) < 2);
  k.setHour(15.4); k.step(0.1);
  assert.equal(cat.machine.state, 'searching');
  for (let i = 0; i < 110; i++) k.step(0.1);
  assert.equal(cat.machine.state, 'sleeping');
});

test('same day, same choices; the seed makes a day replayable', () => {
  const run = (day) => { const k = kit({ day }); for (let i = 0; i < 600; i++) k.step(0.05); return k.bus.log.filter((e) => e.code === 'EVT_ACTOR_CHOICE').map((e) => e.who + ':' + e.to + '@' + e.t).join('|'); };
  assert.equal(run(20), run(20));
});

test('utility: a warm-loving bird scores the lit patch higher than a cool one', () => {
  const rows = data().factors.rows, sensors = { always: 1, patchExists: 1, noPatch: 0, coldHere: 1, patchDistance10: 5 };
  const warm = scoreActions({ kind: 'pigeon', traits: { warmth: 90 } }, rows, sensors);
  const cool = scoreActions({ kind: 'pigeon', traits: { warmth: 10 } }, rows, sensors);
  assert.ok(warm.goToPatch > cool.goToPatch);
  assert.equal(chooseAction({ a: 1, b: 2 }, 0, Math.random), 'b');   // randomness 0 = deterministic
});

test('the kit reports evidence, never credit', () => {
  const k = kit();
  aim(k, { x: 335, y: 41 }); aim(k, { x: 430, y: 41 });
  for (const e of k.bus.log) { assert.ok(Array.isArray(e.evidence)); assert.equal('gain' in e, false); assert.equal('idea' in e, false); }
  assert.equal(typeof k.gain, 'undefined');
});

test('player changes are recorded as attempts for the teacher log', () => {
  const k = kit();
  aim(k, { x: 335, y: 41 });
  const a = k.W.attempts.at(-1);
  assert.equal(a.what, 'mirror');
  assert.equal(a.lightLandsOn, 'neighbour');
});

test('a show-me aim is logged as shown, never as her own try', () => {
  const k = kit();
  const n0 = k.bus.log.length;
  aim(k, { x: 398, y: 55 }, 'shown');
  const ev = k.bus.log.slice(n0);
  assert.ok(ev.length > 0);
  assert.ok(ev.every((e) => e.cause !== 'player'));
  assert.equal(k.W.attempts.at(-1).help, 'shown');
});

test('one slider drag is one attempt, not one per step', () => {
  const k = kit();
  for (let i = 0; i < 50; i++) { k.setMirrorDeg('mirrorA', 185 + i * 0.2, 'player'); k.step(0.016); }
  k.commitAttempt();
  assert.equal(k.W.attempts.length, 1);
  assert.equal(k.W.attempts[0].help, 'alone');
});

test('ice returns only a little light: the bounce is weak but still reaches the window', () => {
  const k = kit();
  aim(k, { x: 335, y: 41 });
  const hits = k.light.beams[0].hits;
  assert.ok(hits[1].intensity < 0.1 && hits[1].intensity > 0);
  assert.ok(hits[0].intensity > 0.8);
});

test('the light adapter refuses a rule that breaks the contract', () => {
  assert.throws(() => createLightAdapter({}));
  const bad = createLightAdapter({ query: () => ({ beams: [] }) });
  assert.throws(() => bad.query({}));
});
