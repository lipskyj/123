import * as THREE from 'three';
import type { Input } from './input';

export class CameraRig {
  yaw = 0; pitch = 0.32; dist = 5.2;
  readonly target = new THREE.Vector3();
  private ray = new THREE.Raycaster();
  private smoothedDist = 5.2;
  blockers: THREE.Object3D[] = [];
  minY?: (x: number, z: number) => number;
  /** Optional override: look at a point (used when adjusting mirrors) */
  focus: THREE.Vector3 | null = null;

  constructor(public camera: THREE.PerspectiveCamera) { this.ray.firstHitOnly = true as any; }

  update(dt: number, input: Input, followPos: THREE.Vector3, lockLook = false) {
    if (!lockLook) {
      const s = 0.0024 * input.sensitivity;
      this.yaw -= input.mouseDX * s;
      this.pitch += input.mouseDY * s * (input.invertY ? -1 : 1);
      if (input.down('KeyQ') && !input.locked) this.yaw += dt * 1.8;
    }
    this.pitch = THREE.MathUtils.clamp(this.pitch, -0.45, 1.25);
    if (input.wheel && !lockLook) this.dist = THREE.MathUtils.clamp(this.dist + input.wheel * 0.6, 2.2, 12);

    const desiredTarget = followPos.clone().add(new THREE.Vector3(0, 1.45, 0));
    this.target.lerp(desiredTarget, 1 - Math.exp(-dt * 14));
    const dir = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), Math.cos(this.yaw) * Math.cos(this.pitch));

    // obstruction: pull the camera in front of walls/terrain between player and camera
    let d = this.dist;
    this.ray.set(this.target, dir);
    this.ray.far = this.dist + 0.3;
    const hits = this.ray.intersectObjects(this.blockers, false);
    if (hits.length) d = Math.max(0.8, Math.min(d, hits[0].distance - 0.35));
    this.smoothedDist += (d - this.smoothedDist) * (d < this.smoothedDist ? 1 : 1 - Math.exp(-dt * 4));
    const pos = this.target.clone().addScaledVector(dir, this.smoothedDist);
    if (this.minY) pos.y = Math.max(pos.y, this.minY(pos.x, pos.z) + 0.45);
    this.camera.position.copy(pos);
    this.camera.lookAt(this.focus ?? this.target);
  }
}
