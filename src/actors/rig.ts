// Procedural humanoid rig with blended procedural animation. Used for Ingrid and all NPCs,
// so every character walks, runs, jumps, carries, talks and waves through one system.
import * as THREE from 'three';

export interface RigStyle {
  height: number; // metres
  coat: string; trousers: string; skirt: boolean; skin: string; hair: string;
  hat: string | null; scarf: string | null; braids: boolean; beard: boolean; boots: string;
  apron?: string;
}

export interface RigPose { speed: number; grounded: boolean; carrying: boolean; talking: number; wave: number; sit: number; lookYaw: number; work: number }

const mat = (c: string, rough = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: rough });

export class Rig {
  readonly root = new THREE.Group();
  private hips = new THREE.Group();
  private chest = new THREE.Group();
  private neck = new THREE.Group();
  private head = new THREE.Group();
  private shoulderL = new THREE.Group(); private shoulderR = new THREE.Group();
  private elbowL = new THREE.Group(); private elbowR = new THREE.Group();
  private hipL = new THREE.Group(); private hipR = new THREE.Group();
  private kneeL = new THREE.Group(); private kneeR = new THREE.Group();
  readonly handR = new THREE.Group(); readonly handL = new THREE.Group();
  readonly carryAnchor = new THREE.Group();
  private phase = 0;
  private w = { walk: 0, run: 0, air: 0, carry: 0, talk: 0, wave: 0, sit: 0, work: 0 };
  private t = Math.random() * 10;
  readonly meshes: THREE.Mesh[] = [];

