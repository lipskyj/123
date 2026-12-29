// The globe, the beads and their flights. The room around it is a picture made in Blender
// from the same camera, so the globe takes its light from that picture (light_*.webp).
import * as T from './vendor/three.module.min.js';
import { COUNTRIES } from './countries.js';
import { ANCHOR, ISO } from './data.js';

const D = Math.PI / 180, R = 1.003, BR = .0152;
const G = new T.Vector3(-1.02, 1.62, 0), JAR = new T.Vector3(.82, .98, .40);
const FW = 1920, FH = 1080, FRAG = `vec3 tm(vec3 x){x*=EXPO;return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(1./2.2));}`.replace('EXPO', '.85');
export const local = (lo, la, r = 1) => new T.Vector3(Math.cos(la * D) * Math.sin(lo * D), Math.sin(la * D), Math.cos(la * D) * Math.cos(lo * D)).multiplyScalar(r);
export const index = {}; COUNTRIES.forEach((c, i) => { if (c[0] && (!index[c[0]] || c[4] > index[c[0]].area)) index[c[0]] = { iso: c[0], name: c[1], lo: (ANCHOR[c[0]] || [c[2]])[0], la: (ANCHOR[c[0]] || [0, c[3]])[1], area: c[4] }; });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// places inside a pile: the points of a tight lattice, nearest the middle first
const SLOTS = (() => { const o = []; for (let k = 0; k < 9; k++) for (let j = -9; j < 10; j++) for (let i = -9; i < 10; i++) { const x = 2 * i + ((j & 1) + (k & 1)) % 2 + 0, y = Math.sqrt(3) * (j + (k % 2) / 3), z = 1 + k * 1.633; o.push([x, y, z, x * x + y * y + 2.1 * (z - 1) * (z - 1) + 1e-3 * i]); } return o.sort((a, b) => a[3] - b[3]).slice(0, 170); })();

