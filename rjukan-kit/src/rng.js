// Seeded randomness, so a day can be replayed exactly (mulberry32).
export function makeRng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const seedFor = (day, salt = '') => { let h = 2166136261 ^ day; for (const c of String(salt)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
