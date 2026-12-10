export default async function ({ ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); });
  const r = await ev(() => {
    const g = window.game; g.give('bigMirror');
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const p = s.worldPos(); g.teleport(p.x, p.z - 1.6); g.player.yaw = 0; g.cam.yaw = Math.PI; g.cam.pitch = 0.3;
    for (let i = 0; i < 12; i++) g.step(1 / 30);
    const f = g.interaction.focus;
    return { stand: p.toArray(), player: g.player.pos.toArray(), focus: f && (f.kind === 'entity' ? f.e.uid : f.kind), free: g.entities.freeSocketFor(g.interaction.held, s), held: g.interaction.held?.uid, camdir: g.r.camera.getWorldDirection(new g.player.pos.constructor()).toArray() };
  });
  console.log(JSON.stringify(r));
}
