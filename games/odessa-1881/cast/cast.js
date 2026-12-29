// Our standard cast. One living person: recorded human movement for the body, 55 face shapes for speech and feeling, eyes that hold your gaze.
import * as T from 'three';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { pack } from './pack.js';
import { MeshoptDecoder } from './vendor/meshopt_decoder.module.js';
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), R = Math.random;
const both = (n, v) => ({ [n + 'Left']: v, [n + 'Right']: v }), F = (...a) => Object.assign({}, ...a);
export const MOODS = { // what the face does, and how the body talks and listens. The shapes of these faces are mild, so many go past 1: that is where a feeling can be read from two metres away
  neutral: { face: {}, talk: ['neutral', 'explain'], hear: ['listen', 'idle'] },
  confident: { face: F(both('MouthSmile', .8), both('BrowOuterUp', .35), both('EyeSquint', .3)), talk: ['sure', 'explain'], hear: ['listen', 'idle'] },
  warm: { face: F(both('MouthSmile', 2.35), both('CheekSquint', 1.7), both('EyeSquint', .6), both('MouthUpperUp', .5), both('MouthDimple', .6), both('BrowOuterUp', .25), { BrowInnerUp: .4 }), talk: ['calm', 'explain'], hear: ['listen', 'nod'] },
  polite: { face: F(both('MouthSmile', 1.15), both('MouthPress', .4)), talk: ['neutral'], hear: ['listen', 'idle'] }, // a smile that stops at the mouth
  relieved: { face: F(both('MouthSmile', 1.7), both('CheekSquint', .8), { BrowInnerUp: .85 }, both('EyeBlink', .12)), talk: ['calm'], hear: ['nod', 'listen'] },
  surprised: { face: F(both('BrowOuterUp', 1.2), { BrowInnerUp: 1, JawOpen: .16 }, both('EyeWide', .9)), talk: ['explain'], hear: ['listen', 'idle'] },
  uneasy: { face: F({ BrowInnerUp: 1, MouthShrugLower: .35 }, both('MouthPress', .7), both('MouthStretch', .45), both('EyeSquint', .15)), talk: ['neutral'], hear: ['tense', 'think'] },
  tense: { face: F(both('BrowDown', .8), both('MouthPress', 1), both('EyeSquint', .3)), talk: ['neutral'], hear: ['tense', 'listen'] },
  annoyed: { face: F(both('BrowDown', 1.6), both('EyeSquint', .7), both('MouthPress', .9), both('NoseSneer', .8), both('MouthFrown', .55)), talk: ['angry'], hear: ['tense', 'listen'] },
  worried: { face: F({ BrowInnerUp: 1.55 }, both('MouthFrown', .75), both('EyeWide', .35), both('MouthStretch', .4)), talk: ['worried'], hear: ['tense', 'think'] },
  hurt: { face: F({ BrowInnerUp: 1.5, MouthShrugLower: .5 }, both('MouthFrown', 1.25), both('EyeBlink', .22)), talk: ['sad'], hear: ['tense', 'think'] },
};
const V = { p: 'PP', b: 'PP', m: 'PP', f: 'FF', v: 'FF', t: 'DD', d: 'DD', n: 'nn', l: 'nn', k: 'KK', g: 'KK', c: 'KK', q: 'KK', x: 'KK', h: 'E', j: 'CH', s: 'SS', z: 'SS', r: 'RR', a: 'aa', e: 'E', i: 'I', y: 'I', o: 'O', u: 'U', w: 'U',
  'פ': 'PP', 'ף': 'FF', 'ב': 'PP', 'מ': 'PP', 'ם': 'PP', 'ו': 'O', 'ט': 'DD', 'ת': 'DD', 'ד': 'DD', 'נ': 'nn', 'ן': 'nn', 'ל': 'nn', 'ק': 'KK', 'כ': 'KK', 'ך': 'KK', 'ג': 'KK', 'ח': 'KK', 'ש': 'CH', 'ס': 'SS', 'ז': 'SS', 'צ': 'SS', 'ץ': 'SS', 'ר': 'RR', 'י': 'I', 'א': 'aa', 'ע': 'aa', 'ה': 'E' };
