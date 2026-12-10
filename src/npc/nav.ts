// Grid navigation for townsfolk. The grid is derived from the real world (colliders, terrain
// slope, the frozen river and its bridges), so procedural lots and objects the player places are
// respected without hand-made waypoints. Pure logic: tested headlessly with a synthetic map.

export interface NavBounds { x0: number; x1: number; z0: number; z1: number; cell: number }

export class NavGrid {
  readonly nx: number;
  readonly nz: number;
  readonly blocked: Uint8Array;
  private sg: Float32Array | null = null;
  private scame: Int32Array | null = null;
  private sclosed: Uint8Array | null = null;
  constructor(readonly b: NavBounds, isBlocked: (x: number, z: number) => boolean) {
    this.nx = Math.ceil((b.x1 - b.x0) / b.cell);
    this.nz = Math.ceil((b.z1 - b.z0) / b.cell);
    this.blocked = new Uint8Array(this.nx * this.nz);
    for (let j = 0; j < this.nz; j++)
      for (let i = 0; i < this.nx; i++) this.blocked[j * this.nx + i] = isBlocked(...this.center(i, j)) ? 1 : 0;
  }

  center(i: number, j: number): [number, number] { return [this.b.x0 + (i + 0.5) * this.b.cell, this.b.z0 + (j + 0.5) * this.b.cell]; }
  cellOf(x: number, z: number): [number, number] {
    return [Math.floor((x - this.b.x0) / this.b.cell), Math.floor((z - this.b.z0) / this.b.cell)];
  }
  inside(i: number, j: number) { return i >= 0 && j >= 0 && i < this.nx && j < this.nz; }
  free(i: number, j: number) { return this.inside(i, j) && !this.blocked[j * this.nx + i]; }
  freeAt(x: number, z: number) { const [i, j] = this.cellOf(x, z); return this.free(i, j); }

  /** Nearest free cell to (x,z), searching outward in rings. */
  nearestFree(x: number, z: number, maxR = 12): [number, number] | null {
    const [ci, cj] = this.cellOf(x, z);
    if (this.free(ci, cj)) return [ci, cj];
    for (let r = 1; r <= maxR; r++) {
      let best: [number, number] | null = null; let bd = Infinity;
      for (let dj = -r; dj <= r; dj++)
        for (let di = -r; di <= r; di++) {
          if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
          const i = ci + di, j = cj + dj;
          if (!this.free(i, j)) continue;
          const [px, pz] = this.center(i, j);
          const d = (px - x) ** 2 + (pz - z) ** 2;
          if (d < bd) { bd = d; best = [i, j]; }
        }
      if (best) return best;
    }
    return null;
  }

  /** Straight walk between two points crosses only free cells. */
  lineFree(ax: number, az: number, bx: number, bz: number): boolean {
    const d = Math.hypot(bx - ax, bz - az);
    const n = Math.max(1, Math.ceil(d / (this.b.cell * 0.4)));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      if (!this.freeAt(ax + (bx - ax) * t, az + (bz - az) * t)) return false;
    }
    return true;
  }

  /** A* (8-connected, no corner cutting) then string-pulled. Returns world waypoints or null. */
  findPath(sx: number, sz: number, tx: number, tz: number, maxExpand = 60000): [number, number][] | null {
    const s = this.nearestFree(sx, sz), t = this.nearestFree(tx, tz);
    if (!s || !t) return null;
    const N = this.nx * this.nz;
    const start = s[1] * this.nx + s[0], goal = t[1] * this.nx + t[0];
    // scratch buffers are reused between searches (no per-path allocation)
    if (!this.sg || this.sg.length !== N) { this.sg = new Float32Array(N); this.scame = new Int32Array(N); this.sclosed = new Uint8Array(N); }
    const g = this.sg.fill(Infinity), came = this.scame!.fill(-1), closed = this.sclosed!.fill(0);
    const heap = new MinHeap();
    const h = (k: number) => {
      const dx = Math.abs((k % this.nx) - t[0]), dz = Math.abs(Math.floor(k / this.nx) - t[1]);
      return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz);
    };
    g[start] = 0; heap.push(start, h(start));
    let expanded = 0;
    while (heap.size) {
      const k = heap.pop();
      if (k === goal) break;
      if (closed[k]) continue;
      closed[k] = 1;
      if (++expanded > maxExpand) return null;
      const i = k % this.nx, j = Math.floor(k / this.nx);
      for (let dj = -1; dj <= 1; dj++)
        for (let di = -1; di <= 1; di++) {
          if (!di && !dj) continue;
          const ni = i + di, nj = j + dj;
          if (!this.free(ni, nj)) continue;
          if (di && dj && (!this.free(i + di, j) || !this.free(i, j + dj))) continue;
          const nk = nj * this.nx + ni;
          const ng = g[k] + (di && dj ? 1.4142 : 1);
          if (ng < g[nk]) { g[nk] = ng; came[nk] = k; heap.push(nk, ng + h(nk)); }
        }
    }
    if (start !== goal && came[goal] < 0) return null;
    const cells: number[] = [];
    for (let k = goal; k !== -1; k = k === start ? -1 : came[k]) cells.push(k);
    cells.reverse();
    const pts: [number, number][] = cells.map((k) => this.center(k % this.nx, Math.floor(k / this.nx)));
    pts[0] = this.freeAt(sx, sz) ? [sx, sz] : pts[0];
    if (this.freeAt(tx, tz)) pts.push([tx, tz]);
    // string pulling
    const out: [number, number][] = [pts[0]];
    let a = 0;
    while (a < pts.length - 1) {
      let b = pts.length - 1;
      while (b > a + 1 && !this.lineFree(pts[a][0], pts[a][1], pts[b][0], pts[b][1])) b--;
      out.push(pts[b]); a = b;
    }
    return out;
  }
}

class MinHeap {
  private k: number[] = []; private p: number[] = [];
  get size() { return this.k.length; }
  push(key: number, pri: number) {
    this.k.push(key); this.p.push(pri);
    let i = this.k.length - 1;
    while (i > 0) {
      const u = (i - 1) >> 1;
      if (this.p[u] <= this.p[i]) break;
      [this.k[u], this.k[i]] = [this.k[i], this.k[u]]; [this.p[u], this.p[i]] = [this.p[i], this.p[u]]; i = u;
    }
  }
  pop(): number {
    const top = this.k[0];
    const lk = this.k.pop()!, lp = this.p.pop()!;
    if (this.k.length) {
      this.k[0] = lk; this.p[0] = lp;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < this.k.length && this.p[l] < this.p[m]) m = l;
        if (r < this.k.length && this.p[r] < this.p[m]) m = r;
        if (m === i) break;
        [this.k[m], this.k[i]] = [this.k[i], this.k[m]]; [this.p[m], this.p[i]] = [this.p[i], this.p[m]]; i = m;
      }
    }
    return top;
  }
}
