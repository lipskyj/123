// The people of the discovery games, with the same commands as the lifelike cast: walkTo, say, look, wave, stand, update.
// They have no moving face: feeling is told by words, voice and movement. Whole ready-made bodies.
import * as T from 'three';
import { GLTFLoader } from '../../vendor/loaders/GLTFLoader.js';
import { Person } from '../cast.js';
import { dressBody } from './pose.js';
const at = f => new URL('./models/' + f, import.meta.url).href, L = new GLTFLoader().register(p => { p.textureLoader = new T.TextureLoader(); return { name: 'plain-pictures' }; }), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const BODIES = { shirt: ['ch21', 1.66], sport: ['ch37', 1.68], jacket: ['ch23', 1.8], sweater: ['ch31', 1.78], cap: ['aj', 1.45], buns: ['ch03', 1.5], scarf: ['ty', 1.4], suit: ['ch07', 1.68], blazer: ['ch27', 1.7], chef: ['ch13', 1.66], tie: ['ch33', 1.8], tee: ['ch42', 1.78], shorts: ['remy', 1.8], teal: ['ch46', 1.4] };
let dummy;
class Folk { // walking there is the same for everyone
  constructor(id, info) { this.id = id; this.info = { pace: 1.25, ...info }; this.root = new T.Group(); this.state = 'stand'; this.mood = 'neutral'; this.t = Math.random() * 40; this.speed = 0; this.high = 1.6; this.nod = 0; this.bones = { Head: { getWorldPosition: v => this.root.getWorldPosition(v).add(new T.Vector3(0, this.high * .92, 0)) } }; }
  pose() {} play() {} feel(m) { this.mood = m; } look() {} sync() {}
  say(text) { this.vis = { len: clamp(text.length * .066, 1.5, 9) }; this.vt = 0; } shut() { this.vis = null; }
  wave() { this.stand(); this.vis = { len: 2.6, mute: true }; this.vt = 0; }
  sit() { this.path = null; this.state = 'sit'; } dance() { this.path = null; this.state = this.state === 'dance' ? 'stand' : 'dance'; } stand() { this.path = null; this.state = 'stand'; }
  drive(v) { this.v = v; if (v > .12) { this.path = null; this.state = 'stand'; } } // see drive in cast.js
  update(dt) { this.t += dt; const p = this.root.position, x = p.x, z = p.z; this.step(dt); this.speed = this.v != null && !this.path ? this.v : dt ? Math.hypot(p.x - x, p.z - z) / dt : 0; if (this.vis && (this.vt += dt) > this.vis.len) this.shut(); this.act(dt); }
  free() { this.root.removeFromParent(); this.root.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const m of [o.material].flat()) { m.map?.dispose(); m.dispose(); } } }); } }
Folk.prototype.walkTo = Person.prototype.walkTo; Folk.prototype.step = Person.prototype.step;

async function ready(p, figure) { // a whole body copies the pose of a hidden dummy that plays the recorded movement
  const [file, tall] = BODIES[figure], [d, g] = await Promise.all([dummy ||= L.loadAsync(at('dummy.glb')), L.loadAsync(at(file + '.glb'))]), pair = new T.Group(), rig = d.scene.clone(true), src = {}; rig.traverse(o => { src[o.name.toLowerCase().replace(/^def-/, '')] = o; if (o.isMesh) o.visible = false; }); pair.add(rig); pair.updateMatrixWorld(true); const body = dressBody(g.scene, tall); pair.add(body); body.learn(src); body.traverse(o => { if (o.isMesh) o.receiveShadow = true; });
  const mix = new T.AnimationMixer(rig), acts = {}; for (const a of d.animations) acts[a.name] = mix.clipAction(a); let now, narrow = 1; p.root.add(pair); p.high = tall; const show = (n, fade, rate = 1) => { const a = acts[n + '_Loop']; a.timeScale = rate; if (a === now) return; a.reset().setEffectiveWeight(1).play(); a.time = p.t % 1.5; if (now) now.crossFadeTo(a, fade, false); now = a; };
  p.act = dt => { const go = p.speed > .15; p.speed > 2.7 ? show('Jog_Fwd', .25, clamp(p.speed / 3.2, .8, 1.4)) : go ? show('Walk', .25, clamp(p.speed / 1.5, .6, 1.4)) : p.state === 'sit' ? show('Sitting_Idle', .3) : p.state === 'dance' ? show('Dance', .3) : p.vis ? show('Idle_Talking', .3) : show('Idle', .35); mix.update(dt); pair.updateWorldMatrix(true, false); narrow += ((go || p.state !== 'stand' ? 0 : 1) - narrow) * Math.min(1, dt * 7); body.follow(src, pair, narrow); }; }
export async function folk(id, who) { // who: one entry of games.json
  const p = new Folk(id, who); await ready(p, who.figure); p.act(0); return p; }
