// Ingrid: third-person kinematic character controller.
import * as THREE from 'three';
import { Rig, STYLES } from './rig';
import type { PhysicsWorld } from '../engine/physics';
import type { Input } from '../engine/input';

export const PLAYER_TUNING = {
  walkSpeed: 3.3, runSpeed: 6.2, accel: 14, airControl: 0.35,
  gravity: 22, jumpSpeed: 6.6, radius: 0.3, height: 1.45, stepHeight: 0.45,
  maxSlopeDeg: 44, turnRate: 12,
};

export class Player {
  readonly rig = new Rig(STYLES.ingrid);
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  yaw = 0;
  grounded = true;
  carrying = false;
  frozen = false; // e.g. while adjusting a mirror or talking
  private coyote = 0;
  distanceWalked = 0;
  onJump?: () => void;
  onLand?: (impact: number) => void;
  onStep?: (run: boolean) => void;
  private stepPhase = 0;

  constructor(private phys: PhysicsWorld) {
    this.rig.root.name = 'Ingrid';
  }

  spawn(x: number, z: number, yaw = Math.PI) {
    this.pos.set(x, this.phys.groundAt(x, z) + 0.05, z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw;
    this.rig.root.position.copy(this.pos);
  }

  update(dt: number, input: Input, camYaw: number) {
    const T = PLAYER_TUNING;
    // desired move direction relative to camera
    let ix = 0, iz = 0;
    if (!this.frozen) {
      if (input.down('KeyW') || input.down('ArrowUp')) iz -= 1;
      if (input.down('KeyS') || input.down('ArrowDown')) iz += 1;
      if (input.down('KeyA') || input.down('ArrowLeft')) ix -= 1;
      if (input.down('KeyD') || input.down('ArrowRight')) ix += 1;
    }
    const il = Math.hypot(ix, iz);
    const run = input.down('ShiftLeft') || input.down('ShiftRight');
    const speed = (run ? T.runSpeed : T.walkSpeed) * (this.carrying ? 0.82 : 1);
    const fwd = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const wish = new THREE.Vector3();
    if (il > 0) wish.addScaledVector(fwd, -iz / il).addScaledVector(right, ix / il).multiplyScalar(speed);

    // slope check: forbid walking up too-steep ground
    const n = this.groundNormal();
    const slopeDeg = THREE.MathUtils.radToDeg(Math.acos(Math.min(1, n.y)));
    if (this.grounded && slopeDeg > T.maxSlopeDeg) {
      const down = new THREE.Vector3(n.x, 0, n.z).normalize();
      const into = -wish.dot(down);
      if (into > 0) wish.addScaledVector(down, into); // remove uphill component
      wish.addScaledVector(down, 4); // slide
    }

    const a = this.grounded ? T.accel : T.accel * T.airControl;
    this.vel.x += (wish.x - this.vel.x) * Math.min(1, a * dt);
    this.vel.z += (wish.z - this.vel.z) * Math.min(1, a * dt);

    if (this.grounded) this.coyote = 0.12; else this.coyote -= dt;
    if (!this.frozen && input.hit('Space') && this.coyote > 0) {
      this.vel.y = T.jumpSpeed; this.grounded = false; this.coyote = 0; this.onJump?.();
    }
    this.vel.y -= T.gravity * dt;

    // integrate horizontally then resolve collisions
    let nx = this.pos.x + this.vel.x * dt, nz = this.pos.z + this.vel.z * dt;
    const res = this.phys.resolve(nx, nz, this.pos.y, T.radius, T.height, T.stepHeight);
    nx = res.x; nz = res.z;
    const moved = Math.hypot(nx - this.pos.x, nz - this.pos.z);
    this.distanceWalked += moved;
    this.pos.x = nx; this.pos.z = nz;

    // vertical
    let ny = this.pos.y + this.vel.y * dt;
    const ground = this.phys.groundAt(this.pos.x, this.pos.z, this.pos.y + T.stepHeight);
    const wasGrounded = this.grounded;
    if (ny <= ground + 0.001 || (this.grounded && this.vel.y <= 0 && ny - ground < 0.35)) {
      if (!wasGrounded && this.vel.y < -3) this.onLand?.(-this.vel.y);
      ny = ground; this.vel.y = 0; this.grounded = true;
    } else this.grounded = false;
    this.pos.y = ny;

    // face movement direction
    const hs = Math.hypot(this.vel.x, this.vel.z);
    if (hs > 0.3 && !this.frozen) {
      const targetYaw = Math.atan2(this.vel.x, this.vel.z);
      let d = targetYaw - this.yaw;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += d * Math.min(1, T.turnRate * dt);
    }
    // footsteps
    if (this.grounded && hs > 0.5) {
      this.stepPhase += dt * (3.2 + hs * 1.25);
      if (this.stepPhase > Math.PI) { this.stepPhase -= Math.PI; this.onStep?.(hs > 4); }
    }

    this.rig.root.position.copy(this.pos);
    this.rig.root.rotation.y = this.yaw;
    this.rig.update(dt, { speed: hs, grounded: this.grounded, carrying: this.carrying, talking: 0, wave: 0, sit: 0, lookYaw: 0, work: 0 });
  }

  groundNormal() {
    const e = 0.6, x = this.pos.x, z = this.pos.z;
    const h = (a: number, b: number) => this.phys.heightAt(a, b);
    return new THREE.Vector3(h(x - e, z) - h(x + e, z), 2 * e, h(x, z - e) - h(x, z + e)).normalize();
  }

  forward() { return new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
}
