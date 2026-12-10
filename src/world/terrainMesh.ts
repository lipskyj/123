import * as THREE from 'three';
import { Geography, smoothstep } from './geography';
import { Noise2D } from '../core/rng';
import { Textures } from '../engine/textures';
import type { WorldConfig } from '../config/world';

export interface TerrainData {
  mesh: THREE.Mesh;
  heights: Float32Array;
  nx: number; nz: number; cell: number; x0: number; z0: number;
  heightAt(x: number, z: number): number;
  normalAt(x: number, z: number): THREE.Vector3;
}

export function buildTerrain(cfg: WorldConfig, geo: Geography): TerrainData {
  const { width, depth, cell } = cfg.terrain;
  const nx = Math.round(width / cell) + 1, nz = Math.round(depth / cell) + 1;
  const x0 = -width / 2, z0 = -depth / 2 - 40; // shifted so the northern crest is included
  const heights = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) heights[j * nx + i] = geo.height(x0 + i * cell, z0 + j * cell);

  const geom = new THREE.BufferGeometry();
  const pos = new Float32Array(nx * nz * 3);
  const uv = new Float32Array(nx * nz * 2);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i;
    pos[k * 3] = x0 + i * cell; pos[k * 3 + 1] = heights[k]; pos[k * 3 + 2] = z0 + j * cell;
    uv[k * 2] = (x0 + i * cell) / 9; uv[k * 2 + 1] = (z0 + j * cell) / 9;
  }
  const idx = new Uint32Array((nx - 1) * (nz - 1) * 6);
  let p = 0;
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    idx[p++] = a; idx[p++] = c; idx[p++] = b; idx[p++] = b; idx[p++] = c; idx[p++] = d;
  }
  geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geom.setIndex(new THREE.BufferAttribute(idx, 1));
  geom.computeVertexNormals();

  // Vertex colour: snow everywhere it can stick, dark rock on steep faces, trodden track on the path, ice on the river.
  const nrm = geom.getAttribute('normal') as THREE.BufferAttribute;
  const col = new Float32Array(nx * nz * 3);
  const n = new Noise2D(cfg.seed + ':tint');
  const snow = new THREE.Color('#f4f7fb'), snowBlue = new THREE.Color('#dfe8f4'), rock = new THREE.Color('#5a5753'), rockDark = new THREE.Color('#3b3936');
  const track = new THREE.Color('#cfc8bd'), ice = new THREE.Color('#b9d3e6'), c = new THREE.Color();
  for (let k = 0; k < nx * nz; k++) {
    const x = pos[k * 3], z = pos[k * 3 + 2];
    const ny = nrm.getY(k);
    const v = n.fbm(x / 14, z / 14, 3);
    const rockiness = 1 - smoothstep(0.72, 0.84, ny + v * 0.08);
    c.copy(snow).lerp(snowBlue, 0.5 + 0.5 * n.noise(x / 40, z / 40));
    c.lerp(v > 0 ? rock : rockDark, rockiness * 0.92);
    const pd = geo.pathDistance(x, z);
    if (pd < 2.2) c.lerp(track, 0.55 * (1 - pd / 2.2));
    // streets inside town: lightly trodden
    if (Math.abs(z + 5) < 3.2 && Math.abs(x) < 210) c.lerp(track, 0.35);
    if (Math.abs(z + 48) < 2.6 && Math.abs(x) < 160) c.lerp(track, 0.28);
    const rd = Math.abs(z - (33 + 5 * Math.sin(x / 70)));
    if (rd < 5 && Math.abs(x) < 240) c.lerp(ice, 0.8 * (1 - smoothstep(3, 5, rd)));
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
  }
  geom.setAttribute('color', new THREE.BufferAttribute(col, 3));

  const snowN = Textures.snowNormal();
  snowN.repeat.set(1, 1);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0, normalMap: snowN, normalScale: new THREE.Vector2(0.55, 0.55) });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  mesh.name = 'terrain';

  const heightAt = (x: number, z: number) => {
    const fx = (x - x0) / cell, fz = (z - z0) / cell;
    const i = Math.max(0, Math.min(nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(nz - 2, Math.floor(fz)));
    const u = Math.min(1, Math.max(0, fx - i)), w = Math.min(1, Math.max(0, fz - j));
    const h00 = heights[j * nx + i], h10 = heights[j * nx + i + 1], h01 = heights[(j + 1) * nx + i], h11 = heights[(j + 1) * nx + i + 1];
    // match the triangle split used by the mesh (a,c,b / b,c,d)
    if (u + w <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * w;
    return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - w);
  };
  const normalAt = (x: number, z: number) => {
    const e = cell * 0.5;
    const hx = heightAt(x + e, z) - heightAt(x - e, z), hz = heightAt(x, z + e) - heightAt(x, z - e);
    return new THREE.Vector3(-hx, 2 * e, -hz).normalize();
  };
  return { mesh, heights, nx, nz, cell, x0, z0, heightAt, normalAt };
}

/** Distant, non-walkable mountains around the valley for depth. */
export function buildDistantMountains(seed: string): THREE.Mesh {
  const n = new Noise2D(seed + ':far');
  const seg = 220, rings = 16;
  const g = new THREE.BufferGeometry();
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let r = 0; r <= rings; r++) {
    const rad = 330 + r * 62;
    for (let s = 0; s <= seg; s++) {
      const a = (s / seg) * Math.PI * 2;
      const x = Math.cos(a) * rad * 1.05, z = Math.sin(a) * rad;
      const ridge = 1 - Math.abs(n.noise(x / 260, z / 260));
      const southBias = z > 0 ? 1.25 : 1; // the south (Gaustatoppen side) is higher
      const h = (40 + 210 * Math.sin((r / rings) * Math.PI) * (0.55 + 0.6 * ridge)) * southBias + 30 * n.fbm(x / 70, z / 70, 3) - (r === 0 ? 30 : 0);
      pos.push(x, h, z);
      const snowy = h > 120 ? 1 : 0.7;
      col.push(0.82 * snowy + 0.1, 0.86 * snowy + 0.08, 0.92 * snowy + 0.06);
    }
  }
  for (let r = 0; r < rings; r++) for (let s = 0; s < seg; s++) {
    const a = r * (seg + 1) + s, b = a + 1, c = a + seg + 1, d = c + 1;
    idx.push(a, b, c, b, d, c);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, normalMap: Textures.snowNormal(), normalScale: new THREE.Vector2(0.3, 0.3) }));
  m.receiveShadow = false;
  m.name = 'farMountains';
  return m;
}
