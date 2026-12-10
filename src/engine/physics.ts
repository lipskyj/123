// Lightweight kinematic collision world: heightfield ground + oriented boxes + vertical cylinders.
// Purpose-built for a character controller and object placement (no rigid-body dynamics needed).

export interface BoxCollider {
  kind: 'box';
  cx: number; cz: number; hx: number; hz: number; rot: number; // yaw (radians)
  y0: number; y1: number;
  owner?: string; walkableTop?: boolean;
}
export interface CylCollider { kind: 'cyl'; cx: number; cz: number; r: number; y0: number; y1: number; owner?: string; walkableTop?: boolean }
export type Collider = BoxCollider | CylCollider;

const CELL = 8;

export class PhysicsWorld {
  private grid = new Map<string, Set<Collider>>();
  private cellsOf = new Map<Collider, string[]>();
  constructor(public heightAt: (x: number, z: number) => number, public bounds = { x0: -300, x1: 300, z0: -330, z1: 240 }) {}

  private extent(c: Collider) {
    const r = c.kind === 'box' ? Math.hypot(c.hx, c.hz) : c.r;
    return { x0: c.cx - r, x1: c.cx + r, z0: c.cz - r, z1: c.cz + r };
  }
  add(c: Collider) {
    const e = this.extent(c), keys: string[] = [];
    for (let i = Math.floor(e.x0 / CELL); i <= Math.floor(e.x1 / CELL); i++)
      for (let j = Math.floor(e.z0 / CELL); j <= Math.floor(e.z1 / CELL); j++) {
        const k = i + ',' + j; keys.push(k);
        let s = this.grid.get(k); if (!s) this.grid.set(k, (s = new Set())); s.add(c);
      }
    this.cellsOf.set(c, keys);
    return c;
  }
  remove(c: Collider) {
    this.cellsOf.get(c)?.forEach((k) => this.grid.get(k)?.delete(c));
    this.cellsOf.delete(c);
  }
  update(c: Collider) { this.remove(c); this.add(c); }

  near(x: number, z: number, r: number): Collider[] {
    const out = new Set<Collider>();
    for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++)
      for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++)
        this.grid.get(i + ',' + j)?.forEach((c) => out.add(c));
    return [...out];
  }

  /** Local coordinates of point in box frame. */
  private toLocal(c: BoxCollider, x: number, z: number) {
    const dx = x - c.cx, dz = z - c.cz, cs = Math.cos(c.rot), sn = Math.sin(c.rot);
    return { lx: dx * cs - dz * sn, lz: dx * sn + dz * cs };
  }

  contains2D(c: Collider, x: number, z: number, pad = 0): boolean {
    if (c.kind === 'cyl') return Math.hypot(x - c.cx, z - c.cz) <= c.r + pad;
    const { lx, lz } = this.toLocal(c, x, z);
    return Math.abs(lx) <= c.hx + pad && Math.abs(lz) <= c.hz + pad;
  }

  /** Highest supporting surface under (x,z) that is not above `maxY` (feet + step height). */
  groundAt(x: number, z: number, maxY = Infinity, ignore?: Collider | null): number {
    let g = this.heightAt(x, z);
    for (const c of this.near(x, z, 1)) {
      if (c === ignore || !c.walkableTop) continue;
      if (c.y1 <= maxY && c.y1 > g && this.contains2D(c, x, z, 0.05)) g = c.y1;
    }
    return g;
  }

  /** Push a vertical cylinder (feet at y, height h) out of all colliders it overlaps. Returns corrected x,z. */
  resolve(x: number, z: number, y: number, radius: number, h: number, stepH = 0.45, ignoreOwner?: string): { x: number; z: number; hit: boolean } {
    let hit = false;
    for (let iter = 0; iter < 3; iter++) {
      let moved = false;
      for (const c of this.near(x, z, radius + 2)) {
        if (ignoreOwner && c.owner === ignoreOwner) continue;
        if (c.y1 <= y + stepH || c.y0 >= y + h) continue; // can step onto it, or passes over our head
        if (c.kind === 'cyl') {
          const dx = x - c.cx, dz = z - c.cz, d = Math.hypot(dx, dz), m = c.r + radius;
          if (d < m) {
            const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : 0;
            x = c.cx + nx * m; z = c.cz + nz * m; moved = hit = true;
          }
        } else {
          const { lx, lz } = this.toLocal(c, x, z);
          const ex = c.hx + radius, ez = c.hz + radius;
          if (Math.abs(lx) < ex && Math.abs(lz) < ez) {
            const px = ex - Math.abs(lx), pz = ez - Math.abs(lz);
            let nlx = lx, nlz = lz;
            if (px < pz) nlx = Math.sign(lx || 1) * ex; else nlz = Math.sign(lz || 1) * ez;
            const cs = Math.cos(c.rot), sn = Math.sin(c.rot);
            // inverse rotation back to world
            x = c.cx + nlx * cs + nlz * sn; z = c.cz - nlx * sn + nlz * cs; moved = hit = true;
          }
        }
      }
      if (!moved) break;
    }
    const b = this.bounds;
    x = Math.min(b.x1, Math.max(b.x0, x)); z = Math.min(b.z1, Math.max(b.z0, z));
    return { x, z, hit };
  }
}