  constructor(public style: RigStyle) {
    const s = style.height / 1.45; // all dimensions authored for a 1.45 m child
    const S = (v: number) => v * s;
    const coat = mat(style.coat), skin = mat(style.skin, 0.6), hair = mat(style.hair, 0.9), trousers = mat(style.trousers), boots = mat(style.boots, 0.7);
    const add = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m); mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true;
      parent.add(mesh); this.meshes.push(mesh); return mesh;
    };

    this.root.add(this.hips);
    this.hips.position.y = S(0.74);
    // legs
    for (const [hip, knee, side] of [[this.hipL, this.kneeL, 1], [this.hipR, this.kneeR, -1]] as [THREE.Group, THREE.Group, number][]) {
      hip.position.set(S(0.085) * side, 0, 0); this.hips.add(hip);
      add(hip, new THREE.CylinderGeometry(S(0.065), S(0.055), S(0.36), 8), trousers, 0, -S(0.18), 0);
      knee.position.y = -S(0.36); hip.add(knee);
      add(knee, new THREE.CylinderGeometry(S(0.052), S(0.046), S(0.3), 8), trousers, 0, -S(0.15), 0);
      add(knee, new THREE.BoxGeometry(S(0.11), S(0.12), S(0.2)), boots, 0, -S(0.33), S(0.03));
    }
    // skirt / coat hem
    if (style.skirt) add(this.hips, new THREE.CylinderGeometry(S(0.17), S(0.27), S(0.42), 12, 1, true), coat, 0, -S(0.12), 0).material = Object.assign(coat.clone(), { side: THREE.DoubleSide });
    else add(this.hips, new THREE.CylinderGeometry(S(0.17), S(0.2), S(0.22), 10), coat, 0, -S(0.02), 0);
    if (style.apron) add(this.hips, new THREE.BoxGeometry(S(0.28), S(0.5), S(0.02)), mat(style.apron), 0, -S(0.1), S(0.2));
    // torso
    this.chest.position.y = S(0.08); this.hips.add(this.chest);
    add(this.chest, new THREE.CylinderGeometry(S(0.16), S(0.175), S(0.42), 12), coat, 0, S(0.2), 0);
    add(this.chest, new THREE.SphereGeometry(S(0.16), 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), coat, 0, S(0.4), 0);
    // buttons
    for (let i = 0; i < 3; i++) add(this.chest, new THREE.SphereGeometry(S(0.014), 6, 4), mat('#d9c38a', 0.4), 0, S(0.1 + i * 0.1), S(0.168));
    if (style.scarf) add(this.chest, new THREE.TorusGeometry(S(0.1), S(0.045), 8, 14), mat(style.scarf), 0, S(0.45), 0).rotation.x = Math.PI / 2;
    // head
    this.neck.position.y = S(0.46); this.chest.add(this.neck);
    this.head.position.y = S(0.12); this.neck.add(this.head);
    add(this.head, new THREE.SphereGeometry(S(0.115), 16, 12), skin);
    add(this.head, new THREE.SphereGeometry(S(0.12), 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, S(0.012), -S(0.01)).rotation.x = -0.25;
    for (const sx of [-1, 1]) add(this.head, new THREE.SphereGeometry(S(0.016), 6, 6), mat('#1c1a1a', 0.3), sx * S(0.042), S(0.015), S(0.104));
    add(this.head, new THREE.SphereGeometry(S(0.018), 6, 6), mat('#e8a58f', 0.6), 0, -S(0.01), S(0.115));
    for (const sx of [-1, 1]) add(this.head, new THREE.SphereGeometry(S(0.025), 8, 6), mat('#f2a7a0', 0.8), sx * S(0.065), -S(0.03), S(0.085)).scale.set(1, 0.6, 0.4);
    if (style.braids) for (const sx of [-1, 1]) {
      const b = add(this.head, new THREE.CylinderGeometry(S(0.028), S(0.018), S(0.3), 6), hair, sx * S(0.09), -S(0.15), -S(0.04));
      b.rotation.z = sx * 0.12;
      add(this.head, new THREE.SphereGeometry(S(0.022), 6, 6), mat('#c0392b'), sx * S(0.105), -S(0.3), -S(0.04));
    }
    if (style.beard) add(this.head, new THREE.SphereGeometry(S(0.09), 10, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), hair, 0, -S(0.03), S(0.03));
    if (style.hat) {
      add(this.head, new THREE.SphereGeometry(S(0.128), 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), mat(style.hat), 0, S(0.03), 0);
      add(this.head, new THREE.TorusGeometry(S(0.118), S(0.025), 6, 16), mat(style.hat), 0, S(0.035), 0).rotation.x = Math.PI / 2;
      add(this.head, new THREE.SphereGeometry(S(0.045), 8, 6), mat('#f4f1ea'), 0, S(0.165), 0);
    }
    // arms
    for (const [sh, el, hand, side] of [[this.shoulderL, this.elbowL, this.handL, 1], [this.shoulderR, this.elbowR, this.handR, -1]] as [THREE.Group, THREE.Group, THREE.Group, number][]) {
      sh.position.set(S(0.2) * side, S(0.37), 0); this.chest.add(sh);
      add(sh, new THREE.SphereGeometry(S(0.06), 8, 6), coat);
      add(sh, new THREE.CylinderGeometry(S(0.05), S(0.045), S(0.26), 8), coat, 0, -S(0.13), 0);
      el.position.y = -S(0.26); sh.add(el);
      add(el, new THREE.CylinderGeometry(S(0.044), S(0.04), S(0.23), 8), coat, 0, -S(0.115), 0);
      hand.position.y = -S(0.25); el.add(hand);
      add(hand, new THREE.SphereGeometry(S(0.045), 8, 6), mat(style.hat ?? '#6b4f3a', 0.9));
    }
    this.carryAnchor.position.set(0, S(0.28), S(0.38));
    this.chest.add(this.carryAnchor);
  }

  update(dt: number, p: RigPose) {
    this.t += dt;
    const sp = p.speed;
    const target = {
      walk: p.grounded ? THREE.MathUtils.clamp(sp / 2.5, 0, 1) * (1 - THREE.MathUtils.clamp((sp - 3.2) / 2, 0, 1)) : 0,
      run: p.grounded ? THREE.MathUtils.clamp((sp - 3.2) / 2, 0, 1) : 0,
      air: p.grounded ? 0 : 1,
      carry: p.carrying ? 1 : 0,
      talk: p.talking, wave: p.wave, sit: p.sit, work: p.work,
    };
    const k = 1 - Math.exp(-dt * 10);
    for (const key of Object.keys(this.w) as (keyof typeof this.w)[]) this.w[key] += (target[key] - this.w[key]) * k;
    const w = this.w;
    this.phase += dt * (sp > 0.05 ? 3.2 + sp * 1.25 : 0);
    const ph = this.phase;
    const sinP = Math.sin(ph), cosP = Math.cos(ph);

    const legAmp = 0.55 * w.walk + 0.9 * w.run;
    const breathe = Math.sin(this.t * 1.8) * 0.015;
    // legs
    this.hipL.rotation.x = sinP * legAmp - 0.5 * w.air - 1.45 * w.sit;
    this.hipR.rotation.x = -sinP * legAmp - 0.15 * w.air - 1.45 * w.sit;
    this.kneeL.rotation.x = Math.max(0, -cosP) * (0.9 * w.walk + 1.4 * w.run) + 0.9 * w.air + 1.5 * w.sit;
    this.kneeR.rotation.x = Math.max(0, cosP) * (0.9 * w.walk + 1.4 * w.run) + 0.4 * w.air + 1.5 * w.sit;
    // body bob/lean
    const s = this.style.height / 1.45;
    this.hips.position.y = s * (0.74 + Math.abs(sinP) * 0.035 * (w.walk + w.run * 1.6) - 0.27 * w.sit) + breathe * 0.3;
    this.chest.rotation.x = 0.06 * w.walk + 0.22 * w.run + 0.05 * w.work;
    this.chest.rotation.y = sinP * 0.06 * (w.walk + w.run);
    this.head.rotation.y = THREE.MathUtils.clamp(p.lookYaw, -1, 1) * 0.8 + Math.sin(this.t * 0.7) * 0.04 * (1 - w.walk);
    this.head.rotation.x = Math.sin(this.t * 3.1) * 0.05 * w.talk - 0.08 * w.run;
    // arms: swing, carry, talk gestures, wave
    const swing = sinP * (0.5 * w.walk + 0.9 * w.run);
    const carryArm = -1.15;
    this.shoulderL.rotation.x = THREE.MathUtils.lerp(-swing, carryArm, w.carry) - 0.6 * w.air * (1 - w.carry) + Math.sin(this.t * 2.3) * 0.3 * w.talk - 0.9 * w.work + Math.sin(this.t * 6) * 0.25 * w.work;
    this.shoulderR.rotation.x = THREE.MathUtils.lerp(swing, carryArm, w.carry) - 0.6 * w.air * (1 - w.carry) - 2.6 * w.wave - 0.9 * w.work - Math.sin(this.t * 6) * 0.25 * w.work;
    this.shoulderL.rotation.z = 0.12 + 0.5 * w.air * (1 - w.carry) - 0.25 * w.carry;
    this.shoulderR.rotation.z = -0.12 - 0.5 * w.air * (1 - w.carry) + 0.25 * w.carry - 0.4 * w.wave + Math.sin(this.t * 9) * 0.35 * w.wave;
    this.elbowL.rotation.x = -0.25 - 0.5 * w.run - 0.5 * w.carry - 0.4 * w.talk * (0.5 + 0.5 * Math.sin(this.t * 2.7)) - 0.6 * w.work;
    this.elbowR.rotation.x = -0.25 - 0.5 * w.run - 0.5 * w.carry - 0.3 * w.wave - 0.6 * w.work;
  }

  /** Approximate world-space head position (for speech bubbles). */
  headWorld(out = new THREE.Vector3()) { return this.head.getWorldPosition(out); }
}

