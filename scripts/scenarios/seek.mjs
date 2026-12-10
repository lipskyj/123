export default async function ({ shot, ev, run }) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true;
    window.__evs = []; g.bus.on('*', (e) => { if (/^npc\.(seeklight|reacted)|beam\.blocked/.test(e.type)) window.__evs.push(`${e.type}:${e.npc ?? ''}:${e.kind ?? ''}`); });
    const E = g.entities;
    const s = [...E.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...E.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    E.attach(m, s, 0, 0); window.__m = m;
    g.aimAt(m.uid, 16, g.world.heightAt(16, -20), -20); g.light.forceNext = true; });
  await run([], 20);
  log('PATCH', await ev(() => window.game.light.result.chains.map((c) => c.terminalKey)));
  const d0 = await ev(() => window.game.people.npcs.filter((n) => n.visible).map((n) => [n.id, +Math.hypot(n.pos.x - 16, n.pos.z + 20).toFixed(1)]));
  await run([], 30 * 25);
  const d1 = await ev(() => window.game.people.npcs.filter((n) => n.visible).map((n) => [n.id, +Math.hypot(n.pos.x - 16, n.pos.z + 20).toFixed(1)]));
  log('SEEK', { evs: [...new Set(await ev(() => window.__evs))], distBefore: d0, distAfter: d1 });
  await ev(() => { const g = window.game; g.teleport(22, -8); g.cam.yaw = 0.9; g.cam.pitch = 0.2; g.cam.dist = 8; });
  await run([], 10);
  await shot('seek-01-people-in-sun');
  await ev(() => { const g = window.game, E = g.entities;
    const st = E.spawn('mirrorStand', -4, g.world.phys.groundAt(-4, -20, 999), -20, 0, undefined, 'test');
    const m2 = E.spawn('bigMirror', -4, st.worldPos().y, -20, 0, undefined, 'test'); E.attach(m2, st, 0, 0);
    const c2 = m2.faceCenter(); g.aimAt(window.__m.uid, c2.x, c2.y, c2.z);
    const c1 = window.__m.faceCenter(); g.aimAt(m2.uid, -26.37, 2.34, -11.5, [c1.x, c1.y, c1.z]); g.light.forceNext = true;
    g.teleport(-8, -30); g.cam.yaw = -2.3; g.cam.pitch = 0.18; g.cam.dist = 7; });
  await run([], 40);
  await shot('seek-02-relay');
}
