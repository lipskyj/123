export default async function ({ ev, run, page }) {
  const mem = () => ev(() => { const g = window.game; const i = g.r.renderer.info; return { heapMB: Math.round((performance.memory?.usedJSHeapSize ?? 0) / 1e6), geo: i.memory.geometries, tex: i.memory.textures, progs: i.programs?.length, calls: i.render.calls, scene: (() => { let n = 0; g.r.scene.traverse(() => n++); return n; })() }; });
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(10.8);
    const n = g.people.byId('kari'); g.teleport(n.pos.x + 1.3, n.pos.z); g.give('handMirror'); });
  await new Promise((r) => setTimeout(r, 3000));
  console.log('BEFORE', JSON.stringify(await mem()));
  await ev(() => { const g = window.game; g.people.receive('kari', g.interaction.held); g.interaction.held = null; });
  for (let i = 0; i < 6; i++) { await new Promise((r) => setTimeout(r, 3000)); console.log('AFTER', i, JSON.stringify(await mem())); }
}
