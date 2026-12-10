export default async function ({ ev, run }) {
  await ev(() => { window.game.allowUnlocked = true; window.game.newGame(); });
  await run([], 30);
  console.log(JSON.stringify(await ev(() => { const g = window.game; const r = g.cam; const THREE_ = g.r.camera.position; return { cam: THREE_.toArray(), target: r.target.toArray(), sd: r['smoothedDist'], dist: r.dist, p: g.player.pos.toArray() }; })));
  const hit = await ev(() => { const g = window.game; const c = g.cam; const dir = g.r.camera.position.clone().sub(c.target).normalize(); const rc = new g.r.camera.constructor(); return null; });
}