export class Globe {
  constructor(canvas, room) {
    this.canvas = canvas; this.room = room; this.lo = 10; this.la = 24; this.view = { x: .5, y: .5, z: 1 }; this.goal = { ...this.view }; this.night = 0; this.nightGoal = 0;
    this.beads = []; this.dirty = true; this.pulses = []; this.arcs = []; this.time = 0; this.onframe = () => {};
    const r = this.r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0);
    this.cam = new T.PerspectiveCamera(20.5, 16 / 9, .1, 50); this.cam.position.set(0, 2.75, 8.6); this.cam.lookAt(0, 1.30, 0); this.cam.updateMatrixWorld();
    this.scene = new T.Scene(); this.ball = new T.Group(); this.ball.position.copy(G); this.scene.add(this.ball);
    const f = this.cam.position.clone().sub(G).normalize(), right = new T.Vector3(0, 1, 0).cross(f).normalize(), up = f.clone().cross(right);
    this.base = new T.Matrix4().makeBasis(right, up, f); this.front = f;
  }
  async load(tick) {
    // through fetch, so that the pictures stay readable for WebGL and the canvas inside a sandboxed frame
    const L = new T.TextureLoader(), img = n => fetch(n).then(r => { if (!r.ok) throw new Error(n); return r.blob(); }).then(b => L.loadAsync(URL.createObjectURL(b))).then(t => { t.colorSpace = T.NoColorSpace; tick(); return t; });
    const [map, day, night, gloss, ids] = await Promise.all([img('map.webp'), img('light_day.webp'), img('light_night.webp'), img('light_gloss.webp'), img('ids.png')]);
    map.wrapS = T.RepeatWrapping; map.anisotropy = this.r.capabilities.getMaxAnisotropy(); map.generateMipmaps = true; map.minFilter = T.LinearMipmapLinearFilter;
    const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(ids.image, 0, 0); const d = x.getImageData(0, 0, 2048, 1024).data; this.ids = new Uint8Array(2048 * 1024); for (let i = 0; i < this.ids.length; i++) this.ids[i] = d[i * 4]; ids.dispose();
    // light that the beads throw on the paper, painted on a small flat map
    const g = this.gc = document.createElement('canvas'); g.width = 1024; g.height = 512; this.glow = new T.CanvasTexture(g); this.glow.wrapS = T.RepeatWrapping; this.glow.colorSpace = T.NoColorSpace;
    const pick = this.pickTex = new T.DataTexture(this.ids, 2048, 1024, T.RedFormat, T.UnsignedByteType); pick.flipY = false; pick.magFilter = pick.minFilter = T.NearestFilter; pick.needsUpdate = true;
    this.mat = new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { map: { value: map }, day: { value: day }, nightT: { value: night }, gloss: { value: gloss }, glow: { value: this.glow }, ids: { value: pick }, hot: { value: 0 }, night: { value: 0 }, win: { value: new T.Vector4(0, 0, 1, 1) }, crop: { value: new T.Vector4(.08, .18, .46, .78) } },
      vertexShader: 'out vec3 vL;void main(){vL=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `precision highp float;in vec3 vL;out vec4 o;uniform sampler2D map,day,nightT,gloss,glow,ids;uniform float night,hot;uniform vec4 win,crop;${FRAG}
      void main(){vec3 n=normalize(vL);vec2 u=vec2(atan(n.x,n.z)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5);vec2 a=vec2(fract(u.x+.5)-.5,u.y);
      vec2 dx=dFdx(u),dy=dFdy(u),ax=dFdx(a),ay=dFdy(a);if(abs(ax.x)<abs(dx.x))dx=ax;if(abs(ay.x)<abs(dy.x))dy=ay;
      vec3 c=pow(textureGrad(map,u,dx,dy).rgb,vec3(2.2));c=mix(c,c*c*1.25,.25);
      float id=texture(ids,vec2(u.x,1.-u.y)).r*255.;if(hot>.5&&abs(id-hot)<.5)c=mix(c,vec3(1.,.93,.70),.42);
      vec2 f=(gl_FragCoord.xy*win.zw+win.xy-crop.xy)/crop.zw;vec3 ld=pow(texture(day,f).rgb,vec3(2.2))*4.;ld=pow(ld,vec3(.74))*.70;vec3 ln=pow(texture(nightT,f).rgb,vec3(2.2))*.5,gl=pow(texture(gloss,f).rgb,vec3(2.2))*2.;
      float w=textureLod(glow,u,0.).r;vec3 l=mix(ld,ln,night)+vec3(1.,.50,.16)*w*mix(1.75,1.9,night);
      o=vec4(tm(c*l+gl*(1.-night*.94)*.8),1.);}` });
    const ball = new T.Mesh(new T.SphereGeometry(R, 160, 96), this.mat); this.ball.add(ball);
    const N = 420; this.bm = new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: { night: { value: 0 } },
      vertexShader: 'in float lit;out vec3 n,v;out float g;void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(mat3(modelViewMatrix*instanceMatrix)*normal);v=normalize(-p.xyz);g=lit;gl_Position=projectionMatrix*p;}',
      fragmentShader: `precision highp float;in vec3 n,v;in float g;out vec4 o;uniform float night;${FRAG}
      void main(){vec3 N=normalize(n);float c=max(dot(N,v),0.),r=pow(1.-c,2.);vec3 L=normalize(vec3(-.55,.62,.56));float d=max(dot(N,L),0.),s=pow(max(dot(reflect(-L,N),v),0.),60.);
      vec3 on=mix(mix(vec3(1.15,.44,.05),vec3(.42,.07,.004),pow(1.-c,.8)),mix(vec3(1.9,.98,.30),vec3(1.05,.30,.035),pow(1.-c,.75)),night)+vec3(.25,.2,.12)*d;vec3 off=vec3(.030,.034,.045)*(1.+2.*d)+vec3(.10,.13,.18)*r;
      vec3 col=mix(off*mix(1.6,.8,night),on,g)+vec3(1.3,1.2,1.)*s*mix(1.,.25,night);o=vec4(tm(col),1.);}` });
    const geo = new T.SphereGeometry(1, 20, 14); this.lit = new T.InstancedBufferAttribute(new Float32Array(N), 1); geo.setAttribute('lit', this.lit); this.im = new T.InstancedMesh(geo, this.bm, N); this.im.frustumCulled = false; this.im.count = 0; this.ball.add(this.im);
    // soft halos
    const hg = new T.BufferGeometry(); this.hp = new T.BufferAttribute(new Float32Array(N * 3), 3); this.hs = new T.BufferAttribute(new Float32Array(N), 1); hg.setAttribute('position', this.hp); hg.setAttribute('s', this.hs);
    this.hm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { px: { value: 1 }, night: { value: 0 } }, vertexShader: 'attribute float s;varying float k;uniform float px;void main(){k=s;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=px*s/-p.z;p.z+=.03;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying float k;uniform float night;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.4);gl_FragColor=vec4(vec3(1.,.55,.18)*a*mix(.10,.17,night)*step(.001,k),0.);}' });
    this.halo = new T.Points(hg, this.hm); this.halo.frustumCulled = false; this.ball.add(this.halo);
    this.rings = new T.Group(); this.lines = new T.Group(); this.ball.add(this.rings, this.lines);
    this.ringMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: T.DoubleSide, depthWrite: false });
    this.resize(); addEventListener('resize', () => this.resize()); this.last = performance.now(); if (!window.__step) requestAnimationFrame(t => this.loop(t));
  }
  resize() { const w = this.w = innerWidth, h = this.h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); this.r.setSize(w, h, false); this.dirty = true; this.frame(); }
  // the same crop for the picture and for the 3D camera
  frame() {
    const { w, h, view: v } = this, s = Math.max(w / FW, h / FH) * v.z, W = FW * s, H = FH * s, x = Math.min(0, Math.max(w - W, w / 2 - v.x * W)), y = Math.min(0, Math.max(h - H, h / 2 - v.y * H));
    this.room.style.transform = `translate(${x}px,${y}px) scale(${s})`; this.cam.setViewOffset(W, H, -x, -y, w, h);
    const p = this.r.getPixelRatio(); if (this.mat) { this.mat.uniforms.win.value.set(-x / W, (H + y - h) / H, 1 / (W * p), 1 / (H * p)); this.hm.uniforms.px.value = H * p / (2 * Math.tan(10.25 * D)); }
  }
  loop(t) { const dt = Math.min(.05, (t - this.last) / 1000); this.last = t; this.step(dt); requestAnimationFrame(t => this.loop(t)); }
  step(dt) {
    this.time += dt; const e = 1 - Math.exp(-dt * 3.2);
    for (const k of ['x', 'y', 'z']) if (Math.abs(this.goal[k] - this.view[k]) > 1e-4) { this.view[k] += (this.goal[k] - this.view[k]) * e; this.moved = true; }
    if (this.moved) { this.frame(); this.moved = false; this.dirty = true; }
    if (Math.abs(this.nightGoal - this.night) > .001) { const d = dt / 2.6; this.night += Math.max(-d, Math.min(d, this.nightGoal - this.night)); this.mat.uniforms.night.value = this.bm.uniforms.night.value = this.hm.uniforms.night.value = this.night; this.room.style.setProperty('--night', this.night); this.dirty = true; }
    if (this.turn) { const q = this.turn; q.t = Math.min(1, q.t + dt / q.d); const u = q.t * q.t * (3 - 2 * q.t); this.lo = q.a[0] + q.b[0] * u; this.la = q.a[1] + q.b[1] * u; this.dirty = true; if (q.t === 1) { this.turn = null; q.ok(); } }
    else if (this.spin && !this.drag) { this.lo += this.spin * dt; this.spin *= Math.exp(-dt * 3); if (Math.abs(this.spin) < .5) this.spin = 0; this.dirty = true; }
    for (const b of this.beads) if (b.wait > 0) b.wait -= dt;
    for (const b of this.beads) if (b.t < 1) { if (b.wait <= 0) { b.t = Math.min(1, b.t + dt / b.d); this.dirty = true; this.moving = true; if (b.t === 1) { b.land?.(); b.land = null; this.glowDirty = true; } } }
    for (const b of this.beads) for (const k of ['size', 'lit']) { const g = b[k + 'G']; if (b[k] !== g && b.wait <= 0) { b[k] += Math.sign(g - b[k]) * Math.min(Math.abs(g - b[k]), dt / (b.slow || .6)); this.dirty = this.glowDirty = true; } }
    if (this.beads.some(b => b.gone && b.size === 0)) this.beads = this.beads.filter(b => !(b.gone && b.size === 0));
    for (const a of this.arcs) { a.age += dt; const n = a.mesh.geometry.index.count; a.mesh.geometry.setDrawRange(0, Math.floor(n * Math.min(1, a.age / a.grow) / 3) * 3); if (a.fade) a.mesh.material.opacity = Math.max(0, .8 - Math.max(0, a.age - a.fade) / 1.5); this.dirty = true; }
    const old = this.arcs.filter(a => a.fade && a.age > a.fade + 1.5); if (old.length) { old.forEach(a => { this.lines.remove(a.mesh); a.mesh.geometry.dispose(); }); this.arcs = this.arcs.filter(a => !old.includes(a)); }
    if (this.rings.children.length && !still) { this.rings.children.forEach(m => m.scale.setScalar(1 + .16 * Math.sin(this.time * 3.4))); this.dirty = true; }
    if (this.dirty || (this.glowDirty && this.time - (this.glowAt ?? -1) > .1)) { this.dirty = false; this.draw(); } this.onframe();
  }
  draw() {
    this.ball.matrixAutoUpdate = false; const m = new T.Matrix4().makeRotationX(this.la * D).multiply(new T.Matrix4().makeRotationY(-this.lo * D)); this.ball.matrix.copy(this.base).multiply(m).setPosition(G); this.ball.updateMatrixWorld(true); this.inv = this.ball.matrixWorld.clone().invert();
    const M = new T.Matrix4(), q = new T.Quaternion(), S = new T.Vector3(), jar = JAR.clone().applyMatrix4(this.inv); let i = 0;
    for (const b of this.beads) { if (b.wait > 0 && b.from === 'jar') continue; const p = this.place(b, jar); const s = BR * b.size * (b.small || 1); M.compose(p, q, S.setScalar(Math.max(s, 1e-5))); this.im.setMatrixAt(i, M); this.lit.setX(i, b.lit); this.hp.setXYZ(i, p.x, p.y, p.z); this.hs.setX(i, b.lit * b.size * .30 * (b.small || 1)); i++; }
    this.im.count = i; this.im.instanceMatrix.needsUpdate = this.lit.needsUpdate = this.hp.needsUpdate = this.hs.needsUpdate = true; this.halo.geometry.setDrawRange(0, i);
    if (this.glowDirty && this.time - (this.glowAt ?? -1) > .1) { this.glowDirty = false; this.glowAt = this.time; this.paintGlow(); }
    this.r.render(this.scene, this.cam);
  }
  place(b, jar) {
    if (b.t >= 1) return b.to; const u = b.t * b.t * (3 - 2 * b.t), a = b.from === 'jar' ? jar : b.from;
    if (b.toJar || b.from === 'jar') { const z = b.toJar ? jar : b.to, s = b.toJar ? b.from : a; const p = s.clone().lerp(z, u), out = p.clone().normalize(); return p.addScaledVector(out, Math.sin(Math.PI * u) * .22 + Math.max(0, 1.06 - p.length()) * 1); }
    const an = a.clone().normalize(), bn = b.to.clone().normalize(), th = Math.acos(Math.min(1, an.dot(bn))); if (th < 1e-3) return a.clone().lerp(b.to, u);
    const s = Math.sin(th), h = 1 + (a.length() - 1) * (1 - u) + (b.to.length() - 1) * u + Math.sin(Math.PI * u) * Math.min(.34, .06 + th * .16);
    return an.multiplyScalar(Math.sin((1 - u) * th) / s).addScaledVector(bn, Math.sin(u * th) / s).multiplyScalar(h);
  }
  paintGlow() {
    const x = this.gc.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 512); x.globalCompositeOperation = 'lighter'; const n = {};
    for (const b of this.beads) if (b.t >= 1 && !b.gone) n[b.iso] = (n[b.iso] || 0) + b.lit * b.size * (b.small ? .3 : 1);
    for (const k in n) { const c = index[k], v = n[k]; if (v <= 0) continue; const px = (c.lo + 180) / 360 * 1024, py = (90 - c.la) / 180 * 512, r = 9 + 7.5 * Math.cbrt(v), a = Math.min(.95, .34 + .1 * Math.cbrt(v)); for (const o of [0, -1024, 1024]) { x.save(); x.translate(px + o, py); x.scale(1 / Math.cos(c.la * D), 1); const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.35, `rgba(255,255,255,${a * .45})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); } }
    this.glow.needsUpdate = true;
  }
  // --- beads ---
  slot(iso, i) { const c = index[iso], n = local(c.lo, c.la), e = new T.Vector3(Math.cos(c.lo * D), 0, -Math.sin(c.lo * D)), u = n.clone().cross(e), s = SLOTS[i]; return n.clone().multiplyScalar(R + s[2] * BR * .96).addScaledVector(e, s[0] * BR).addScaledVector(u, s[1] * BR); }
  of(iso) { return this.beads.filter(b => b.iso === iso && !b.gone); }
  counts() { const n = {}; for (const b of this.beads) if (!b.gone && !b.spark) n[b.iso] = (n[b.iso] || 0) + 1; return n; }
  bead(iso, from, o = {}) { const b = { iso, from, to: this.slot(iso, this.of(iso).length), t: 0, d: .75, wait: 0, size: 1, sizeG: 1, lit: 1, litG: 1, ...o }; this.beads.push(b); this.dirty = true; return b; }
  pour(iso, land) { return this.bead(iso, 'jar', { d: still ? .05 : .7, land }); }
  take(iso) { const l = this.of(iso), b = l[l.length - 1]; if (!b) return false; Object.assign(b, { from: b.to, t: 0, d: .6, wait: 0, toJar: true, gone: true, sizeG: 0, slow: .9 }); this.glowDirty = this.dirty = true; return true; }
  clear() { this.beads = []; this.glowDirty = this.dirty = true; }
  // move the beads that are there now into another world; returns when all have landed
  morph(world, { spread = 2.6, dur = 1.7 } = {}) {
    const want = { ...world.lights }, small = world.small || {}; for (const k in small) want[k] = (want[k] || 0) + small[k];
    this.beads.filter(b => b.spark).forEach(b => { b.gone = true; b.sizeG = 0; }); const have = this.counts(), free = [], need = [];
    for (const k in have) { const d = have[k] - (want[k] || 0), l = this.of(+k); if (d > 0) free.push(...l.slice(-d)); }
    for (const k in want) for (let i = have[k] || 0; i < want[k]; i++) need.push({ k: +k, i });
    const dist = (a, b) => local(index[a].lo, index[a].la).angleTo(local(index[b].lo, index[b].la)), pairs = {}; need.sort(() => Math.random() - .5);
    for (const n of need) { let j = -1, best = 9; const seen = {}; free.forEach((b, i) => { if (b.used) return; const d = seen[b.iso] ??= dist(b.iso, n.k); if (d < best) { best = d; j = i; } }); const wait = still ? 0 : Math.random() * spread;
      if (j >= 0) { const b = free[j]; b.used = true; const key = b.iso + '-' + n.k; pairs[key] = (pairs[key] || 0) + 1; n.b = b; Object.assign(b, { from: b.to.clone(), t: 0, d: still ? .05 : dur * (.7 + best * .35), wait, next: n.k }); }
      else { const b = { iso: n.k, from: this.slot(n.k, n.i), t: 1, d: 1, wait, size: 0, sizeG: 1, lit: 1, litG: 1, fresh: true }; n.b = b; this.beads.push(b); } }
    for (const b of free) if (b.used) { b.iso = b.next; b.used = false; } else { b.gone = true; b.sizeG = 0; b.litG = 0; b.slow = 1.2; b.wait = still ? 0 : Math.random() * spread; }
    this.beads.forEach(b => { b.left = false; if (!b.gone && !b.fresh) { b.sizeG = 1; b.litG = 1; } }); const at = {}; for (const b of this.beads) if (!b.gone && !b.spark) { const i = at[b.iso] = (at[b.iso] ?? -1) + 1, to = this.slot(b.iso, i); if (b.t < 1 || b.fresh) b.to = to; else if (b.to.distanceTo(to) > 1e-4) Object.assign(b, { from: b.to.clone(), to, t: 0, d: .6, wait: 0 }); else b.to = to; b.small = !world.lights[b.iso] && small[b.iso] ? .72 : 0; b.fresh = false; }
    for (const k of world.sparks || []) this.beads.push({ iso: k, spark: true, small: .42, to: this.slot(k, 0), from: null, t: 1, d: 1, wait: still ? 0 : spread + Math.random(), size: 0, sizeG: 1, lit: 1, litG: 1 });
    if (!still) for (const k in pairs) { const [a, b] = k.split('-').map(Number); if (pairs[k] > 1) this.arc(a, b, { w: .0022 + .0009 * Math.sqrt(pairs[k]), fade: spread + dur, grow: 1.4 }); }
    this.dirty = this.glowDirty = true; return new Promise(ok => setTimeout(ok, still ? 300 : (spread + dur * 1.6) * 1000));
  }
  arc(a, b, { w = .003, fade = 0, grow = 1, color = 0xfff0c4 } = {}) {
    const A = local(index[a].lo, index[a].la), B = local(index[b].lo, index[b].la), th = Math.max(.02, A.angleTo(B)), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(A.clone().multiplyScalar(Math.sin((1 - u) * th) / Math.sin(th)).addScaledVector(B, Math.sin(u * th) / Math.sin(th)).multiplyScalar(1.01 + Math.sin(Math.PI * u) * Math.min(.34, .06 + th * .16))); }
    const mesh = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, w, 6), new T.MeshBasicMaterial({ color, transparent: true, opacity: .8 })); this.lines.add(mesh); const o = { mesh, age: 0, fade, grow }; this.arcs.push(o); return o;
  }
  noArcs() { this.lines.clear(); this.arcs = []; this.dirty = true; }
  ring(list) { this.rings.clear(); for (const k of list) { const c = index[k], n = local(c.lo, c.la), m = new T.Mesh(new T.RingGeometry(.058, .068, 48), this.ringMat); m.position.copy(n).multiplyScalar(R + .012); m.lookAt(n.clone().multiplyScalar(3)); this.rings.add(m); } this.dirty = true; }
  // --- looking and pointing ---
  face(lo, la, d = 1.2) { this.spin = 0; let dl = ((lo - this.lo) % 360 + 540) % 360 - 180; this.turn?.ok(); return new Promise(ok => { this.turn = { a: [this.lo, this.la], b: [dl, Math.max(-62, Math.min(66, la)) - this.la], t: 0, d: still ? .01 : d, ok }; }); }
  faceTo(iso, d) { return this.face(index[iso].lo, index[iso].la, d); }
  drop(dx, dy) { const k = .235 / Math.max(this.w / FW, this.h / FH) / this.view.z * .62; this.turn = null; this.lo -= dx * k; this.la = Math.max(-62, Math.min(66, this.la + dy * k)); this.dirty = true; return -dx * k; }
  hit(px, py) {
    const ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2(px / this.w * 2 - 1, 1 - py / this.h * 2), this.cam); const p = ray.ray.intersectSphere(new T.Sphere(G, 1.02), new T.Vector3()); if (!p || !this.inv) return null; const l = p.applyMatrix4(this.inv).normalize();
    const lo = Math.atan2(l.x, l.z) / D, la = Math.asin(l.y) / D; let best = 0, bd = 9; const n = this.counts(); n[ISO.IL] ||= 0;
    for (const k in n) { const c = index[k], d = l.angleTo(local(c.lo, c.la)) / D, r = k == ISO.IL ? Math.max(1.9, 1.05 * Math.cbrt(n[k]) + .6) : 1.0 * Math.cbrt(n[k]) + .3; if (d < r && d / r < bd) { bd = d / r; best = +k; } } if (best) return best;
    const at = (a, b) => this.ids[Math.max(0, Math.min(1023, Math.floor((90 - b) / 180 * 1024))) * 2048 + ((Math.floor((a + 180) / 360 * 2048) % 2048) + 2048) % 2048];
    let i = at(lo, la); if (!i) for (const r of [.7, 1.4]) for (let t = 0; t < 8 && !i; t++) i = at(lo + r * Math.cos(t * .785), la + r * Math.sin(t * .785)); if (!i) return 'sea'; const c = COUNTRIES[i - 1]; if (c[0] === 275) return ISO.IL; return index[c[0]] ? c[0] : 'sea';
  }
  onGlobe(px, py) { return this.hit(px, py) !== null; }
  hot(iso) { const v = iso ? COUNTRIES.findIndex(c => c[0] === iso && c[1] === index[iso].name) + 1 : 0; if (this.mat && this.mat.uniforms.hot.value !== v) { this.mat.uniforms.hot.value = v; this.dirty = true; } }
  where(iso) { const c = index[iso], p = local(c.lo, c.la, 1.03).applyMatrix4(this.ball.matrixWorld), away = p.clone().sub(G).normalize().dot(this.cam.position.clone().sub(p).normalize()) < .12; p.project(this.cam); return { x: (p.x + 1) / 2 * this.w, y: (1 - p.y) / 2 * this.h, away }; }
}
