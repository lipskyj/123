// Solar geometry (NOAA general solar position algorithm, ~0.1 deg accuracy).
// Rjukan, Telemark, Norway.
export const RJUKAN = { lat: 59.879, lon: 8.594, utcOffsetHours: 1 };

const rad = Math.PI / 180;
const deg = 180 / Math.PI;

export interface SolarPosition {
  elevation: number; // degrees above horizon (geometric, no refraction)
  azimuth: number; // degrees clockwise from true north
  declination: number;
}

export function dayOfYear(year: number, month: number, day: number): number {
  const start = Date.UTC(year, 0, 1);
  return Math.floor((Date.UTC(year, month - 1, day) - start) / 86400000) + 1;
}

/**
 * @param doy day of year (1..366)
 * @param localHours local clock time in hours (e.g. 12.5 = 12:30)
 */
export function solarPosition(doy: number, localHours: number, lat = RJUKAN.lat, lon = RJUKAN.lon, tz = RJUKAN.utcOffsetHours): SolarPosition {
  const g = ((2 * Math.PI) / 365) * (doy - 1 + (localHours - tz - 12) / 24);
  const eqtime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const timeOffset = eqtime + 4 * lon - 60 * tz; // minutes
  const tst = localHours * 60 + timeOffset; // true solar time, minutes
  const ha = (tst / 4 - 180) * rad; // hour angle
  const phi = lat * rad;
  const cosZen = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha);
  const zen = Math.acos(Math.min(1, Math.max(-1, cosZen)));
  const elevation = 90 - zen * deg;
  // azimuth clockwise from north
  let az = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(decl) * Math.cos(phi)) * deg + 180;
  az = ((az % 360) + 360) % 360;
  return { elevation, azimuth: az, declination: decl * deg };
}

/** Unit vector pointing TOWARD the sun in world space (x = east, y = up, z = south). */
export function sunDirection(p: SolarPosition): [number, number, number] {
  const el = p.elevation * rad, az = p.azimuth * rad;
  return [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
}

/** Find local times of sunrise/sunset (geometric horizon) by bisection. */
export function daylightWindow(doy: number): { rise: number; set: number; noon: number; maxElevation: number } {
  let noon = 12, best = -90;
  for (let h = 8; h <= 16; h += 0.05) {
    const e = solarPosition(doy, h).elevation;
    if (e > best) { best = e; noon = h; }
  }
  const solve = (a: number, b: number) => {
    for (let i = 0; i < 40; i++) {
      const m = (a + b) / 2;
      const em = solarPosition(doy, m).elevation, ea = solarPosition(doy, a).elevation;
      if (Math.sign(em) === Math.sign(ea)) a = m; else b = m;
    }
    return (a + b) / 2;
  };
  return { rise: solve(noon - 11.9, noon), set: solve(noon, noon + 11.9), noon, maxElevation: best };
}
