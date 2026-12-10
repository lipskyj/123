// Seeded resource distribution. Spots are thematic and fixed; what lies where is procedural.
import { Rng } from '../core/rng';
import type { WorldConfig } from '../config/world';
import type { EntityManager } from '../entities/entities';
import type { World } from './world';
import { GEO } from './geography';

interface Spot { area: string; x: number; z: number; yaw: number; pool: string[] }

export function itemSpots(): Spot[] {
  const L = GEO.ledge;
  return [
    // Gunnar's workshop yard
    { area: 'workshop', x: 66, z: -17.5, yaw: 0, pool: ['mirrorStand', 'woodFrame'] },
    { area: 'workshop', x: 70, z: -17, yaw: 0.3, pool: ['hinge', 'lens', 'rope'] },
    { area: 'workshop', x: 74.5, z: -17.4, yaw: 0, pool: ['lantern', 'hinge'] },
    { area: 'workshop', x: 78.5, z: -17.6, yaw: -0.4, pool: ['crate', 'mirrorStand'] },
    { area: 'workshop', x: 62, z: -16.5, yaw: 0.2, pool: ['bigMirror', 'metalSheet'] },
    // Ole's shop front
    { area: 'shop', x: -24.5, z: -12.5, yaw: Math.PI / 2, pool: ['blackCloth', 'whiteCloth'] },
    { area: 'shop', x: -24.5, z: -20, yaw: Math.PI / 2, pool: ['handMirror', 'rope', 'whiteCloth'] },
    // café terrace
    { area: 'cafe', x: 13, z: -33.6, yaw: 0, pool: ['glassPane'] },
    { area: 'cafe', x: -1, z: -33.8, yaw: 0.2, pool: ['crate', 'handMirror'] },
    // power station scrap yard
    { area: 'power', x: -198, z: -52, yaw: 0.4, pool: ['metalSheet'] },
    { area: 'power', x: -202, z: -50, yaw: -0.3, pool: ['metalSheet', 'crate'] },
    { area: 'power', x: -206, z: -53, yaw: 0, pool: ['crate', 'rope'] },
    // church steps: crystal from the chandelier
    { area: 'church', x: -78, z: -12.5, yaw: 0, pool: ['prism'] },
    // Astrid's yard
    { area: 'astrid', x: 25, z: -12, yaw: -Math.PI / 2, pool: ['bigMirror'] },
    { area: 'astrid', x: 26, z: -25, yaw: -Math.PI / 2 + 0.4, pool: ['whiteScreen'] },
    // the sun ledge
    { area: 'ledge', x: GEO.deck.x - 6, z: GEO.deck.z + 2.0, yaw: Math.PI, pool: ['mirrorStand'] },
    { area: 'ledge', x: GEO.deck.x + 5, z: GEO.deck.z + 2.0, yaw: Math.PI, pool: ['mirrorStand', 'woodFrame'] },
    { area: 'ledge', x: -10, z: L.z - 3, yaw: 0, pool: ['crate'] },
    { area: 'ledge', x: -17, z: L.z - 2, yaw: 0.6, pool: ['bigMirror', 'metalSheet'] },
    // school yard
    { area: 'school', x: 112, z: -50.5, yaw: 0, pool: ['bigMirror', 'handMirror', 'whiteScreen'] },
    // frozen river banks: ice blocks
    { area: 'river', x: 14, z: GEO.riverZ(14) - 5.5, yaw: 0.2, pool: ['iceBlock'] },
    { area: 'river', x: -60, z: GEO.riverZ(-60) - 5.5, yaw: 1.1, pool: ['iceBlock'] },
    { area: 'river', x: 40, z: GEO.riverZ(40) + 5.5, yaw: 0.5, pool: ['iceBlock'] },
    // a few loose houses' yards (seed decides which hold something)
    { area: 'yard', x: -60, z: -12.5, yaw: 0, pool: ['crate', 'handMirror', 'metalSheet', 'whiteCloth'] },
    { area: 'yard', x: 50, z: 2.6, yaw: Math.PI, pool: ['crate', 'bigMirror', 'rope'] },
    { area: 'yard', x: -110, z: -40, yaw: 0, pool: ['crate', 'glassPane', 'mirrorStand'] },
    { area: 'yard', x: 140, z: -12.5, yaw: 0, pool: ['crate', 'metalSheet', 'hinge'] },
  ];
}

export function spawnItems(cfg: WorldConfig, world: World, em: EntityManager) {
  const r = new Rng(cfg.seed).fork('items');
  const spots = itemSpots();
  const placed: { def: string; area: string }[] = [];
  const put = (def: string, s: Spot) => {
    const y = world.phys.groundAt(s.x, s.z, world.heightAt(s.x, s.z) + 2);
    em.spawn(def, s.x, y, s.z, s.yaw + (cfg.items.randomizeSpawns ? r.range(-0.3, 0.3) : 0), undefined, s.area);
    placed.push({ def, area: s.area });
  };
  const insideBuilding = (x: number, z: number) => world.phys.near(x, z, 1).some((c) => c.kind === 'box' && c.owner && world.buildings.has(c.owner) && world.phys.contains2D(c, x, z, 0.6));
  for (const s of spots) {
    if (s.area === 'yard' && cfg.items.randomizeSpawns && !r.chance(0.6)) continue;
    if (insideBuilding(s.x, s.z)) continue;
    const def = cfg.items.randomizeSpawns ? r.pick(s.pool) : s.pool[0];
    put(def, s);
  }
  // Guarantees so any world supports inventions: >= 3 big mirrors, >= 3 stands/frames, a lens and a prism.
  const count = (d: string[]) => placed.filter((p) => d.includes(p.def)).length;
  const extras = spots.filter((s) => s.area === 'workshop' || (s.area === 'yard' && !insideBuilding(s.x, s.z)));
  const extrasOk = (s: Spot) => !insideBuilding(s.x, s.z);
  void extrasOk;
  let k = 0;
  const need = 3 + cfg.items.extraMirrors;
  while (count(['bigMirror']) < need && k < 20) { const s = extras[k++ % extras.length]; put('bigMirror', { ...s, x: s.x + 1.6 + k * 0.3, z: s.z + 0.8 }); }
  k = 0;
  while (count(['mirrorStand', 'woodFrame']) < 3 && k < 20) { const s = extras[k++ % extras.length]; put('mirrorStand', { ...s, x: s.x - 1.5 - k * 0.3, z: s.z + 0.6 }); }
  if (!count(['lens'])) put('lens', spots[1]);
  if (!count(['hinge'])) put('hinge', { ...spots[2], x: spots[2].x + 1 });
  if (!count(['metalSheet'])) put('metalSheet', spots[9]);
  if (!count(['handMirror'])) put('handMirror', spots[6]);
  if (!count(['blackCloth'])) put('blackCloth', { ...spots[5], z: spots[5].z + 1.5 });
  if (!count(['whiteCloth'])) put('whiteCloth', { ...spots[5], z: spots[5].z - 1.5 });
  return placed;
}
