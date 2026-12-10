// World opportunities: things people in town wish for, generated per seed and only offered after
// a geometric check (real ray casts against the real scene) shows at least one way to do it:
// one mirror on the sunlit ledge, or a ledge mirror relaying to a second mirror in town.
// The light simulation never reads these; they only observe receipts to notice success.
import * as THREE from 'three';
import type { Game } from './Game';
import { castRay, inSun } from '../light/lightSim';
import { GEO } from '../world/geography';
import { Rng } from '../core/rng';
import { solarPosition, sunDirection } from '../math/solar';
import { toast } from './store';

export interface Opportunity {
  id: string; npc: string | null; title: string; body: string;
  /** receipt-key prefix that counts as success */
  target: string;
  kind: 'direct' | 'relay';
  /** one verified solution (for tests / developer overlay, never shown to the player) */
  solution: { ledge: [number, number, number]; via?: [number, number, number]; aim: [number, number, number] };
  noticed: boolean; done: boolean;
}

interface Candidate { npc: string | null; buildingId: string; name: string; target: string; point: THREE.Vector3; normal: THREE.Vector3; obj: THREE.Object3D | null }

const NEEDS: Record<string, (name: string) => { title: string; body: string }> = {
  ole: () => ({ title: 'החלון של אולה', body: 'אולה אמר שחלון הראווה שלו חשוך כל החורף. אולי אפשר להביא אליו אור?' }),
  sigrid: () => ({ title: 'בית הקפה של סיגריד', body: 'סיגריד אמרה שהלקוחות יושבים בחושך עם נרות. אולי אפשר להכניס שמש לבית הקפה?' }),
  astrid: () => ({ title: 'החלון של סבתא אסטריד', body: 'סבתא אסטריד מתגעגעת לשמש על החלון שלה. חמישה חודשים זה הרבה זמן.' }),
  gunnar: () => ({ title: 'בית המלאכה של גונאר', body: 'גונאר אמר: "איך מתקנים עמק שהשמש לא מגיעה אליו?" אולי להתחיל מבית המלאכה שלו?' }),
  kari: () => ({ title: 'הבית של קארי', body: 'קארי רוצה לראות שמש בבית. אמא שלה אמרה שזה יקרה רק במרץ.' }),
  square: () => ({ title: 'שמש בכיכר', body: 'כולם אומרים שהשמש לא מגיעה לכיכר עד מרץ. האם זה חייב להיות ככה?' }),
};

export class Opportunities {
  list: Opportunity[] = [];
  constructor(private g: Game) {
    g.bus.on('light.lit', (e) => this.onLit(String(e.key ?? '')));
    g.bus.on('npc.topic', (e) => { if (e.topic === 'need') this.notice((o) => o.npc === e.npc); });
    g.bus.on('zone.entered', (e) => { if (e.zone === 'square') this.notice((o) => o.npc === null); });
  }

  private notice(pred: (o: Opportunity) => boolean) {
    for (const o of this.list) if (!o.noticed && pred(o)) {
      o.noticed = true;
      this.g.bus.emit('opportunity.noticed', { id: o.id, title: o.title, body: o.body });
    }
  }

  private onLit(key: string) {
    for (const o of this.list) if (!o.done && key.startsWith(o.target)) {
      o.done = true;
      this.g.bus.emit('opportunity.done', { id: o.id, title: o.title, body: 'האור הגיע לשם באמת.' });
      if (!o.noticed) toast(`בלי שמישהו ביקש: ${o.title} – מואר!`, 'discovery');
    }
  }

  /** Sunlit, reachable mirror spots on the ledge at the sun's daily high point. */
  private ledgeSpots(): THREE.Vector3[] {
    const w = this.g.world;
    const doy = this.g.clock.doy;
    const suns = [11.2, 12.3, 13.4].map((h) => { const d = sunDirection(solarPosition(doy, h)); return new THREE.Vector3(d[0], d[1], d[2]); });
    const out: THREE.Vector3[] = [];
    for (let dx = -12; dx <= 12; dx += 3) for (const dz of [1.2, 2.6]) {
      const x = GEO.deck.x + dx, z = GEO.deck.z + dz;
      const p = new THREE.Vector3(x, w.phys.groundAt(x, z, 999) + 1.25, z);
      if (suns.every((s) => s.y > 0 && inSun(p, s, w.staticOptical))) out.push(p);
    }
    return out;
  }

