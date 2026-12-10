import { describe, it, expect } from 'vitest';
import { reflect, incidenceAngle, fresnelSchlick, mirrorNormalFor, refract, norm, dot, patchSize } from '../src/math/optics';
import { resolveFractions, OPTICS } from '../src/config/optics';

describe('law of reflection', () => {
  it('reflects off a horizontal mirror', () => {
    const r = reflect({ x: 1, y: -1, z: 0 }, { x: 0, y: 1, z: 0 });
    expect(r).toEqual({ x: 1, y: 1, z: 0 });
  });
  it('angle of incidence equals angle of reflection for many random cases', () => {
    for (let i = 0; i < 500; i++) {
      const d = norm({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 });
      const n = norm({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 });
      const r = reflect(d, n);
      expect(incidenceAngle(d, n)).toBeCloseTo(incidenceAngle(r, n), 6);
      // reflected ray stays in the plane of incidence and keeps unit length
      expect(Math.hypot(r.x, r.y, r.z)).toBeCloseTo(1, 9);
      expect(dot(d, n)).toBeCloseTo(-dot(r, n), 9);
    }
  });
  it('mirrorNormalFor sends light exactly to the target', () => {
    const inc = norm({ x: 0.2, y: -0.12, z: 0.97 });
    const to = norm({ x: -0.3, y: -0.4, z: 0.86 });
    const n = mirrorNormalFor(inc, to);
    const r = reflect(inc, n);
    expect(r.x).toBeCloseTo(to.x, 9); expect(r.y).toBeCloseTo(to.y, 9); expect(r.z).toBeCloseTo(to.z, 9);
  });
  it('normal incidence sends light straight back', () => {
    expect(reflect({ x: 0, y: 0, z: -1 }, { x: 0, y: 0, z: 1 })).toEqual({ x: 0, y: 0, z: 1 });
  });
});

describe('refraction and Fresnel', () => {
  it('Snell: bends toward the normal entering glass', () => {
    const d = norm({ x: Math.sin(0.5), y: -Math.cos(0.5), z: 0 });
    const t = refract(d, { x: 0, y: 1, z: 0 }, 1 / 1.5)!;
    expect(Math.asin(t.x)).toBeCloseTo(Math.asin(Math.sin(0.5) / 1.5), 6);
  });
  it('total internal reflection returns null', () => {
    const d = norm({ x: Math.sin(1.2), y: -Math.cos(1.2), z: 0 });
    expect(refract(d, { x: 0, y: 1, z: 0 }, 1.5)).toBeNull();
  });
  it('water reflects more at grazing angles (angle-dependent reflection)', () => {
    expect(fresnelSchlick(1, 0.02)).toBeCloseTo(0.02, 5);
    expect(fresnelSchlick(0.05, 0.02)).toBeGreaterThan(0.7);
    const steep = resolveFractions(OPTICS.water, 0.95), grazing = resolveFractions(OPTICS.water, 0.08);
    expect(grazing.spec).toBeGreaterThan(steep.spec * 10);
  });
  it('energy fractions never exceed 1', () => {
    for (const [k, m] of Object.entries(OPTICS)) for (const c of [0.05, 0.5, 1]) {
      const f = resolveFractions(m, c);
      expect(f.spec + f.trans + f.diff + f.abs, k).toBeLessThanOrEqual(1.0001);
    }
  });
  it('black cloth absorbs far more than white cloth or snow', () => {
    expect(OPTICS.blackCloth.absorb).toBeGreaterThan(OPTICS.whiteCloth.absorb * 3);
    expect(OPTICS.snow.diffuse).toBeGreaterThan(OPTICS.wood.diffuse);
  });
  it('patches grow with distance (the sun is not a point) and stretch on slanted surfaces', () => {
    const near = patchSize(1, 10, 1), far = patchSize(1, 200, 1), slant = patchSize(1, 10, 0.3);
    expect(far.w).toBeGreaterThan(near.w + 1.5);
    expect(slant.h).toBeGreaterThan(near.h * 3);
  });
});
