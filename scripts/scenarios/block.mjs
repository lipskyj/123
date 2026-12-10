export default async function ({ shot, ev, run }) {
  const r = await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.1); g.clock.frozen = true;
    window.__evs = []; g.bus.on('*', (t, p) => window.__evs.push(t));
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...g.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    g.entities.attach(m, s, 0, 0); g.aimAt(m.uid, 7.6, 1.9, -35.4); window.__m = m; return true; });
  await run([], 40);
  const before = await ev(() => window.game.light.result.chains[0]?.terminalKey);
  await ev(() => { const g = window.game; const m = window.__m; const mi = g.light.result.mirrors.get(m.uid);
    const o = mi.outDir; const c = m.faceCenter();
    const x = c.x + o.x * 3, z = c.z + o.z * 3; const y = c.y + o.y * 3 - 0.5;
    const crate = g.entities.spawn('crate', x, y, z, 0); window.__crate = crate; window.__evs.length = 0; });
  await run([], 40);
  const blocked = await ev(() => ({ key: window.game.light.result.chains[0]?.terminalKey, evs: [...new Set(window.__evs)] }));
  await ev(() => { window.__evs.length = 0; window.game.entities.remove(window.__crate); });
  await run([], 40);
  const restored = await ev(() => ({ key: window.game.light.result.chains[0]?.terminalKey, evs: [...new Set(window.__evs)] }));
  console.log('RESULT', JSON.stringify({ before, blocked, restored }));
}
