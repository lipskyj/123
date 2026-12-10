// Visualises simulated light: shafts through the cold valley air, bright patches where light lands,
// spectra from prisms, and a few pooled point lights so patches illuminate their surroundings.
import * as THREE from 'three';
import type { LightResult } from './lightSim';
import { Textures } from '../engine/textures';

const beamVS = /* glsl */ `
uniform float uW0; uniform float uW1; uniform float uLen;
varying float vT; varying vec3 vN; varying vec3 vView; varying float vDepth;
void main() {
  float t = position.y + 0.5;
  float r = mix(uW0, uW1, t) * 0.5;
  vec3 p = vec3(position.x * r, position.y * uLen, position.z * r);
  vT = t;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const beamFS = /* glsl */ `
uniform vec3 uColor; uniform float uPower; uniform float uTime;
varying float vT; varying vec3 vN; varying vec3 vView; varying float vDepth;
void main() {
  float facing = abs(dot(normalize(vN), normalize(vView)));
  float core = pow(facing, 1.2);
  float ends = smoothstep(0.0, 0.04, vT) * smoothstep(1.0, 0.92, vT);
  float dust = 0.85 + 0.15 * sin(vT * 90.0 + uTime * 1.3) * sin(vT * 37.0 - uTime * 0.7);
  // fade the shaft where it passes right by the camera, so it never becomes a screen-filling haze
  float nearFade = smoothstep(1.5, 14.0, vDepth);
  float a = core * ends * dust * uPower * nearFade;
  gl_FragColor = vec4(uColor * a * 1.35, a);
}`;

export class BeamViz {
  readonly group = new THREE.Group();
  private beams: THREE.Mesh[] = [];
  private patches: THREE.Mesh[] = [];
  private lights: THREE.PointLight[] = [];
  private beamGeo = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true);
  private patchGeo = new THREE.PlaneGeometry(1, 1);
  private time = 0;
  showBeams = true;

  constructor(scene: THREE.Scene) {
    this.group.name = 'light-viz';
    scene.add(this.group);
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight('#ffe2b0', 0, 12, 1.6);
      l.castShadow = false;
      this.lights.push(l); this.group.add(l);
    }
  }

  private beam(i: number) {
    while (this.beams.length <= i) {
      const m = new THREE.Mesh(this.beamGeo, new THREE.ShaderMaterial({
        vertexShader: beamVS, fragmentShader: beamFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        uniforms: { uW0: { value: 1 }, uW1: { value: 1 }, uLen: { value: 1 }, uColor: { value: new THREE.Color() }, uPower: { value: 1 }, uTime: { value: 0 } },
      }));
      m.frustumCulled = false; m.renderOrder = 5;
      this.beams.push(m); this.group.add(m);
    }
    return this.beams[i];
  }

  private patch(i: number) {
    while (this.patches.length <= i) {
      const m = new THREE.Mesh(this.patchGeo, new THREE.MeshBasicMaterial({
        map: Textures.patch(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
        polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      }));
      m.renderOrder = 6;
      this.patches.push(m); this.group.add(m);
    }
    return this.patches[i];
  }

  update(dt: number, res: LightResult | null) {
    this.time += dt;
    let bi = 0, pi = 0;
    if (res) {
      for (const s of res.segments) {
        if (!this.showBeams) break;
        const len = s.from.distanceTo(s.to);
        if (len < 0.05) continue;
        const m = this.beam(bi++);
        m.visible = true;
        const mid = s.from.clone().add(s.to).multiplyScalar(0.5);
        m.position.copy(mid);
        m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), s.to.clone().sub(s.from).normalize());
        const u = (m.material as THREE.ShaderMaterial).uniforms;
        // geometry y runs -0.5 (bottom) .. 0.5 (top); top points toward `to`
        u.uW0.value = Math.max(0.03, s.w0); u.uW1.value = Math.max(0.03, s.w1); u.uLen.value = len;
        u.uColor.value.copy(s.color);
        u.uPower.value = (s.power < 0.15 ? s.power * 2.8 : Math.min(1.1, 0.28 + s.power * 0.9)) * (s.open ? 0.6 : 1);
        u.uTime.value = this.time;
      }
      const sorted = [...res.patches].sort((a, b) => b.power - a.power);
      for (const p of sorted) {
        const m = this.patch(pi++);
        m.visible = true;
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.map = p.kind === 'spectrum' ? Textures.spectrum() : p.kind === 'focus' ? Textures.glow() : Textures.patch();
        const boost = p.kind === 'focus' ? 6 : p.kind === 'spectrum' ? 2.2 : 1;
        const k = Math.min(4.5, (0.35 + p.power * 2.2) * boost);
        mat.color.copy(p.color).multiplyScalar(k);
        m.position.copy(p.point).addScaledVector(p.normal, 0.02);
        // orient: plane +Z = surface normal, plane +Y = beam axis on the surface
        const z = p.normal.clone().normalize();
        const y = p.axis.clone().addScaledVector(z, -p.axis.dot(z)).normalize();
        const x = new THREE.Vector3().crossVectors(y, z).normalize();
        m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
        m.scale.set(Math.max(0.05, p.w), Math.max(0.05, Math.min(p.h, p.w * 6)), 1);
      }
      // point lights at the strongest patches
      this.lights.forEach((l, i) => {
        const p = sorted[i];
        if (p && p.kind !== 'spectrum') {
          l.position.copy(p.point).addScaledVector(p.normal, Math.max(0.4, p.w * 0.6));
          l.intensity = Math.min(30, p.power * 30 * (p.w + 0.5));
          l.distance = 4 + p.w * 5;
          l.color.copy(p.color);
        } else l.intensity = 0;
      });
    } else this.lights.forEach((l) => (l.intensity = 0));
    for (let i = bi; i < this.beams.length; i++) this.beams[i].visible = false;
    for (let i = pi; i < this.patches.length; i++) this.patches[i].visible = false;
  }
}
