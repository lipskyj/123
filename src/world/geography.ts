// The fixed geography of the Rjukan valley (scaled down ~1:8 horizontally, ~1:7 vertically).
// x = east, z = south, y = up. The valley runs east-west; the high SOUTH ridge blocks the
// low winter sun from the valley floor, while the upper NORTH slope (the "sun ledge") faces
// the sun and stays lit around midday. These numbers were chosen so that the real December
// sun (max ~7 deg elevation) reaches the ledge but never the town floor.
import { Noise2D } from '../core/rng';

export const GEO = {
  ledge: { x: 20, z: -182, h: 58 },
  /** the wooden platform sits right at the shelf's southern edge, overlooking the town */
  deck: { x: 20, z: -167 },
  southCrest: { z: 160, h: 80 },
  riverZ: (x: number) => 33 + 5 * Math.sin(x / 70),
  path: [
    [36, -58], [86, -88], [26, -112], [84, -138], [46, -160], [26, -176],
  ] as [number, number][],
  square: { x0: -20, x1: 20, z0: -30, z1: -2 },
};

const smooth = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const soft = (t: number) => { t = Math.min(1, Math.max(0, t)); return 0.45 * t + 0.55 * smooth(t); };
export const smoothstep = (a: number, b: number, x: number) => smooth((x - a) / (b - a));

/** Distance from point to polyline + interpolated parameter. */
function distToPath(x: number, z: number, pts: [number, number][]) {
  let best = 1e9, bestSeg = 0, bestT = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const px = ax + dx * t, pz = az + dz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < best) { best = d; bestSeg = i; bestT = t; }
  }
  return { d: best, seg: bestSeg, t: bestT };
}

export class Geography {
  private n: Noise2D;
  private n2: Noise2D;
  private pathHeights: number[];
  constructor(seed: string, private detailAmp = 1) {
    this.n = new Noise2D(seed + ':terrain');
    this.n2 = new Noise2D(seed + ':terrain2');
    this.pathHeights = GEO.path.map(([x, z]) => this.macro(x, z));
    // path end sits on the ledge
    this.pathHeights[this.pathHeights.length - 1] = GEO.ledge.h;
  }

  /** Large-scale, fixed valley shape (seed only nudges ridge crest by a few metres). */
  macro(x: number, z: number): number {
    let h = -0.012 * x; // valley floor slopes gently east
    // North slope up to the sun ledge (~58m) then to the northern crest.
    const ns = -z;
    h += 58 * soft((ns - 62) / 112);
    h += 75 * soft((ns - 205) / 110);
    // South slope: steep rise to the crest that shades the town.
    const crest = GEO.southCrest.h + 6 * this.n2.noise(x / 110, 3.3);
    h += crest * soft((z - 72) / 88);
    h -= 12 * smoothstep(200, 290, z);
    // valley ends rise (east and west) to enclose the playable area
    h += 55 * smoothstep(250, 320, Math.abs(x));
    return h;
  }

  height(x: number, z: number): number {
    let h = this.macro(x, z);
    const ns = -z;
    const onSlope = Math.max(smoothstep(60, 110, ns), smoothstep(74, 120, z), smoothstep(240, 300, Math.abs(x)));
    const townCore = (1 - smoothstep(190, 230, Math.abs(x))) * (1 - smoothstep(60, 80, ns)) * (1 - smoothstep(70, 85, z));
    // keep the slope between the sun ledge and the town smooth so a line of sight exists
    const corridor = (1 - smoothstep(55, 85, Math.abs(x - 20))) * smoothstep(-172, -160, z) * (1 - smoothstep(-70, -55, z));
    const amp = this.detailAmp * (0.35 + 5.5 * onSlope) * (1 - 0.85 * townCore) * (1 - 0.85 * corridor);
    h += amp * this.n.fbm(x / 55, z / 55, 4);
    // the ledge shelf is smoothed so mirrors stand level-ish
    const ld = Math.hypot((x - GEO.ledge.x) / 70, (z - GEO.ledge.z) / 18);
    h = h + (GEO.ledge.h + 0.6 * this.n.noise(x / 9, z / 9) - h) * (1 - smoothstep(0.7, 1.15, ld));
    // frozen river channel
    const rz = GEO.riverZ(x);
    const rd = Math.abs(z - rz);
    h -= 1.9 * (1 - smoothstep(4, 8.5, rd)) * (1 - smoothstep(230, 260, Math.abs(x)));
    // switchback footpath up to the ledge
    const p = distToPath(x, z, GEO.path);
    if (p.d < 7) {
      const ph = this.pathHeights[p.seg] + (this.pathHeights[p.seg + 1] - this.pathHeights[p.seg]) * p.t;
      h = h + (ph - h) * (1 - smoothstep(2.4, 6.5, p.d));
    }
    return h;
  }

  /** Is this point on the footpath? (for rendering a trodden track) */
  pathDistance(x: number, z: number): number { return distToPath(x, z, GEO.path).d; }
}
