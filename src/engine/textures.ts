// Procedural canvas textures (no external image files needed).
import * as THREE from 'three';
import { Noise2D, Rng } from '../core/rng';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return { c, g: c.getContext('2d')! };
}

function toTex(c: HTMLCanvasElement, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Height-noise -> tangent-space normal map. */
function normalFromHeight(hf: (x: number, y: number) => number, size: number, strength: number) {
  const { c, g } = canvas(size, size);
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const hx = hf((x + 1) % size, y) - hf((x - 1 + size) % size, y);
    const hy = hf(x, (y + 1) % size) - hf(x, (y - 1 + size) % size);
    let nx = -hx * strength, ny = -hy * strength, nz = 1;
    const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const i = (y * size + x) * 4;
    img.data[i] = (nx * 0.5 + 0.5) * 255; img.data[i + 1] = (ny * 0.5 + 0.5) * 255; img.data[i + 2] = nz * 255; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTex(c, 1, false);
}

const cache = new Map<string, THREE.Texture>();
const headless = typeof document === 'undefined';
function cached<T extends THREE.Texture>(k: string, f: () => T): T {
  if (headless) return new THREE.Texture() as T; // unit tests run in Node without a canvas
  if (!cache.has(k)) cache.set(k, f());
  return cache.get(k) as T;
}

export const Textures = {
  snowNormal: () => cached('snowN', () => {
    const size = 256;
    // Tileable multi-octave lattice noise (periodic grid), wind-sculpted: stretched along one axis.
    const octs = [8, 16, 32, 64, 128].map((P, k) => {
      const r = new Rng('snow' + k); const g = new Float32Array(P * P).map(() => r.next());
      return { P, g, a: 1 / Math.pow(1.7, k) };
    });
    const lat = (o: { P: number; g: Float32Array }, x: number, y: number) => {
      const fx = (x / size) * o.P, fy = (y / size) * o.P;
      const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j;
      const P = o.P, G = (a: number, b: number) => o.g[((b % P + P) % P) * P + ((a % P + P) % P)];
      const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
      return (G(i, j) * (1 - su) + G(i + 1, j) * su) * (1 - sv) + (G(i, j + 1) * (1 - su) + G(i + 1, j + 1) * su) * sv;
    };
    const hf = (x: number, y: number) => octs.reduce((s, o) => s + o.a * lat(o, x, y), 0);
    const t = normalFromHeight(hf, size, 1.6);
    return t;
  }),

  planks: (base: string, plankW = 32, vertical = true) => cached('planks' + base + plankW + vertical, () => {
    const { c, g } = canvas(256, 256);
    g.fillStyle = base; g.fillRect(0, 0, 256, 256);
    const n = new Noise2D('planks' + base);
    for (let i = 0; i < 256; i += plankW) {
      const shade = n.noise(i * 0.3, 1.7) * 18;
      g.fillStyle = `rgba(${shade > 0 ? 255 : 0},${shade > 0 ? 255 : 0},${shade > 0 ? 255 : 0},${Math.abs(shade) / 255})`;
      if (vertical) g.fillRect(i, 0, plankW, 256); else g.fillRect(0, i, 256, plankW);
      g.fillStyle = 'rgba(0,0,0,0.38)';
      if (vertical) g.fillRect(i, 0, 2, 256); else g.fillRect(0, i, 256, 2);
      g.fillStyle = 'rgba(255,255,255,0.08)';
      if (vertical) g.fillRect(i + 2, 0, 1, 256); else g.fillRect(0, i + 2, 256, 1);
    }
    // grain
    for (let k = 0; k < 900; k++) {
      const x = Math.random() * 256, y = Math.random() * 256;
      g.fillStyle = `rgba(0,0,0,${0.03 + Math.random() * 0.05})`;
      if (vertical) g.fillRect(x, y, 1, 6 + Math.random() * 20); else g.fillRect(x, y, 6 + Math.random() * 20, 1);
    }
    return toTex(c);
  }),

  roofTiles: () => cached('roof', () => {
    const { c, g } = canvas(256, 256);
    g.fillStyle = '#3a3533'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 24) {
      const off = (y / 16) % 2 ? 12 : 0;
      g.fillStyle = `hsl(10,${8 + Math.random() * 8}%,${18 + Math.random() * 8}%)`;
      g.fillRect(x + off, y, 22, 14);
    }
    return toTex(c);
  }),

  stone: (tint = '#8d8a85') => cached('stone' + tint, () => {
    const { c, g } = canvas(256, 256);
    g.fillStyle = '#4b4845'; g.fillRect(0, 0, 256, 256);
    let y = 0;
    while (y < 256) {
      const h = 22 + Math.random() * 14; let x = -Math.random() * 30;
      while (x < 256) {
        const w = 30 + Math.random() * 40;
        g.fillStyle = tint; g.globalAlpha = 0.75 + Math.random() * 0.25;
        g.beginPath(); g.roundRect(x + 2, y + 2, w - 4, h - 4, 5); g.fill();
        x += w;
      }
      y += h;
    }
    g.globalAlpha = 1;
    return toTex(c);
  }),

  rock: () => cached('rock', () => {
    const { c, g } = canvas(256, 256);
    const n = new Noise2D('rock');
    const img = g.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const v = 0.5 + 0.5 * n.fbm(x / 40, y / 40, 5);
      const i = (y * 256 + x) * 4;
      img.data[i] = 70 + v * 70; img.data[i + 1] = 70 + v * 68; img.data[i + 2] = 72 + v * 66; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    return toTex(c);
  }),

  sign: (text: string, bg = '#2b3a4a', fg = '#f3e6c4') => cached('sign' + text + bg, () => {
    const { c, g } = canvas(512, 128);
    g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(8, 8, 496, 112);
    g.fillStyle = fg; g.font = 'bold 64px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 256, 68);
    const t = toTex(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  }),

  /** Soft radial glow sprite used for light patches and beams. */
  glow: () => cached('glow', () => {
    const { c, g } = canvas(128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.35, 'rgba(255,255,255,0.85)');
    gr.addColorStop(0.7, 'rgba(255,255,255,0.25)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const t = toTex(c, 1, true); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  }),

  /** Light-patch with a crisp-ish rectangular core (the image of a flat mirror) and soft penumbra. */
  patch: () => cached('patch', () => {
    const { c, g } = canvas(128, 128);
    const img = g.createImageData(128, 128);
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
      const u = Math.abs(x - 63.5) / 64, v = Math.abs(y - 63.5) / 64;
      const r = Math.pow(Math.pow(u, 4) + Math.pow(v, 4), 0.25); // superellipse (rounded rectangle)
      const a = Math.max(0, Math.min(1, (1 - r) / 0.28));
      const i = (y * 128 + x) * 4;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = a * a * (3 - 2 * a) * 255;
    }
    g.putImageData(img, 0, 0);
    const t = toTex(c, 1, true); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  }),

  spectrum: () => cached('spectrum', () => {
    const { c, g } = canvas(256, 64);
    const gr = g.createLinearGradient(0, 0, 256, 0);
    ['#ff2a2a', '#ff8c1a', '#ffe81a', '#3cff4a', '#2ad4ff', '#3a4dff', '#9b2aff'].forEach((col, i, a) => gr.addColorStop(i / (a.length - 1), col));
    g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
    const fade = g.createLinearGradient(0, 0, 0, 64);
    fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(0.3, 'rgba(0,0,0,0)'); fade.addColorStop(0.7, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,1)');
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = fade; g.fillRect(0, 0, 256, 64);
    const t = toTex(c, 1, true); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
  }),

  fabric: (base: string) => cached('fabric' + base, () => {
    const { c, g } = canvas(64, 64);
    g.fillStyle = base; g.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 64; i += 2) { g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(i, 0, 1, 64); g.fillStyle = 'rgba(0,0,0,0.08)'; g.fillRect(0, i, 64, 1); }
    return toTex(c, 2);
  }),
};