const PAIR = { th: 'TH', sh: 'CH', ch: 'CH', oo: 'U', ee: 'I', ll: 'I', ck: 'KK', ph: 'FF', qu: 'KK' };
export function mouth(text, rate = 1) { // letters → mouth shapes with a time for each. The voice reports its position, which corrects the clock.
  const s = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05c7]/g, ''), out = []; let t = .05; const heb = /[א-ת]/.test(s), d = (heb ? .086 : .066) / rate;
  for (let i = 0; i < s.length; i++) { const two = PAIR[s.slice(i, i + 2)], c = s[i]; if (two) { out.push([t, two]); t += d * 1.5; i++; } else if (V[c]) { const open = 'aeiouyאעהוי'.includes(c); out.push([t, V[c]]); t += d * (open ? 1.35 : .85); if (heb && !open && V[s[i + 1]] && !'והיא'.includes(s[i + 1])) { out.push([t, R() < .6 ? 'aa' : 'E']); t += d * .75; } } else if (c === ' ') t += d * .35; else if (/[.,;:!?–—]/.test(c)) { out.push([t, null]); t += /[.!?]/.test(c) ? .42 : .2; } else if (/\d/.test(c)) { out.push([t, 'E'], [t + .12, 'nn'], [t + .22, 'aa']); t += .34; } }
  out.push([t, null]); out.len = t; return out;
}
const LOOPS = new Set(['walk', 'run', 'charleston', 'cossack', 'hang']);
// The movement of an adult for a child: the same turns of every joint, with the hips as high as these legs reach.
const short = new Map(), shorter = (c, k) => { const id = c.uuid + k; if (!short.has(id)) { const n = c.clone(); for (const t of n.tracks) if (t.name.endsWith('.position')) t.values = t.values.map(v => v * k); short.set(id, n); } return short.get(id); };
export class Person {
  constructor(id, gltf, tex, clips, info = {}) {
    this.id = id; this.info = info; this.state = 'stand'; this.root = new T.Group(); this.root.add(gltf.scene); this.mood = 'neutral'; this.speaking = false; this.now = {}; this.t = R() * 50; this.blink = 1 + R() * 3; this.sac = { x: 0, y: 0, t: 0 }; this.target = new T.Vector3(); this.goal = new T.Vector3(); this.bones = {};
    gltf.scene.traverse(o => { if (o.isBone) this.bones[o.name.replace(/^Bip01_?/, '').replace(/[ _]/g, '')] = o; if (o.isMesh) { o.frustumCulled = false; o.castShadow = o.receiveShadow = true; (this.mesh ||= []).push(o); const part = o.material.name; o.material = this.skin(part, tex[part]); if (part === 'opacity' || part === 'glasses') o.castShadow = false; } });
    for (const o of this.mesh.filter(o => o.material.name === 'hair')) { const c = o.clone(); c.material = this.skin('opacity', tex.opacity, true); c.castShadow = false; c.renderOrder = 2; c.bind(o.skeleton, o.bindMatrix); o.parent.add(c); this.mesh.push(c); }
    this.mix = new T.AnimationMixer(gltf.scene); this.clips = {}; for (const c of clips) this.clips[c.name] = this.mix.clipAction(info.legs ? shorter(c, info.legs) : c); this.play('idle', 0);
    this.q = {}; }
  skin(part, t, soft) {
    if (part === 'glasses') return new T.MeshStandardMaterial({ map: t.color, transparent: true, roughness: .15, metalness: .4, side: T.DoubleSide, depthWrite: false });
    const m = new T.MeshPhysicalMaterial({ map: t.color, normalMap: t.normal, roughness: part === 'head' ? .52 : .82, envMapIntensity: 1 }); if (part === 'opacity') { // hair and lashes are flat cards: soft edges in a second pass, and light that wraps around the head instead of glinting off each card
      m.name = 'hair'; if (this.info.hair) m.color.setScalar(this.info.hair); Object.assign(m, soft ? { transparent: true, depthWrite: false, alphaTest: .03 } : { alphaTest: .6 }, { side: T.DoubleSide, roughness: .85, specularIntensity: .25, envMapIntensity: .7 }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,normalize(vViewPosition),.65));'); }; return m; } m.normalScale.set(part === 'head' ? .85 : 1, part === 'head' ? .85 : 1);
    m.onBeforeCompile = s => { s.uniforms.spec = { value: t.spec }; s.fragmentShader = 'uniform sampler2D spec;\n' + s.fragmentShader.replace('#include <roughnessmap_fragment>', part === 'head' ? 'float sp=texture2D(spec,vMapUv).g;float roughnessFactor=clamp(.66-sp*.62,.2,.75);' : 'float sp=texture2D(spec,vMapUv).g;float roughnessFactor=clamp(.92-sp*.6,.3,.95);')
      .replace('#include <opaque_fragment>', (part === 'head' ? '{float nv=saturate(dot(normal,normalize(vViewPosition)));vec3 thin=vec3(.32,.075,.035)*pow(1.-nv,2.2);outgoingLight+=diffuseColor.rgb*thin*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*2.2;}\n' : '') + '#include <opaque_fragment>'); }; return m; }
  play(name, fade = .5, once) { const a = this.clips[name]; if (!a || this.cur === a && !once) return; a.reset().setLoop(once ? T.LoopOnce : LOOPS.has(name) ? T.LoopRepeat : T.LoopPingPong, once ? 1 : Infinity); a.clampWhenFinished = true; if (!once && !LOOPS.has(name)) a.time = R() * a.getClip().duration * .4; a.timeScale = LOOPS.has(name) ? 1 : .96 + R() * .08; a.setEffectiveWeight(1).fadeIn(fade).play(); if (this.cur && this.cur !== a) this.cur.fadeOut(fade); this.cur = a; this.until = once ? this.t + a.getClip().duration - .45 : this.t + 6 + R() * 5; this.busy = !!once; }
  pose() { if (this.state !== 'stand') { this.play(this.state, .35); this.until = Infinity; return; } const M = MOODS[this.mood] || MOODS.neutral, l = this.speaking ? M.talk : M.hear; let n = l[R() * l.length | 0]; if (this.clips[n] === this.cur && l.length > 1) n = l.find(x => this.clips[x] !== this.cur); this.play(n, .6); this.until = this.t + 6 + R() * 6; }
  feel(mood, react) { this.mood = MOODS[mood] ? mood : 'neutral'; if (react) this.play(react, .35, true); else if (!this.busy) this.pose(); }
  say(text, rate) { this.vis = mouth(text, rate); this.vt = 0; this.speaking = true; this.pose(); }
  sync(ms) { if (this.vis) this.vt = this.vt + (ms / 1000 - this.vt) * .5; }
  shut() { this.vis = null; if (this.speaking) { this.speaking = false; this.pose(); } }
  look(v) { this.goal.copy(v); }
  wave() { this.state = 'stand'; this.play('wave', .3, true); }
  sit() { this.state = 'sit'; this.path = null; this.play('sit', .5); this.until = Infinity; }
  stand() { this.state = 'stand'; this.path = null; this.pose(); }
  walkTo(x, z, face) { // walks there at the recorded pace, so the feet do not slide. Resolves on arrival; face: the direction to end in (radians)
    this.arrive?.(false); return new Promise(done => { this.arrive = done; this.path = { x, z, face }; this.state = 'walk'; this.busy = false; this.play('walk', .3); this.until = Infinity; }); }
  step(dt) { const p = this.path, r = this.root; if (!p) return; const dx = p.x - r.position.x, dz = p.z - r.position.z, d = Math.hypot(dx, dz), turn = (a, k) => { let e = a - r.rotation.y; e = Math.atan2(Math.sin(e), Math.cos(e)); r.rotation.y += clamp(e, -k * dt, k * dt); return Math.abs(e); };
    if (p.there) { if (p.face == null || turn(p.face, 3.2) < .03) { this.path = null; const f = this.arrive; this.arrive = null; f?.(true); } return; }
    if (d < .04) { p.there = true; this.state = 'stand'; this.pose(); return; } const off = turn(Math.atan2(dx, dz), 4.5), v = Math.min(d, this.info.pace * dt * clamp(1.25 - off, 0, 1)); r.position.x += dx / d * v; r.position.z += dz / d * v; }
  trick(name, free) { // a recorded trick or turn. The clip stays in place and this moves the person along; free(x, z) says where there is room. True when it started
    const k = this.info.tricks[name]; if (!k || this.act) return false; if (!k.go[0] && !k.go[1] && !k.turn || LOOPS.has(name)) { this.state = this.state === name ? 'stand' : name; this.path = null; this.busy = false; this.pose(); return true; }
    this.state = 'stand'; this.path = null; this.play(name, .16, true); this.until = Infinity; const a = this.root.rotation.y, c = Math.cos(a), n = Math.sin(a); this.act = { ...k, t: 0, s: 0, turned: 0, free, go: [k.go[0] * c + k.go[1] * n, k.go[1] * c - k.go[0] * n] }; return true; }
  acting(dt) { const a = this.act; a.t += dt; const s = Math.min(1, a.t / a.len), d = s - a.s, p = this.root.position, x = p.x + a.go[0] * d, z = p.z + a.go[1] * d; a.s = s; if (!a.free || a.free(x, z)) { p.x = x; p.z = z; } this.root.rotation.y += a.turn * d; if (a.t >= a.len - .12) { this.root.rotation.y += a.turn * (1 - s); this.act = null; this.busy = false; this.state = 'stand'; this.play('idle', .3); this.until = this.t + 3; } }
  hang(on) { this.act = null; this.state = on ? 'hang' : 'stand'; this.path = null; this.busy = false; this.pose(); } // under a wing
  jump() { this.act = null; this.state = 'air'; this.play('air', .12); this.until = Infinity; } // until drive() says it is on the ground again: drive(v)
  drive(v) { // a game moves root itself (keys, a joystick, a path) and says how fast, in metres a second. Legs follow, eyes look ahead
    if (this.act) return; const n = v < .12 ? (LOOPS.has(this.state) && !['walk', 'run', 'hang'].includes(this.state) ? this.state : 'stand') : this.clips.run && v > (this.state === 'run' ? 2.3 : 2.7) ? 'run' : 'walk'; if (n !== this.state) { this.state = n; this.path = null; this.busy = false; this.until = 0; if (n === 'stand') this.pose(); else { this.play(n, .25); this.until = Infinity; } } if (n !== 'stand') this.cur.timeScale = clamp(v / (n === 'run' ? 2.35 : this.info.pace), .5, 1.8); this.forward(); }
  forward() { // eyes on the way ahead
    const a = this.root.getWorldDirection(this.goal), p = this.root.getWorldPosition(this.ahead ||= new T.Vector3()); a.multiplyScalar(6).add(p); a.y = p.y + (this.info.eyes || 1.55); this.target.copy(a); }
  aim(b, w, maxY, maxP) { // turn a bone part of the way towards what the person is looking at
    const o = this.bones[b]; if (!o) return; const p = o.getWorldPosition(new T.Vector3()), q = o.getWorldQuaternion(new T.Quaternion()), fwd = this.fwd[b].clone().applyQuaternion(q), d = this.target.clone().sub(p).normalize(); let y = Math.atan2(d.x, d.z) - Math.atan2(fwd.x, fwd.z); y = Math.atan2(Math.sin(y), Math.cos(y)); const pt = Math.asin(d.y) - Math.asin(clamp(fwd.y, -1, 1)), ay = clamp(y * w, -maxY, maxY), ap = clamp(pt * w, -maxP, maxP), side = new T.Vector3(fwd.z, 0, -fwd.x).normalize();
    const turn = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ay).multiply(new T.Quaternion().setFromAxisAngle(side, -ap)), pq = o.parent.getWorldQuaternion(new T.Quaternion()); o.quaternion.copy(pq.invert().multiply(turn.multiply(q))); o.updateMatrixWorld(true); return [y - ay, pt - ap]; }
  rest() { this.root.updateMatrixWorld(true); this.fwd = {}; const f = new T.Vector3(0, 0, 1).applyQuaternion(this.root.quaternion); for (const b of ['Neck', 'Head', 'Spine2']) { const o = this.bones[b]; if (o) this.fwd[b] = f.clone().applyQuaternion(o.getWorldQuaternion(new T.Quaternion()).invert()); } }
  update(dt) {
    this.t += dt; if (this.act) this.acting(dt); this.step(dt); if (this.t > this.until) { this.busy = false; this.pose(); } this.mix.update(dt); this.root.updateMatrixWorld(true); this.target.lerp(this.goal, 1 - Math.exp(-5 * dt)); const wild = !!this.act || this.clips[this.state] && LOOPS.has(this.state) && this.info.tricks[this.state]; if (!wild) { this.aim('Spine2', .18, .2, .06); this.aim('Neck', .35, .3, .15); } const res = !wild && this.aim('Head', .8, .6, .3) || [0, 0];
    if ((this.sac.t -= dt) < 0) this.sac = { x: (R() - .5) * .09, y: (R() - .5) * .06, t: .5 + R() * 2.2 }; const ex = clamp(res[0] * 1.6 + this.sac.x, -.8, .8), ey = clamp(res[1] * 1.6 + this.sac.y, -.6, .6);
    if ((this.blink -= dt) < -.16) this.blink = 1.4 + R() * 3.6; const bl = this.blink < 0 ? Math.sin(-this.blink / .16 * Math.PI) : 0, W = {}, set = (k, v) => W[k] = Math.max(W[k] || 0, v), face = (MOODS[this.mood] || MOODS.neutral).face; for (const k in face) set(k, face[k] * (.85 + .15 * Math.sin(this.t * .9)));
    if (this.flash) { for (const x of ['Left', 'Right']) { set('BrowOuterUp' + x, .8); set('EyeWide' + x, .7); } } set('EyeBlinkLeft', bl); set('EyeBlinkRight', bl); set(ex > 0 ? 'EyeLookOutLeft' : 'EyeLookInLeft', Math.abs(ex)); set(ex > 0 ? 'EyeLookInRight' : 'EyeLookOutRight', Math.abs(ex)); for (const s of ['Left', 'Right']) set(ey > 0 ? 'EyeLookUp' + s : 'EyeLookDown' + s, Math.abs(ey));
    if (this.vis) { this.vt += dt; const v = this.vis; let i = 0; while (i < v.length - 1 && v[i + 1][0] <= this.vt) i++; if (v[i][1] && this.vt >= v[i][0]) { const nx = v[i + 1], span = nx ? nx[0] - v[i][0] : .1, u = clamp((this.vt - v[i][0]) / span, 0, 1); set('v_' + v[i][1], ('aa' === v[i][1] ? .72 : .86) * (1 - u * .35)); if (nx?.[1]) set('v_' + nx[1], .5 * u); if ('aaOE'.includes(v[i][1])) set('JawOpen', .1); } const em = Math.max(0, Math.sin(this.vt * 2.1) * Math.sin(this.vt * .83)); set('BrowInnerUp', (W.BrowInnerUp || 0) + em * .28); set('BrowOuterUpLeft', em * .3); set('BrowOuterUpRight', em * .3); if (this.vt > v.len + 1.5 && !this.hold) this.shut(); }
    const mouthing = this.vis ? .55 : 1; for (const m of this.mesh) { const D = m.morphTargetDictionary; if (!D) continue; for (const k in D) { let v = W[k] || 0; if (mouthing < 1 && /^Mouth(Press|Frown|Shrug)/.test(k)) v *= mouthing; this.now[k + m.id] = damp(this.now[k + m.id] ?? 0, v, k[0] === 'v' ? 26 : k.startsWith('EyeBlink') ? 45 : k.startsWith('EyeLook') ? 22 : 6, dt); m.morphTargetInfluences[D[k]] = this.now[k + m.id]; } }
  }
}

