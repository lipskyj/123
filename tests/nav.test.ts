import { describe, it, expect } from 'vitest';
import { NavGrid } from '../src/npc/nav';
import { NPCS, type Facts, type Mem } from '../src/npc/data';

// a 40x40 m map with a wall across the middle that has one gap at x in [30, 34]
const wall = (x: number, z: number) => z > 18 && z < 22 && !(x > 30 && x < 34);
const grid = () => new NavGrid({ x0: 0, x1: 40, z0: 0, z1: 40, cell: 1 }, wall);

describe('navigation grid', () => {
  it('finds a path through the only gap', () => {
    const p = grid().findPath(5, 5, 5, 35)!;
    expect(p).not.toBeNull();
    expect(p[0]).toEqual([5, 5]);
    expect(p[p.length - 1]).toEqual([5, 35]);
    // some waypoint passes the gap
    expect(p.some(([x, z]) => x > 29 && x < 35 && z > 15 && z < 25)).toBe(true);
  });

  it('every segment of the path stays in free cells', () => {
    const g = grid();
    const p = g.findPath(2, 2, 38, 38)!;
    for (let i = 0; i < p.length - 1; i++) expect(g.lineFree(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1])).toBe(true);
  });

  it('straight line when nothing is in the way', () => {
    const p = grid().findPath(2, 2, 38, 10)!;
    expect(p.length).toBe(2);
  });

  it('returns null when the target is sealed off', () => {
    const g = new NavGrid({ x0: 0, x1: 40, z0: 0, z1: 40, cell: 1 }, (x, z) => z > 18 && z < 22);
    expect(g.findPath(5, 5, 5, 35)).toBeNull();
  });

  it('snaps a blocked start to the nearest free cell', () => {
    const g = grid();
    const p = g.findPath(10, 20, 10, 5)!;
    expect(p).not.toBeNull();
    expect(g.freeAt(p[0][0], p[0][1])).toBe(true);
    expect(Math.hypot(p[0][0] - 10, p[0][1] - 20)).toBeLessThan(3);
  });
});

const base: Facts = {
  hour: 11, time: '11:00', sunUp: true, ledgeSunNow: true, ledgeSunStart: '10:50', ledgeSunEnd: '14:15', homeName: '',
  homeLitNow: false, homeWindowLitNow: false, homeLitEver: false, selfLitNow: false, litTargetsNow: 0, squareLitNow: false,
  relaysEver: 0, lastMirror: null, playerHolding: null, seen: null, hasGift: false,
};
const mem = (): Mem => ({ talked: 0, hint: 0, homeLitCount: 0, gifts: [], flags: {} });

describe('dialogue reflects real state', () => {
  const ole = NPCS.find((n) => n.id === 'ole')!;
  const gunnar = NPCS.find((n) => n.id === 'gunnar')!;
  const sigrid = NPCS.find((n) => n.id === 'sigrid')!;

  it('Ole only says his window glows when it does', () => {
    expect(ole.greet(base, mem())).not.toContain('זוהר');
    expect(ole.greet({ ...base, homeWindowLitNow: true }, mem())).toContain('זוהר');
  });

  it('nobody claims to have seen light that was not seen', () => {
    for (const n of NPCS) for (const t of n.topics.filter((t) => t.id === 'seen')) {
      expect(t.say(base, mem())).not.toMatch(/ראיתי אור על/);
      expect(t.say({ ...base, seen: { label: 'החנות', time: '11:20' } }, mem())).toContain('11:20');
    }
  });

  it('Gunnar quotes the measured angle and his topic is hidden without a mirror', () => {
    const t = gunnar.topics.find((x) => x.id === 'measure')!;
    expect(t.when!(base, mem())).toBe(false);
    expect(t.say({ ...base, lastMirror: { incidence: 37.4, reflection: 37.4 } }, mem())).toContain('37°');
  });

  it("Sigrid's last hint uses the computed ledge sun window", () => {
    expect(sigrid.hints[2]({ ...base, ledgeSunStart: '10:45', ledgeSunEnd: '14:10' }, mem())).toContain('10:45');
  });

  it('every NPC schedule covers the whole day without gaps', () => {
    for (const n of NPCS) {
      const s = n.schedule;
      expect(s[0].from).toBe(0);
      expect(s[s.length - 1].to).toBe(24);
      for (let i = 1; i < s.length; i++) expect(s[i].from).toBeCloseTo(s[i - 1].to);
    }
  });
});