export const STYLES: Record<string, RigStyle> = {
  ingrid: { height: 1.42, coat: '#b5452f', trousers: '#3a3f4b', skirt: true, skin: '#f1d2bd', hair: '#d9b25f', hat: '#2f5d8a', scarf: '#e8dfc8', braids: true, beard: false, boots: '#3b2a20' },
  ole: { height: 1.78, coat: '#4b3b2f', trousers: '#2b2b30', skirt: false, skin: '#e9c3a6', hair: '#6b4a2e', hat: null, scarf: null, braids: false, beard: true, boots: '#1f1a17', apron: '#e3ddcf' },
  astrid: { height: 1.6, coat: '#5e3c58', trousers: '#2a2530', skirt: true, skin: '#ecc9b4', hair: '#d8d8d8', hat: '#3f2f4f', scarf: '#8a6f9a', braids: false, beard: false, boots: '#2a211c' },
  gunnar: { height: 1.83, coat: '#2f4a5a', trousers: '#3b3a36', skirt: false, skin: '#e0b896', hair: '#a0522d', hat: '#55534f', scarf: null, braids: false, beard: true, boots: '#24201c', apron: '#5a4632' },
  kari: { height: 1.3, coat: '#3f7a4a', trousers: '#33323a', skirt: false, skin: '#f3d4c0', hair: '#3a2a1e', hat: '#d9a62e', scarf: '#c0392b', braids: false, beard: false, boots: '#3a2a20' },
  sigrid: { height: 1.68, coat: '#2f3e6b', trousers: '#2b2b33', skirt: true, skin: '#f0cdb6', hair: '#8b5a2b', hat: null, scarf: '#e7c26a', braids: true, beard: false, boots: '#2a211c', apron: '#f1ece2' },
};