// Loads people. Everyone of one sex shares one skeleton, so all movement lives in two files that load once, however many people a game has.
// (Pictures inside a model load as plain images: pages that forbid fetching blob: addresses would leave them black.)
export class Cast {
  constructor(base = './', { lite = false, manager } = {}) { this.base = base; this.lite = lite; this.L = new GLTFLoader(manager).register(p => { p.textureLoader = new T.TextureLoader(manager); return { name: 'plain-pictures' }; }).setMeshoptDecoder(MeshoptDecoder); this.TL = new T.TextureLoader(manager); this.moves = {}; this.list = fetch(base + 'cast.json').then(r => r.json()); }
  async get(id, { lite = this.lite } = {}) {
    const info = (await this.list).people[id]; if (!info) throw Error(`No one called ${id} in cast.json`);
    if (info.packed) { // one file holds the body and its pictures
      const [g, m] = await Promise.all([this.L.loadAsync(`${this.base}people/${lite ? 'lite/' : ''}${id}.glb`), this.move(info.sex)]), tex = {}, all = [];
      g.scene.traverse(o => { if (o.isMesh) { const k = o.material; tex[k.name] = { color: k.map, normal: k.normalMap, spec: k.roughnessMap }; for (const t of [k.map, k.normalMap, k.roughnessMap]) if (t) { t.anisotropy = 8; all.push(t); } } });
      return this.finish(new Person(id, g, tex, m.animations, { ...info, tricks: m.tricks }), all); }
    const tex = async (n, srgb) => { const t = await this.TL.loadAsync(lite ? (await pack(`${this.base}lite/${id}.pack`))[`${id}_${n}`] : `${this.base}textures/${id}_${n}.webp`); t.flipY = false; t.anisotropy = 8; t.wrapS = t.wrapT = T.RepeatWrapping; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
    const part = async n => { const [color, normal, spec] = await Promise.all([tex(n + '_color', 1), tex(n + '_normal'), tex(n + '_specular')]); return { color, normal, spec }; };
    const [g, m, head, body, hair, gl] = await Promise.all([this.L.loadAsync(`${this.base}models/${id}.glb`), this.move(info.sex), part('head'), part('body'), info.cards === false ? null : tex('opacity_color', 1), info.glasses ? tex('glasses_opacity_color', 1) : null]);
    return this.finish(new Person(id, g, { head, body, opacity: { color: hair }, glasses: { color: gl } }, m.animations, { ...info, tricks: m.tricks }), [...Object.values(head), ...Object.values(body), hair, gl]); }
  move(sex) { return this.moves[sex] ||= Promise.all([...['moves', 'tricks'].map(n => this.L.loadAsync(`${this.base}models/${n}_${sex}.glb`)), fetch(this.base + 'tricks.json').then(r => r.json())]).then(([a, b, t]) => ({ animations: [...a.animations, ...b.animations], tricks: Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v[sex]])) })); }
  finish(p, pictures) { p.rest(); p.cur = null; p.play('idle', 0); p.free = () => { p.root.removeFromParent(); p.mix.stopAllAction(); for (const t of pictures) t?.dispose(); for (const o of p.mesh) { o.geometry.dispose(); o.material.dispose(); o.skeleton?.dispose(); } }; return p; }
}
