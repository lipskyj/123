export default async function ({ shot, ev, run }) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true;
    window.__evs = []; g.bus.on('*', (e) => { if (/^npc\.(seeklight|reacted)|beam\.blocked/.test(e.type)) window.__evs.push(`${e.type}:${e.npc ?? ''}:${e.kind ?? ''}`); });
    const E = g.entities;
    const s = [...E.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...E.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    E.attach(m, s, 0, 0); window.__m = m;
    g.aimAt(m.uid, -6, g.world.heightAt(-6, -17), -17); g.light.forceNext = true; });
  await run([], 20);
  log('PATCH', await ev(() => window.game.light.result.chains.map((c) => c.terminalKey)));
  await run([], 30 * 15);
  log('SEEK', await ev(() => ({ evs: [...new Set(window.__evs)], kari: window.game.people.byId('kari').pos.toArray().map((v) => +v.toFixed(1)), bubbles: window.game.people.npcs.filter((n) => n.bubble).map((n) => `${n.id}: ${n.bubble.text}`) })));
  await ev(() => { const g = window.game; g.teleport(2, -4); g.cam.yaw = 0.5; g.cam.pitch = 0.22; g.cam.dist = 9; });
  await run([], 10);
  await shot('vis-01-sun-patch-square');
  // relay into Ole's shop window via a mirror in the square
  await ev(() => { const g = window.game, E = g.entities;
    const st = E.spawn('mirrorStand', -4, g.world.phys.groundAt(-4, -20, 999), -20, 0, undefined, 'test');
    const m2 = E.spawn('bigMirror', -4, st.worldPos().y, -20, 0, undefined, 'test'); E.attach(m2, st, 0, 0);
    const c2 = m2.faceCenter(); g.aimAt(window.__m.uid, c2.x, c2.y, c2.z);
    const c1 = window.__m.faceCenter(); g.aimAt(m2.uid, -26.37, 2.34, -11.5, [c1.x, c1.y, c1.z]); g.light.forceNext = true; });
  await run([], 40);
  log('RELAY', await ev(() => window.game.light.result.chains.map((c) => `${c.terminalKey}(${c.reflections})`)));
  await ev(() => { const g = window.game; g.teleport(-8, -30); g.cam.yaw = -2.3; g.cam.pitch = 0.18; g.cam.dist = 7; });
  await run([], 10);
  await shot('vis-02-relay-shop');
  await ev(() => { const g = window.game; g.teleport(10, -176); g.cam.yaw = 2.6; g.cam.pitch = 0.3; g.cam.dist = 10; });
  await run([], 10);
  await shot('vis-03-ledge');
}
