// World configuration. Landmarks and geography are FIXED; this file controls how much
// of everything else is procedural. Change `seed` to get a different (reproducible) world.

export interface WorldConfig {
  seed: string;
  /** 0 = almost everything fixed, 1 = maximum procedural variation of non-landmark content. */
  proceduralness: number;
  terrain: { width: number; depth: number; cell: number; detailAmplitude: number };
  vegetation: { treeDensity: number; rockDensity: number };
  town: { houseVariation: boolean; optionalLotChance: number };
  items: { randomizeSpawns: boolean; extraMirrors: number };
  npcs: { extraTownsfolk: number };
  opportunities: { count: number };
  time: { month: number; day: number; startHour: number; gameSecondsPerRealSecond: number };
}

export const DEFAULT_WORLD: WorldConfig = {
  seed: 'rjukan-1913',
  proceduralness: 0.7,
  terrain: { width: 640, depth: 600, cell: 2, detailAmplitude: 1 },
  vegetation: { treeDensity: 1, rockDensity: 1 },
  town: { houseVariation: true, optionalLotChance: 0.85 },
  items: { randomizeSpawns: true, extraMirrors: 1 },
  npcs: { extraTownsfolk: 3 },
  opportunities: { count: 3 },
  time: { month: 12, day: 10, startHour: 10.6, gameSecondsPerRealSecond: 10 },
};

export function withSeed(seed: string, base: WorldConfig = DEFAULT_WORLD): WorldConfig {
  return { ...base, seed };
}
