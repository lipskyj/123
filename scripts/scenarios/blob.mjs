export default async function ({ shot, ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.1); g.clock.frozen = true;
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...g.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    g.entities.attach(m, s, 0, 0); g.aimAt(m.uid, 7.6, 1.9, -35.4);
    g.teleport(10, -30); g.cam.yaw = 0.12; g.cam.pitch = -0.32; g.cam.dist = 3; });
  await run([], 30);
  console.log(JSON.stringify(await ev(() => { const g = window.game; return g.light.result.patches.map(p => ({ p: p.point ?? p.position, power: p.power, key: p.key })); })));
  await ev(() => { window.game.light.viz.group.children.forEach(c => { if (c.isPointLight) c.visible = false; }); });
  await run([], 5); await shot('b1-nolights');
  await ev(() => { window.game.light.viz.group.visible = false; });
  await run([], 5); await shot('b2-noviz');
}
