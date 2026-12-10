// Falling snow around the camera and wood smoke from chimneys. Purely visual (light rays ignore
// them). "Reduced motion" turns both down to a gentle minimum.
import * as THREE from 'three';
import { Textures } from './textures';

const FLAKES = 2600, BOX = 46, HEIGHT = 26;

export class Atmosphere {
  readonly group = new THREE.Group();
  private snow: THREE.Points;
  private vel: Float32Array;
  private smoke: { pts: THREE.Points; base: THREE.Vector3; age: Float32Array; drift: Float32Array }[] = [];
  private t = 0;
  reduced = false;

  constructor(scene: THREE.Scene, chimneys: THREE.Vector3[]) {
    this.group.name = 'atmosphere';
    scene.add(this.group);
    const pos = new Float32Array(FLAKES * 3);
    this.vel = new Float32Array(FLAKES);
    for (let i = 0; i < FLAKES; i++) {
      pos[i * 3] = (Math.random() - 0.5) * BOX * 2; pos[i * 3 + 1] = Math.random() * HEIGHT; pos[i * 3 + 2] = (Math.random() - 0.5) * BOX * 2;
      this.vel[i] = 0.6 + Math.random() * 0.8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snow = new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 0.09, map: Textures.glow(), transparent: true, opacity: 0.85, depthWrite: false, sizeAttenuation: true }));
    this.snow.frustumCulled = false;
    this.group.add(this.snow);

    // light grey, fading with age (per-particle alpha) so smoke never reads as dark blobs
    const smokeMat = new THREE.PointsMaterial({ color: '#ffffff', size: 3.2, map: Textures.glow(), transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true, vertexColors: true, fog: true });
    for (const base of chimneys.slice(0, 24)) {
      const n = 26;
      const p = new Float32Array(n * 3), age = new Float32Array(n), drift = new Float32Array(n);
      for (let i = 0; i < n; i++) { age[i] = Math.random() * 8; drift[i] = Math.random() * Math.PI * 2; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4).fill(0.92), 4));
      const pts = new THREE.Points(geo, smokeMat);
      pts.frustumCulled = false;
      this.group.add(pts);
      this.smoke.push({ pts, base, age, drift });
    }
  }

  update(dt: number, cam: THREE.Vector3) {
    this.t += dt;
    const k = this.reduced ? 0.25 : 1;
    // snow: a box of flakes that follows the camera and wraps around
    const a = this.snow.geometry.getAttribute('position') as THREE.BufferAttribute;
    const p = a.array as Float32Array;
    const wind = Math.sin(this.t * 0.13) * 0.5 + 0.35;
    for (let i = 0; i < FLAKES; i++) {
      p[i * 3 + 1] -= this.vel[i] * dt * k;
      p[i * 3] += (wind + Math.sin(this.t * 0.9 + i) * 0.25) * dt * k;
      if (p[i * 3 + 1] < 0) p[i * 3 + 1] += HEIGHT;
      if (p[i * 3] > BOX) p[i * 3] -= BOX * 2; else if (p[i * 3] < -BOX) p[i * 3] += BOX * 2;
    }
    a.needsUpdate = true;
    this.snow.position.set(Math.round(cam.x / 4) * 4, cam.y - HEIGHT * 0.45, Math.round(cam.z / 4) * 4);
    (this.snow.material as THREE.PointsMaterial).opacity = this.reduced ? 0.35 : 0.85;

    // smoke: particles rise, spread and fade (opacity via height)
    for (const s of this.smoke) {
      const pa = s.pts.geometry.getAttribute('position') as THREE.BufferAttribute;
      const q = pa.array as Float32Array;
      const ca = s.pts.geometry.getAttribute('color') as THREE.BufferAttribute;
      const col = ca.array as Float32Array;
      for (let i = 0; i < s.age.length; i++) {
        s.age[i] += dt * k;
        if (s.age[i] > 8) s.age[i] -= 8;
        const t = s.age[i];
        q[i * 3] = s.base.x + t * 0.55 * wind + Math.sin(s.drift[i] + t) * 0.25 * t * 0.3;
        q[i * 3 + 1] = s.base.y + t * 1.1;
        q[i * 3 + 2] = s.base.z + Math.cos(s.drift[i] + t * 0.7) * 0.2 * t * 0.3;
        col[i * 4 + 3] = Math.min(1, t * 1.5) * Math.max(0, 1 - t / 8) * 0.55;
      }
      pa.needsUpdate = true; ca.needsUpdate = true;
    }
  }
}
