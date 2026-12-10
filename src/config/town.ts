// Fixed landmarks of Rjukan + seeded residential lots. Landmarks never move between seeds.
import { Rng } from '../core/rng';
import type { WorldConfig } from './world';

export type BuildingKind = 'house' | 'church' | 'cafe' | 'shop' | 'workshop' | 'power' | 'hut' | 'school';

export interface BuildingSpec {
  id: string;
  kind: BuildingKind;
  nameHe: string;
  sign?: string;
  x: number; z: number; rot: number; // rot: yaw; front door faces local +z
  w: number; d: number; floors: number;
  color: string;
  landmark: boolean;
}

const PAINT = ['#8e2f25', '#9b3a2a', '#c9a24a', '#e9e2cf', '#d8c48f', '#7d8f6a', '#b8c2c8', '#a65d3a', '#f0ead8'];

export const LANDMARKS: BuildingSpec[] = [
  { id: 'church', kind: 'church', nameHe: 'הכנסייה', x: -82, z: -30, rot: 0, w: 11, d: 22, floors: 2, color: '#efeae0', landmark: true },
  { id: 'cafe', kind: 'cafe', nameHe: 'בית הקפה של סיגריד', sign: 'KAFÉ', x: 6, z: -40, rot: 0, w: 13, d: 9, floors: 2, color: '#d9b65a', landmark: true },
  { id: 'shop', kind: 'shop', nameHe: 'החנות של אולה', sign: 'HANDEL', x: -31, z: -16, rot: Math.PI / 2, w: 12, d: 9, floors: 2, color: '#8e2f25', landmark: true },
  { id: 'astrid', kind: 'house', nameHe: 'הבית של סבתא אסטריד', x: 30, z: -18, rot: -Math.PI / 2, w: 8, d: 7, floors: 1, color: '#7d8f6a', landmark: true },
  { id: 'workshop', kind: 'workshop', nameHe: 'בית המלאכה של גונאר', sign: 'VERKSTED', x: 72, z: -24, rot: 0, w: 14, d: 10, floors: 1, color: '#9b3a2a', landmark: true },
  { id: 'karihome', kind: 'house', nameHe: 'הבית של קארי', x: -40, z: 13, rot: Math.PI, w: 9, d: 7, floors: 2, color: '#c9a24a', landmark: true },
  { id: 'school', kind: 'school', nameHe: 'בית הספר', sign: 'SKOLE', x: 118, z: -58, rot: 0, w: 18, d: 10, floors: 2, color: '#e9e2cf', landmark: true },
  { id: 'power', kind: 'power', nameHe: 'תחנת הכוח ההידרואלקטרית', sign: 'KRAFTSTASJON', x: -222, z: -64, rot: 0, w: 40, d: 16, floors: 3, color: '#8a7f72', landmark: true },
  { id: 'hut', kind: 'hut', nameHe: 'בקתת המדף', sign: 'SOLHYTTA', x: -14, z: -190, rot: 0, w: 6, d: 5, floors: 1, color: '#6d4a32', landmark: true },
];

export interface Street { x0: number; z0: number; x1: number; z1: number; lotSides: ('n' | 's' | 'e' | 'w')[] }
export const STREETS: Street[] = [
  { x0: -200, z0: -5, x1: 200, z1: -5, lotSides: ['n', 's'] }, // Sam Eydes gate
  { x0: -150, z0: -48, x1: 150, z1: -48, lotSides: ['n', 's'] },
  { x0: -150, z0: 56, x1: 130, z1: 56, lotSides: ['n', 's'] },
];

const EXCLUDE: [number, number, number, number][] = [
  [-24, 24, -34, 0], // square
  [-96, -66, -48, -12], // church
  [-6, 20, -52, -32], // cafe
  [-40, -22, -26, -6], // shop
  [22, 40, -26, -10], // astrid
  [60, 86, -34, -14], // workshop
  [-50, -30, 6, 22], // kari
  [104, 132, -70, -46], // school
  [30, 100, -200, -52], // footpath up the slope
  [-6, 6, 10, 60], [-128, -112, 10, 60], // bridge approaches
];

export function generateLots(cfg: WorldConfig): BuildingSpec[] {
  const r = new Rng(cfg.seed).fork('lots');
  const out: BuildingSpec[] = [];
  let n = 0;
  for (const s of STREETS) {
    for (const side of s.lotSides) {
      const off = side === 'n' ? -12 : 11;
      for (let x = s.x0 + 8; x <= s.x1 - 6; ) {
        const w = cfg.town.houseVariation ? r.int(7, 11) : 9;
        const d = cfg.town.houseVariation ? r.int(6, 9) : 7;
        const cx = x + w / 2 + (cfg.proceduralness > 0.5 ? r.range(-1, 1) : 0);
        const cz = s.z0 + off + (side === 'n' ? -d / 2 + 3 : d / 2 - 3);
        x += w + r.int(4, 9);
        const blocked = EXCLUDE.some(([a, b, c, dd]) => cx + w / 2 > a && cx - w / 2 < b && cz + d / 2 > c && cz - d / 2 < dd);
        // keep clear of the river
        const rz = 33 + 5 * Math.sin(cx / 70);
        if (blocked || Math.abs(cz - rz) < d / 2 + 6) continue;
        if (!r.chance(cfg.town.optionalLotChance)) continue;
        out.push({
          id: 'house' + n++, kind: 'house', nameHe: 'בית מגורים',
          x: cx, z: cz, rot: side === 'n' ? 0 : Math.PI,
          w, d, floors: r.chance(0.45) ? 2 : 1,
          color: cfg.town.houseVariation ? r.pick(PAINT) : PAINT[n % PAINT.length], landmark: false,
        });
      }
    }
  }
  return out;
}
