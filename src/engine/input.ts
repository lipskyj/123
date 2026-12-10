// Keyboard + mouse with pointer lock. Gameplay reads `enabled` so menus can gate input.
export class Input {
  keys = new Set<string>();
  private pressed = new Set<string>();
  mouseDX = 0; mouseDY = 0; wheel = 0;
  mouseDown = false; private clicked = false;
  enabled = true;
  locked = false;
  sensitivity = 1;
  invertY = false;
  onLockChange?: (locked: boolean) => void;

  constructor(private canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.code === 'Tab' || e.code === 'Space') e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
    window.addEventListener('mousemove', (e) => {
      if (!this.locked) return;
      this.mouseDX += e.movementX; this.mouseDY += e.movementY;
    });
    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) { this.mouseDown = true; this.clicked = true; }
    });
    window.addEventListener('mouseup', () => (this.mouseDown = false));
    canvas.addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      this.onLockChange?.(this.locked);
    });
  }

  requestLock() {
    if (document.pointerLockElement !== this.canvas) {
      try { const p = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined; p?.catch?.(() => {}); } catch { /* ignore */ }
    }
  }
  releaseLock() { if (document.pointerLockElement) document.exitPointerLock(); }

  down(code: string) { return this.enabled && this.keys.has(code); }
  /** True once per physical press. */
  hit(code: string) {
    if (!this.pressed.has(code)) return false;
    this.pressed.delete(code);
    return this.enabled;
  }
  consumeClick() { const c = this.clicked; this.clicked = false; return c && this.enabled; }
  /** Call at end of frame. */
  endFrame() { this.mouseDX = this.mouseDY = this.wheel = 0; this.pressed.clear(); this.clicked = false; }
  /** Simulated press for automated playtests. */
  simulate(code: string, hold = false) { this.pressed.add(code); if (hold) this.keys.add(code); }
  release(code: string) { this.keys.delete(code); }
}
