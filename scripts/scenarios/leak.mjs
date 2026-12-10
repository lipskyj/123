export default async function ({ ev, run }) {
  const mem = () => ev(() => { const g = window.game; const i = g.r.renderer.info; return { heapMB: Math.round((performance.memory?.usedJSHeapSize ?? 0) / 1e6), geo: i.memory.geometries, tex: i.memory.textures, scene: (() => { let n = 0; g.r.scene.traverse(() => n++); return n; })(), log: g.bus.log.length, notebook: g.notebook.state.entries.length, segs: g.light.result?.segments.length }; });
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(11.0); });
  for (let i = 0; i < 6; i++) { const t0 = Date.now(); await run([], 300); console.log('MEM', i, Date.now() - t0, 'ms', JSON.stringify(await mem())); }
}