  private candidates(): Candidate[] {
    const w = this.g.world;
    const homes = new Map<string, string>();
    for (const n of this.g.people.npcs) if (!n.folk) homes.set(n.def.home, n.id);
    const out: Candidate[] = [];
    const tmp = new THREE.Vector3();
    for (const o of w.staticOptical) {
      const op = o.userData.optic;
      if (op?.windowIndex === undefined || !homes.has(op.buildingId)) continue;
      const p = o.getWorldPosition(new THREE.Vector3());
      const n = new THREE.Vector3(0, 0, 1).transformDirection(o.matrixWorld);
      // window planes face outward; make sure the normal points away from the building centre
      const b = w.buildings.get(op.buildingId)!;
      tmp.set(b.spec.x, p.y, b.spec.z);
      if (n.dot(p.clone().sub(tmp)) < 0) n.negate();
      out.push({ npc: homes.get(op.buildingId)!, buildingId: op.buildingId, name: b.spec.nameHe, target: `bld:${op.buildingId}:win:`, point: p, normal: n, obj: o });
    }
    const sq = new THREE.Vector3(0, 0, -16); sq.y = w.heightAt(sq.x, sq.z) + 0.05;
    out.push({ npc: null, buildingId: '', name: 'הכיכר', target: 'ground:square:', point: sq, normal: new THREE.Vector3(0, 1, 0), obj: null });
    return out;
  }

  /** Is the straight segment a→b clear? If `obj` is given, the first hit must be that object (or reach b). */
  private clear(a: THREE.Vector3, b: THREE.Vector3, obj: THREE.Object3D | null): boolean {
    const d = b.clone().sub(a); const len = d.length(); d.normalize();
    const h = castRay(a, d, len + 0.5, this.g.world.staticOptical);
    if (!h) return true;
    if (obj && h.object === obj) return true;
    return h.distance > len - 0.35;
  }

  generate() {
    const g = this.g;
    const t0 = performance.now();
    const rng = new Rng(g.cfg.seed + ':opps');
    const spots = this.ledgeSpots();
    const found: Opportunity[] = [];
    const byNPC = new Map<string, Candidate[]>();
    for (const c of this.candidates()) { const k = c.npc ?? 'square'; if (!byNPC.has(k)) byNPC.set(k, []); byNPC.get(k)!.push(c); }
    for (const [k, cs] of byNPC) {
      let sol: Opportunity['solution'] | null = null; let kind: Opportunity['kind'] = 'direct';
      const tries = rng.shuffle([...cs]).slice(0, 6);
      // direct: a sunlit ledge spot that sees the target's front
      for (const c of tries) {
        for (const s of spots) {
          const toS = s.clone().sub(c.point).normalize();
          if (toS.dot(c.normal) < 0.12) continue;
          if (this.clear(s, c.point, c.obj)) { sol = { ledge: s.toArray() as any, aim: c.point.toArray() as any }; break; }
        }
        if (sol) break;
      }
      // relay: a second mirror somewhere in town that the ledge sees and that sees the target
      if (!sol) for (const c of tries.slice(0, 3)) {
        const base = c.point.clone().addScaledVector(c.normal, 6);
        for (let r = 4; r <= 28 && !sol; r += 4) for (let a = 0; a < 12 && !sol; a++) {
          const x = base.x + Math.cos(a * Math.PI / 6) * r, z = base.z + Math.sin(a * Math.PI / 6) * r;
          if (!g.people.nav.freeAt(x, z)) continue;
          const v = new THREE.Vector3(x, g.world.phys.groundAt(x, z, 999) + 1.25, z);
          if (v.clone().sub(c.point).normalize().dot(c.normal) < 0.12) continue;
          if (!this.clear(v, c.point, c.obj)) continue;
          const s = spots.find((s) => this.clear(s, v, null));
          if (s) { sol = { ledge: s.toArray() as any, via: v.toArray() as any, aim: c.point.toArray() as any }; kind = 'relay'; }
        }
        if (sol) break;
      }
      if (!sol) continue;
      const need = NEEDS[k] ?? NEEDS.square;
      const txt = need(cs[0].name);
      found.push({ id: 'opp:' + k, npc: cs[0].npc, title: txt.title, body: txt.body, target: cs[0].target, kind, solution: sol, noticed: false, done: false });
    }
    // keep a seeded subset, but at least one of each kind when available
    const direct = rng.shuffle(found.filter((o) => o.kind === 'direct')), relay = rng.shuffle(found.filter((o) => o.kind === 'relay'));
    const pick: Opportunity[] = [];
    if (relay.length) pick.push(relay.shift()!);
    if (direct.length) pick.push(direct.shift()!);
    for (const o of rng.shuffle([...direct, ...relay])) if (pick.length < Math.max(g.cfg.opportunities.count, 1)) pick.push(o);
    this.list = pick;
    console.log(`[rjukan] opportunities: ${pick.map((o) => `${o.id}(${o.kind})`).join(', ')} from ${spots.length} ledge spots in ${Math.round(performance.now() - t0)} ms`);
  }

  snapshot() { return this.list.map((o) => ({ id: o.id, noticed: o.noticed, done: o.done })); }
  load(s: { id: string; noticed: boolean; done: boolean }[]) {
    for (const x of s) { const o = this.list.find((q) => q.id === x.id); if (o) { o.noticed = x.noticed; o.done = x.done; } }
  }
}
