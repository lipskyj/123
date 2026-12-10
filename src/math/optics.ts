// Pure optics. No game knowledge here: these are the physical laws the world obeys.
export type V3 = { x: number; y: number; z: number };

export const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;
export const len = (a: V3) => Math.sqrt(dot(a, a));
export const norm = (a: V3): V3 => { const l = len(a) || 1; return { x: a.x / l, y: a.y / l, z: a.z / l }; };
export const scale = (a: V3, s: number): V3 => ({ x: a.x * s, y: a.y * s, z: a.z * s });
export const sub = (a: V3, b: V3): V3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
export const add = (a: V3, b: V3): V3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });

/** Law of reflection: r = d - 2 (d·n) n. d = incoming propagation direction, n = unit surface normal. */
export function reflect(d: V3, n: V3): V3 {
  const k = 2 * dot(d, n);
  return { x: d.x - k * n.x, y: d.y - k * n.y, z: d.z - k * n.z };
}

/** Angle of incidence (degrees) between the incoming ray and the surface normal. */
export function incidenceAngle(d: V3, n: V3): number {
  const c = Math.abs(dot(norm(d), norm(n)));
  return (Math.acos(Math.min(1, c)) * 180) / Math.PI;
}

/** Snell refraction. eta = n1/n2. Returns null on total internal reflection. */
export function refract(d: V3, n: V3, eta: number): V3 | null {
  let nn = n;
  let cosi = -dot(d, n);
  if (cosi < 0) { nn = scale(n, -1); cosi = -cosi; }
  const k = 1 - eta * eta * (1 - cosi * cosi);
  if (k < 0) return null;
  return norm(add(scale(d, eta), scale(nn, eta * cosi - Math.sqrt(k))));
}

/** Schlick approximation of Fresnel reflectance; r0 = ((n1-n2)/(n1+n2))^2 (water ~0.02, glass ~0.04). */
export function fresnelSchlick(cosTheta: number, r0: number): number {
  const c = Math.min(1, Math.max(0, cosTheta));
  return r0 + (1 - r0) * Math.pow(1 - c, 5);
}

/** The mirror normal that sends light arriving along `incoming` toward `toTarget` (both unit). Normal bisects -incoming and toTarget. */
export function mirrorNormalFor(incoming: V3, toTarget: V3): V3 {
  return norm(sub(toTarget, incoming));
}

/**
 * Size of the reflected light patch. A flat mirror of width w makes a patch that grows with distance
 * because the sun is not a point: its angular diameter is ~0.53 degrees.
 * The patch is stretched by 1/cos(theta) where theta is the angle between beam and receiving surface normal.
 */
export const SUN_ANGULAR_DIAMETER = 0.0093; // radians
export function patchSize(mirrorWidth: number, distance: number, cosOnReceiver: number, extraSpread = 0): { w: number; h: number } {
  const base = mirrorWidth + distance * (SUN_ANGULAR_DIAMETER + extraSpread);
  return { w: base, h: base / Math.max(0.12, Math.abs(cosOnReceiver)) };
}
