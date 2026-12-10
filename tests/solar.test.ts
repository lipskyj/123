import { describe, it, expect } from 'vitest';
import { solarPosition, sunDirection, dayOfYear, daylightWindow, RJUKAN } from '../src/math/solar';

describe('solar geometry for Rjukan', () => {
  const dec10 = dayOfYear(1913, 12, 10);
  it('noon elevation in December is about 90 - lat + declination (~7 deg)', () => {
    const w = daylightWindow(dec10);
    expect(w.maxElevation).toBeGreaterThan(6.3);
    expect(w.maxElevation).toBeLessThan(7.8);
    expect(90 - RJUKAN.lat + solarPosition(dec10, w.noon).declination).toBeCloseTo(w.maxElevation, 0);
  });
  it('the sun is due south (az ~180) near local solar noon, east of south in the morning', () => {
    const w = daylightWindow(dec10);
    expect(solarPosition(dec10, w.noon).azimuth).toBeGreaterThan(175);
    expect(solarPosition(dec10, w.noon).azimuth).toBeLessThan(185);
    expect(solarPosition(dec10, 10).azimuth).toBeLessThan(160);
  });
  it('short December day (~6h), long June day (~18h)', () => {
    const d = daylightWindow(dec10), j = daylightWindow(dayOfYear(1913, 6, 21));
    expect(d.set - d.rise).toBeGreaterThan(5.3); expect(d.set - d.rise).toBeLessThan(6.6);
    expect(j.set - j.rise).toBeGreaterThan(17.5);
  });
  it('sun direction is a unit vector pointing up when the sun is up', () => {
    const v = sunDirection(solarPosition(dec10, 12.3));
    expect(Math.hypot(...v)).toBeCloseTo(1, 9);
    expect(v[1]).toBeGreaterThan(0);
    expect(v[2]).toBeGreaterThan(0.9); // z = south
  });
  it('equinox noon elevation ~ 90 - latitude', () => {
    const m = daylightWindow(dayOfYear(1913, 3, 20));
    expect(m.maxElevation).toBeCloseTo(90 - RJUKAN.lat, 0);
  });
});
