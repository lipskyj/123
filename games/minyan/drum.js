// The raffle drum. The stand is a picture made in Blender from the same camera; the balls, the wires and the glass are live.
import * as T from './vendor/three.module.min.js';
const FW = 3600, FH = 2400, FOV = 33, C = new T.Vector3(0, 1.86, 0), BR = .112, IN = 1 - BR - .012;
const TM = 'vec3 tm(vec3 x){x*=.85;return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}';
const v = (x, y, z) => new T.Vector3(x, y, z), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HUE = [[.030, .135, .56], [.74, .050, .028], [.93, .47, .025]];
const OUT = [v(0, .92, .0), v(0, .84, .10), v(0, .70, .30), v(0, .56, .55), v(0, .44, .85), v(0, .37, 1.10), v(0, .36, 1.28), v(0, .31, 1.52)];
// the group (stand, crank, cup) inside the 3600 x 2400 picture
const GROUP = { x0: 1285, x1: 2470, y0: 300, y1: 1555 };

export class Drum {
  constructor(canvas, room, crank, balls) {
    Object.assign(this, { canvas, room, crankEl: crank, view: { x: 1800, y: 900, s: .5 }, goal: { x: 1800, y: 900, s: .5 }, omega: 0, want: 0, angle: 0, onhit: () => {} });
    const r = this.r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0); r.sortObjects = true;
    this.cam = new T.PerspectiveCamera(FOV, FW / FH, .1, 40); this.cam.position.set(0, 3.2, 11.2); this.cam.lookAt(0, .42, 0); this.cam.updateMatrixWorld(); this.scene = new T.Scene();
    this.balls = balls.map((b, i) => ({ ...b, i, p: v((i % 7 - 3) * .2, (i % 11 - 4) * .13, (i % 5 - 2) * .2).multiplyScalar(.8), q: v(0, 0, 0), in: true, r: BR, show: 1 })); this.balls.forEach(b => b.q.copy(b.p));
    const n = this.balls.length, g = new T.SphereGeometry(1, 28, 18), col = new Float32Array(n * 3); this.balls.forEach((b, i) => col.set(HUE[b.c], i * 3)); g.setAttribute('col', new T.InstancedBufferAttribute(col, 3)); this.ao = new T.InstancedBufferAttribute(new Float32Array(n), 1); g.setAttribute('ao', this.ao);
    this.im = new T.InstancedMesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'in vec3 col;in float ao;out vec3 n,e,k;out float a;void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(viewMatrix)*normal);e=normalize(-p.xyz);k=col;a=ao;gl_Position=projectionMatrix*p;}',
      fragmentShader: `precision highp float;in vec3 n,e,k;in float a;out vec4 o;${TM}
      void main(){vec3 N=normalize(n),E=normalize(e),L=normalize(vec3(-.60,.50,.62)),U=normalize(vec3(0.,.97,.24));float d=clamp(dot(N,L)*.62+.38,0.,1.),f=.04+.96*pow(1.-max(dot(N,E),0.),5.);vec3 R=reflect(-E,N);
      vec3 c=k*(vec3(2.5,2.3,2.0)*d*d*a+vec3(.42,.55,.66)*(.55+.45*dot(N,U))*mix(.45,1.,a));float w=smoothstep(.955,.985,dot(R,L)),sky=smoothstep(-.1,.9,dot(R,U));
      c+=vec3(2.6,2.5,2.3)*w*mix(.35,1.,a)+f*vec3(.55,.80,.92)*sky*a*1.3+vec3(.9,.95,1.)*smoothstep(.965,.99,dot(R,normalize(vec3(.8,.35,.5))))*.22;o=vec4(tm(c),1.);}` }), n); this.im.frustumCulled = false; this.scene.add(this.im);
    this.wires = new T.Group(); this.wires.position.copy(C); const wm = new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: 'out vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `precision highp float;in vec3 n;out vec4 o;${TM}void main(){vec3 N=normalize(n);float d=max(dot(N,normalize(vec3(-.6,.6,.5))),0.);o=vec4(tm(vec3(.62,.36,.10)*(.45+1.5*d)+vec3(1.4,1.2,.8)*pow(d,18.)),1.);}` });
    for (let k = 0; k < 3; k++) { const m = new T.Mesh(new T.TorusGeometry(1.004, .013, 10, 120), wm); m.rotation.x = k * Math.PI / 3; this.wires.add(m); } this.scene.add(this.wires);
  }
  async load() {
    const t = await fetch('gloss.webp').then(r => r.blob()).then(b => new T.TextureLoader().loadAsync(URL.createObjectURL(b))); t.colorSpace = T.NoColorSpace;
    // light on the glass, added on top
    this.gl = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, uniforms: { t: { value: t }, w: { value: new T.Vector4() } }, vertexShader: 'uniform vec4 w;varying vec2 u;void main(){u=uv;gl_Position=vec4(w.xy+uv*w.zw,0.,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 u;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c,max(c.r,max(c.g,c.b))*.6);}' })); this.gl.frustumCulled = false; this.gl.renderOrder = 9; this.scene.add(this.gl);
    for (let i = 0; i < 420; i++) this.sim(1 / 60, 2); this.balls.forEach(b => b.q.copy(b.p)); this.resize(); this.view = { ...this.goal }; this.frame(); this.draw(); addEventListener('resize', () => this.resize());
    this.last = performance.now(); if (!window.__step) requestAnimationFrame(t => this.loop(t));
  }
  resize() { this.w = innerWidth; this.h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio, 2)); this.r.setSize(this.w, this.h, false); this.fit(this.free); this.dirty = this.moved = true; }
  // put the drum inside the free part of the screen
  fit(f) { this.free = f; const { w, h } = this; f ||= { x0: 0, y0: 0, x1: w, y1: h }; const gw = GROUP.x1 - GROUP.x0, gh = GROUP.y1 - GROUP.y0, cover = Math.max(w / FW, h / FH), s = Math.max(cover, Math.min((f.x1 - f.x0) / gw, (f.y1 - f.y0) / gh)); const cx = (GROUP.x0 + GROUP.x1) / 2, tall = gh * s > f.y1 - f.y0; const cy = tall ? GROUP.y0 + (f.y1 - f.y0) / s / 2 : (GROUP.y0 + GROUP.y1) / 2; this.goal = { s, x: cx - ((f.x0 + f.x1) / 2 - w / 2) / s, y: cy - ((f.y0 + f.y1) / 2 - h / 2) / s }; }
  frame() { const { w, h, view: q } = this, W = FW * q.s, H = FH * q.s, x = Math.min(0, Math.max(w - W, w / 2 - q.x * q.s)), y = Math.min(0, Math.max(h - H, h / 2 - q.y * q.s)); this.ox = x; this.oy = y; this.room.style.transform = `translate(${x}px,${y}px) scale(${q.s})`; this.cam.setViewOffset(W, H, -x, -y, w, h);
    if (this.gl) { const a = (x + .39 * W) / w * 2 - 1, b = 1 - (y + (1 - .53) * H) / h * 2; this.gl.material.uniforms.w.value.set(a, b, .22 * W / w * 2, .35 * H / h * 2); } }
  loop(t) { this.step(Math.min(.05, (t - this.last) / 1000)); this.last = t; requestAnimationFrame(t => this.loop(t)); }
  step(dt) {
    const e = 1 - Math.exp(-dt * 4.5); for (const k of ['x', 'y', 's']) { const d = this.goal[k] - this.view[k]; if (Math.abs(d) > (k === 's' ? 1e-5 : .05)) { this.view[k] += d * e; this.moved = true; } } if (this.moved) { this.frame(); this.moved = false; this.dirty = true; }
    this.omega += (this.want - this.omega) * (1 - Math.exp(-dt * 5)); if (Math.abs(this.omega) > .02) { this.angle += this.omega * dt; this.awake = 1.2; const k = ((Math.round(this.angle / (2 * Math.PI) * 24) % 24) + 24) % 24; this.crankEl.style.backgroundPosition = `${(k % 8) / 7 * 100}% ${Math.floor(k / 8) / 2 * 100}%`; this.wires.rotation.x = this.angle; this.dirty = true; } else this.omega = this.want ? this.omega : 0;
    if (this.awake > 0) { const n = Math.min(5, Math.max(1, Math.round(dt * 90))), h = Math.min(dt / n, .0125); this.awake -= n * h; for (let i = 0; i < n; i++) this.sim(h, 3); this.dirty = true; }
    for (const b of this.balls) if (b.fly) { const f = b.fly; f.wait -= dt; if (f.wait > 0) continue; this.dirty = true; f.t = Math.min(1, f.t + dt / f.d); const u = f.ease ? f.t * f.t * (3 - 2 * f.t) : f.t; f.curve.getPoint(u, b.w); b.r = f.r0 + (f.r1 - f.r0) * u; if (f.t === 1) { b.fly = null; if (f.back) { b.in = true; b.p.copy(b.w).sub(C); b.q.copy(b.p); b.r = BR; this.awake = 1.5; } f.done?.(); } }
    if (this.dirty) { this.dirty = false; this.draw(); }
  }
  sim(dt, it) {
    const L = this.balls.filter(b => b.in), n = L.length, g = 9 * dt * dt, d = v(0, 0, 0), min = 2 * BR; let hits = 0;
    for (const b of L) { const x = b.p.x - b.q.x, y = b.p.y - b.q.y, z = b.p.z - b.q.z; b.q.copy(b.p); let k = .994; b.p.x += x * k; b.p.y += y * k - g; b.p.z += z * k; if (this.omega && b.p.lengthSq() > (IN - .05) ** 2) { const c = .30, wy = -this.omega * b.p.z * dt, wz = this.omega * b.p.y * dt; b.p.y += (wy - y) * c; b.p.z += (wz - z) * c; b.p.x += (Math.sin(b.i * 7 + this.angle * 3)) * .0009; } }
    while (it--) { for (let i = 0; i < n; i++) { const a = L[i].p; for (let j = i + 1; j < n; j++) { const c = L[j].p, x = a.x - c.x, y = a.y - c.y; if (x > min || x < -min || y > min || y < -min) continue; const z = a.z - c.z, q = x * x + y * y + z * z; if (q >= min * min || q === 0) continue; const l = Math.sqrt(q), m = (min - l) / l * .5; if (min - l > .012) hits++; a.x += x * m; a.y += y * m; a.z += z * m; c.x -= x * m; c.y -= y * m; c.z -= z * m; } } for (const b of L) { const l = b.p.length(); if (l > IN) b.p.multiplyScalar(IN / l); } }
    if (hits > 2) this.onhit(hits);
  }
  draw() {
    const M = new T.Matrix4(), q = new T.Quaternion(), s = v(0, 0, 0), p = v(0, 0, 0), key = v(-.45, .72, .5).normalize(); this.balls.forEach((b, i) => { if (b.in) p.copy(b.p).add(C); else p.copy(b.w); M.compose(p, q, s.setScalar(b.show ? b.r : 1e-5)); this.im.setMatrixAt(i, M); let a = 1; if (b.in) { const t = b.p.dot(key); a = Math.max(.2, Math.min(1, .62 + t * 1.15 + b.p.z * .25)); } this.ao.setX(i, a); }); this.im.instanceMatrix.needsUpdate = this.ao.needsUpdate = true; this.r.render(this.scene, this.cam);
  }
  spin(on) { this.want = on ? 2.7 : 0; }
  // take a random ball out: every ball in the drum has the same chance
  pick() { const L = this.balls.filter(b => b.in); return L[Math.floor(Math.random() * L.length)]; }
  go(b, pts, o = {}) { return new Promise(done => { b.fly = { curve: new T.CatmullRomCurve3(pts), t: 0, d: still ? .02 : o.d || 1, wait: still ? 0 : o.wait || 0, ease: o.ease, r0: b.r, r1: o.r || b.r, back: o.back, done }; b.w ||= pts[0].clone(); b.w.copy(pts[0]); b.in = false; b.show = 1; }); }
  drop(b, d = 1.3) { const a = b.p.clone().add(C); this.awake = 1.5; return this.go(b, [a, a.clone().lerp(OUT[0], .6), ...OUT], { d }); }
  at(x, y, r) { const D = 5.2, dir = v(x / this.w * 2 - 1, 1 - y / this.h * 2, .5).unproject(this.cam).sub(this.cam.position).normalize(), fwd = v(0, 0, 0); this.cam.getWorldDirection(fwd); return { p: this.cam.position.clone().addScaledVector(dir, D / dir.dot(fwd)), r: r * 2 * Math.tan(FOV / 2 * Math.PI / 180) * D / (FH * this.goal.s) }; }
  toScreen(b, x, y, r, o) { const t = this.at(x, y, r), a = b.in ? b.p.clone().add(C) : b.w.clone(); const pts = b.in ? [a, a.clone().lerp(OUT[0], .7), OUT[0].clone(), OUT[2].clone().add(v(0, -.05, .3)), t.p.clone().add(v(0, .5, 0)), t.p] : [a, a.clone().lerp(t.p, .5).add(v(0, .4, 0)), t.p]; return this.go(b, pts, { r: t.r, ...o }); }
  home(b, o = {}) { const a = (b.w || OUT[7]).clone(), end = v((Math.random() - .5) * .7, C.y + .1 + Math.random() * .5, (Math.random() - .5) * .7); return this.go(b, [a, a.clone().lerp(end, .5).add(v(0, 1.2, .6)), v(end.x, C.y + 1.25, end.z + .2), end], { d: .9, r: BR, back: true, ...o }); }
}
