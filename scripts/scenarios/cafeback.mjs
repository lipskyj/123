export default async function ({ shot, ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.1); g.clock.frozen = true;
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...g.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    g.entities.attach(m, s, 0, 0); window.__m = m.uid; g.aimAt(m.uid, 7.6, 1.9, -35.4); });
  await run([], 30);
  console.log(JSON.stringify(await ev(() => { const g = window.game; const c = g.light.result.chains[0]; const r = g.light.result.receipts.get(c.terminalKey); return { c, p: r?.point }; })));
  await ev(() => { const g = window.game; g.teleport(2, -52); g.cam.yaw = Math.PI - 0.2; g.cam.pitch = 0.1; g.cam.dist = 6; });
  await run([], 30);
  await shot('24-cafe-back');
  await ev(() => { const g = window.game; g.teleport(10, -30); g.cam.yaw = 0.12; g.cam.pitch = -0.32; g.cam.dist = 3; });
  await run([], 30);
  await shot('25-glint-from-town');
}
