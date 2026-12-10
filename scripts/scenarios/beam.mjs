// Visual + functional check: a mirror on the sun ledge lights the town; acceptance tests 4-7 in the real world.
export default async function ({ shot, ev, run }) {
  const log = (...a) => console.log('  >', ...a);
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.1); g.clock.frozen = true; window.__ev = []; g.bus.on('*', (e) => window.__ev.push(e)); });
  // mount mirror on the ledge stand (via the real verbs)
  const ids = await ev(() => {
    const g = window.game;
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...g.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    g.entities.attach(m, s, 0, 0); m.movedByPlayer = true;
    return { s: s.uid, m: m.uid };
  });
  // target 1: the cafe's front windows
  const cafe = await ev(() => { const b = window.game.world.buildings.get('cafe'); return b.windows.filter((w) => w.normal.z > 0.9).map((w) => w.world.toArray()); });
  const w = cafe[2];
  log('aim at cafe window', w.map((v) => v.toFixed(1)), JSON.stringify(await ev(({ id, w }) => window.game.aimAt(id, ...w), { id: ids.m, w })));
  await run([], 30);
  const r1 = await ev((id) => { const g = window.game; const c = g.light.result.chains.find((c) => c.source === id); const lit = g.light.litKeys(); return { c, lit: lit.filter((k) => k.startsWith('bld:cafe')) }; }, ids.m);
  log('cafe:', JSON.stringify(r1));
  // look from the square up at the ledge
  await ev(() => { const g = window.game; g.teleport(4, -26); g.cam.yaw = 0.05; g.cam.pitch = -0.22; g.cam.dist = 6; });
  await run([], 40);
  await shot('20-beam-from-square');
  // same mirror, a different target: Astrid's house wall (never designed as a target)
  await ev(({ id }) => window.game.aimAt(id, 26.6, 2.0, -18), { id: ids.m });
  await run([], 30);
  const r2 = await ev((id) => { const g = window.game; return g.light.result.chains.find((c) => c.source === id); }, ids.m);
  log('astrid wall:', JSON.stringify(r2));
  await ev(() => { const g = window.game; g.teleport(14, -10); g.cam.yaw = -1.1; g.cam.pitch = 0.0; g.cam.dist = 7; });
  await run([], 30);
  await shot('21-patch-on-astrid-house');
  // block it with a crate placed in the beam right in front of the target -> unlit
  const blocked = await ev((id) => {
    const g = window.game; const k0 = g.light.result.chains.find((c) => c.source === id).terminalKey;
    const c = g.entities.spawn('crate', 25.6, g.world.heightAt(25.6, -18.3), -18.3, 0); c.parts.root.scale.set(1.5, 3, 1.5); c.parts.root.updateMatrixWorld(true);
    for (let i = 0; i < 40; i++) g.step(1 / 30);
    const k1 = g.light.result.chains.find((c) => c.source === id).terminalKey;
    g.entities.remove(c);
    for (let i = 0; i < 40; i++) g.step(1 / 30);
    const k2 = g.light.result.chains.find((c) => c.source === id).terminalKey;
    return { before: k0, withCrate: k1, after: k2 };
  }, ids.m);
  log('blocking:', JSON.stringify(blocked));
  // two-mirror relay: second mirror on a stand in the square, aimed into Ole's shop windows (around the corner)
  const relay = await ev((id) => {
    const g = window.game;
    const s2 = g.entities.spawn('mirrorStand', -12, g.world.heightAt(-12, -24), -24, 0);
    const m2 = g.entities.spawn('bigMirror', -12, 0, -24, 0);
    g.entities.attach(m2, s2, 0, 0);
    g.r.scene.updateMatrixWorld();
    const c2 = m2.faceCenter();
    g.aimAt(id, c2.x, c2.y, c2.z);
    const shop = g.world.buildings.get('shop'); const win = shop.windows.find((w) => w.normal.x > 0.9 && w.world.y < 3).world;
    const c1 = g.entities.all.get(id).faceCenter();
    g.aimAt(m2.uid, win.x, win.y, win.z, c1.toArray());
    for (let i = 0; i < 60; i++) g.step(1 / 30);
    const ch = g.light.result.chains.find((c) => c.source === id);
    return { chain: ch, relayEvents: window.__ev.filter((e) => e.type === 'relay.formed').map((e) => e.terminalKey), m2: m2.uid };
  }, ids.m);
  log('relay:', JSON.stringify(relay));
  await ev(() => { const g = window.game; g.teleport(-4, -12); g.cam.yaw = 0.9; g.cam.pitch = 0.05; g.cam.dist = 8; });
  await run([], 30);
  await shot('22-relay-into-shop');
  // from the ledge looking down
  await ev(() => { const g = window.game; g.teleport(10, -170); g.cam.yaw = Math.PI - 0.15; g.cam.pitch = 0.32; g.cam.dist = 7; });
  await run([], 30);
  await shot('23-ledge-looking-down');
  const evs = await ev(() => window.__ev.map((e) => e.type + (e.key ? ':' + e.key : '')));
  log('events:', JSON.stringify(evs.slice(0, 40)));
}
