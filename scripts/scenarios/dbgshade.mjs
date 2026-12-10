export default async function ({ ev }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); });
  const r = await ev(async () => {
    const g = window.game;
    const { castRay } = await import('/src/light/lightSim.ts');
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = g.give('bigMirror'); g.interaction.held = null; g.player.carrying = false;
    g.entities.attach(m, s, 0, 0.4); m.tilt = 15; m.applyTransform();
    g.r.scene.updateMatrixWorld();
    const c = m.faceCenter(); const n = m.faceNormal();
    const hit = castRay(c.clone().addScaledVector(n, 0.04), g.sunDir, 1600, g.light.targets(), m.uid, true);
    const out = { c: c.toArray(), n: n.toArray(), sun: g.sunDir.toArray(), hit: hit && { d: hit.distance, optic: hit.object.userData.optic, uid: hit.object.userData.entityUid, name: hit.object.name, p: hit.point.toArray() } };
    // also a point on the open deck
    const p2 = new g.player.pos.constructor(20, 60.5, -178);
    const h2 = castRay(p2, g.sunDir, 1600, g.light.targets(), undefined, true);
    out.deck = h2 && { d: h2.distance, optic: h2.object.userData.optic, p: h2.point.toArray() };
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
}
