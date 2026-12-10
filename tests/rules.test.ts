import { describe, it, expect } from 'vitest';
import { applyRules, emptyProgress, type NotebookState } from '../src/game/notebook';
import { stageOf, HINTS } from '../src/game/hints';
import { generateLots, LANDMARKS } from '../src/config/town';
import { DEFAULT_WORLD, withSeed } from '../src/config/world';

const fresh = (): NotebookState => ({ p: emptyProgress(), measurements: [], fired: [], entries: [] });
const ev = (type: string, data: Record<string, unknown> = {}) => ({ type, t: 0, ...data });

describe('rules engine (state transitions)', () => {
  it('first sun writes one observation, only once', () => {
    const s = fresh();
    expect(applyRules(s, ev('player.sun'), '11:00').entries.length).toBe(1);
    expect(applyRules(s, ev('player.sun'), '11:05').entries.length).toBe(0);
    expect(s.p.reachedSun).toBe(true);
  });

  it('a lit target counts only when light was reflected', () => {
    const s = fresh();
    applyRules(s, ev('light.lit', { reflections: 0, zone: 'square', label: 'שלג' }), 't');
    expect(s.p.litSomething).toBe(false);
    applyRules(s, ev('light.lit', { reflections: 1, zone: 'square', label: 'שלג', incidence: 30 }), 't');
    expect(s.p.litSomething).toBe(true);
    expect(s.p.litTown).toBe(true);
  });

  it('the law-of-reflection principle needs three different measured angles', () => {
    const s = fresh();
    const rot = (a: number) => applyRules(s, ev('mirror.rotated', { lit: true, incidence: a, reflection: a }), 't');
    rot(20); rot(21); // same 5° bucket
    expect(s.entries.some((e) => e.kind === 'principle')).toBe(false);
    rot(35);
    expect(s.entries.some((e) => e.kind === 'principle')).toBe(false);
    const r = rot(50);
    const pr = r.entries.find((e) => e.kind === 'principle');
    expect(pr).toBeTruthy();
    expect(pr!.body).toContain('50°→50°'); // quotes her own data
  });

  it('an unlit rotation is not a measurement', () => {
    const s = fresh();
    applyRules(s, ev('mirror.rotated', { lit: false, incidence: 10, reflection: 10 }), 't');
    expect(s.p.measured).toBe(0);
  });

  it('heat principle requires both cloths', () => {
    const s = fresh();
    applyRules(s, ev('heat.melt', { kind: 'snow', cloth: 'blackCloth' }), 't');
    expect(s.entries.some((e) => e.kind === 'principle')).toBe(false);
    applyRules(s, ev('heat.melt', { kind: 'snow', cloth: 'whiteCloth' }), 't');
    expect(s.entries.some((e) => e.kind === 'principle')).toBe(true);
  });

  it('observations never explain (no "because")', () => {
    const s = fresh();
    for (const t of ['player.sun', 'mirror.sunlit', 'beam.blocked', 'spectrum.seen']) applyRules(s, ev(t, { name: 'מראה', byLabel: 'ארגז', prevLabel: 'קיר' }), 't');
    for (const e of s.entries.filter((e) => e.kind === 'observation')) expect(e.body).not.toMatch(/כי |בגלל|מפני ש/);
  });
});

describe('hint stages follow real progress', () => {
  it('advances through the stages', () => {
    const p = emptyProgress();
    expect(stageOf(p)).toBe('findSun');
    p.reachedSun = true; expect(stageOf(p)).toBe('findMirror');
    p.pickedMirror = true; expect(stageOf(p)).toBe('catchSun');
    p.mirrorSunlit = true; expect(stageOf(p)).toBe('sendLight');
    p.litSomething = true; expect(stageOf(p)).toBe('reachTown');
    p.litTown = true; expect(stageOf(p)).toBe('goFurther');
    p.relay = true; p.measured = 3; expect(stageOf(p)).toBe('explore');
  });
  it('every stage has three layers', () => {
    for (const k of Object.keys(HINTS)) expect(HINTS[k as keyof typeof HINTS].length).toBe(3);
  });
});

describe('procedural variation keeps the geography', () => {
  it('different seeds change the lots but never the landmarks', () => {
    const a = generateLots(DEFAULT_WORLD), b = generateLots(withSeed('another-valley'));
    const sig = (l: typeof a) => l.map((s) => `${s.x.toFixed(1)},${s.z.toFixed(1)},${s.color}`).join('|');
    expect(sig(a)).not.toBe(sig(b));
    for (const lot of [...a, ...b]) expect(LANDMARKS.some((l) => l.id === lot.id)).toBe(false);
    // no generated lot overlaps a landmark footprint
    for (const lot of [...a, ...b]) for (const l of LANDMARKS) {
      const overlap = Math.abs(lot.x - l.x) < (lot.w + l.w) / 2 && Math.abs(lot.z - l.z) < (lot.d + l.d) / 2;
      expect(overlap).toBe(false);
    }
  });
  it('the same seed reproduces the same town', () => {
    expect(JSON.stringify(generateLots(withSeed('x1')))).toBe(JSON.stringify(generateLots(withSeed('x1'))));
  });
});
