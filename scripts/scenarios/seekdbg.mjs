export default async function ({ ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true;
    const E = g.entities; const s = [...E.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...E.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge'); E.attach(m, s, 0, 0);
    g.aimAt(m.uid, 16, g.world.heightAt(16, -20), -20); g.light.forceNext = true; });
  await run([], 20);
  console.log('RECEIPTS', JSON.stringify(await ev(() => [...window.game.light.result.receipts.entries()].map(([k, r]) => [k, +r.power.toFixed(3)]))));
}
