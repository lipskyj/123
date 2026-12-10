// Optical behaviour of every material in the world. The light simulation only knows these
// numbers — it has no idea which surfaces are "puzzle targets".
export interface OpticalMaterial {
  he: string;
  specular: number; // fraction mirrored (law of reflection)
  spread: number; // extra beam divergence (radians) for imperfect reflectors
  diffuse: number; // fraction scattered (makes a visible bright patch)
  absorb: number; // fraction turned into heat
  transmit: number; // fraction passing through
  fresnelR0?: number; // if set, specular/transmit become angle dependent (glass, water, ice)
  lens?: { focal: number }; // converging lens
  prism?: boolean; // disperses white light into a spectrum
  oneSided?: boolean; // only the front face (+z of the optic mesh) reflects
}

export const OPTICS: Record<string, OpticalMaterial> = {
  mirror: { he: 'מראה', specular: 0.9, spread: 0, diffuse: 0.03, absorb: 0.07, transmit: 0, oneSided: true },
  mirrorBack: { he: 'גב של מראה (עץ)', specular: 0, spread: 0, diffuse: 0.35, absorb: 0.65, transmit: 0 },
  metal: { he: 'פח מתכת', specular: 0.6, spread: 0.035, diffuse: 0.15, absorb: 0.25, transmit: 0 },
  polishedMetal: { he: 'מתכת מלוטשת', specular: 0.75, spread: 0.012, diffuse: 0.1, absorb: 0.15, transmit: 0 },
  brass: { he: 'פליז', specular: 0.45, spread: 0.05, diffuse: 0.25, absorb: 0.3, transmit: 0 },
  glass: { he: 'זכוכית', specular: 0, spread: 0, diffuse: 0.01, absorb: 0.05, transmit: 0.9, fresnelR0: 0.04 },
  windowGlass: { he: 'חלון', specular: 0, spread: 0, diffuse: 0.05, absorb: 0.1, transmit: 0.85, fresnelR0: 0.04 },
  water: { he: 'מים', specular: 0, spread: 0.01, diffuse: 0.05, absorb: 0.4, transmit: 0.55, fresnelR0: 0.02 },
  ice: { he: 'קרח', specular: 0, spread: 0.02, diffuse: 0.25, absorb: 0.1, transmit: 0.6, fresnelR0: 0.018 },
  lens: { he: 'עדשה', specular: 0, spread: 0, diffuse: 0.01, absorb: 0.04, transmit: 0.92, lens: { focal: 0.6 } },
  prism: { he: 'מנסרה', specular: 0, spread: 0, diffuse: 0.02, absorb: 0.06, transmit: 0.9, prism: true },
  snow: { he: 'שלג', specular: 0, spread: 0, diffuse: 0.85, absorb: 0.15, transmit: 0 },
  snowPacked: { he: 'שלג דחוס', specular: 0, spread: 0, diffuse: 0.7, absorb: 0.3, transmit: 0 },
  terrain: { he: 'שלג', specular: 0, spread: 0, diffuse: 0.85, absorb: 0.15, transmit: 0 }, // resolved per-hit (snow/rock/ice)
  rock: { he: 'סלע', specular: 0, spread: 0, diffuse: 0.3, absorb: 0.7, transmit: 0 },
  stone: { he: 'אבן', specular: 0, spread: 0, diffuse: 0.35, absorb: 0.65, transmit: 0 },
  wood: { he: 'עץ', specular: 0, spread: 0, diffuse: 0.3, absorb: 0.7, transmit: 0 },
  paintedWood: { he: 'עץ צבוע', specular: 0, spread: 0, diffuse: 0.45, absorb: 0.55, transmit: 0 },
  whiteCloth: { he: 'בד לבן', specular: 0, spread: 0, diffuse: 0.8, absorb: 0.2, transmit: 0 },
  blackCloth: { he: 'בד שחור', specular: 0, spread: 0, diffuse: 0.04, absorb: 0.96, transmit: 0 },
  cloth: { he: 'בד', specular: 0, spread: 0, diffuse: 0.4, absorb: 0.6, transmit: 0 },
  foliage: { he: 'עלווה', specular: 0, spread: 0, diffuse: 0.25, absorb: 0.75, transmit: 0 },
  skin: { he: 'אדם', specular: 0, spread: 0, diffuse: 0.4, absorb: 0.6, transmit: 0 },
};

/** Angle-dependent split for dielectrics (glass, water, ice) using Schlick's Fresnel approximation. */
export function resolveFractions(m: OpticalMaterial, cosI: number): { spec: number; trans: number; diff: number; abs: number } {
  if (m.fresnelR0 === undefined) return { spec: m.specular, trans: m.transmit, diff: m.diffuse, abs: m.absorb };
  const c = Math.min(1, Math.max(0, cosI));
  const F = m.fresnelR0 + (1 - m.fresnelR0) * Math.pow(1 - c, 5);
  const rest = 1 - F;
  return { spec: F, trans: m.transmit * rest, diff: m.diffuse * rest, abs: Math.max(0, rest - m.transmit * rest - m.diffuse * rest) };
}
