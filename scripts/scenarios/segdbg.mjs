export default async function ({ ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true;
    const E = g.entities; const s = [...E.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...E.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge'); E.attach(m, s, 0, 0);
    const st = E.spawn('mirrorStand', -4, g.world.phys.groundAt(-4, -20, 999), -20, 0, undefined, 'test');
    const m2 = E.spawn('bigMirror', -4, st.worldPos().y, -20, 0, undefined, 'test'); E.attach(m2, st, 0, 0);
    const c2 = m2.faceCenter(); g.aimAt(m.uid, c2.x, c2.y, c2.z);
    const c1 = m.faceCenter(); g.aimAt(m2.uid, -26.37, 2.34, -11.5, [c1.x, c1.y, c1.z]); g.light.forceNext = true; });
  await run([], 20);
  console.log('SEGS', JSON.stringify(await ev(() => window.game.light.result.segments.map((s) => ({ a: s.a?.toArray?.().map((v) => +v.toFixed(1)) ?? s.from, b: s.b?.toArray?.().map((v) => +v.toFixed(1)) ?? s.to, p: +(s.power ?? 0).toFixed(3), w0: s.w0, w1: s.w1 })))));
  console.log('KEYS', JSON.stringify(await ev(() => Object.keys(window.game.light.result.segments[0] ?? {}))));
}
