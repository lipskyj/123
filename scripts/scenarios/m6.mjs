// Milestone 6: opportunities are really solvable, notebook/hints react, save → reload → continue.
export default async function ({ page, shot, ev, run }) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  await ev(() => { localStorage.removeItem('rjukan.save'); const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.1); g.clock.frozen = true;
    window.__evs = []; g.bus.on('*', (e) => { if (/^opportunity|^relay|building\.daylight|hint/.test(e.type)) window.__evs.push({ type: e.type, id: e.id, title: e.title, key: e.terminalKey }); }); });
  const opps = await ev(() => window.game.opps.list.map((o) => ({ id: o.id, kind: o.kind, target: o.target, sol: o.solution })));
  log('OPPS', opps);

  const setup = async (o) => ev((o) => {
    const g = window.game, E = g.entities, V = (a) => new (g.player.pos.constructor)(a[0], a[1], a[2]);
    // clear previous rigs
    for (const e of [...E.all.values()]) if (e.origin === 'test') E.remove(e);
    const ground = (x, z) => g.world.phys.groundAt(x, z, 999);
    const st = E.spawn('mirrorStand', o.sol.ledge[0], ground(o.sol.ledge[0], o.sol.ledge[2]), o.sol.ledge[2], 0, undefined, 'test');
    const m = E.spawn('bigMirror', st.worldPos().x, st.worldPos().y, st.worldPos().z, 0, undefined, 'test');
    E.attach(m, st, 0, 0);
    // park the ledge's own mirrors out of the way so only the test rig acts
    for (const e of E.all.values()) if (e.origin === 'ledge' && e.def.id === 'bigMirror' && e.state !== 'attached') E.store(e);
    for (const e of E.all.values()) if (e.origin === 'ledge' && e.def.id === 'bigMirror' && e.state === 'attached') E.store(e);
    if (o.sol.via) {
      const st2 = E.spawn('mirrorStand', o.sol.via[0], ground(o.sol.via[0], o.sol.via[2]), o.sol.via[2], 0, undefined, 'test');
      const m2 = E.spawn('bigMirror', st2.worldPos().x, st2.worldPos().y, st2.worldPos().z, 0, undefined, 'test');
      E.attach(m2, st2, 0, 0);
      const c2 = m2.faceCenter(); g.aimAt(m.uid, c2.x, c2.y, c2.z);
      const c1 = m.faceCenter(); g.aimAt(m2.uid, ...o.sol.aim, [c1.x, c1.y, c1.z]);
    } else g.aimAt(m.uid, ...o.sol.aim);
    g.light.forceNext = true;
    return { tilt: m.tilt, ok: true };
  }, o);

  const results = [];
  for (const o of opps) {
    await setup(o);
    await run([], 50);
    const r = await ev((o) => { const g = window.game; const ch = g.light.result.chains.find((c) => c.source.startsWith('bigMirror')); const done = g.opps.list.find((x) => x.id === o.id).done;
      return { id: o.id, kind: o.kind, terminal: g.light.result.chains.map((c) => c.terminalKey), done }; }, o);
    results.push(r);
    log('OPP_RESULT', r);
  }
  log('OPP_EVENTS', await ev(() => window.__evs));
  await ev(() => { const g = window.game; const o = g.opps.list.find((x) => x.kind === 'relay') ?? g.opps.list[0]; const p = o.solution.via ?? o.solution.aim; g.teleport(p[0] + 4, p[2] + 6); g.cam.yaw = Math.PI; g.cam.pitch = 0.35; g.cam.dist = 9; });
  await run([], 20); await new Promise((r) => setTimeout(r, 500));
  await shot('m6-01-opportunity');

  // hints
  await ev(() => window.game.hints.next());
  log('HINT', await ev(() => ({ stage: window.game.hints.current(), hint: window.store.get().hint })));
  log('NOTEBOOK', await ev(() => window.game.notebook.state.entries.map((e) => `${e.kind}: ${e.title}`)));
  await ev(() => window.game.openScreen('notebook'));
  await new Promise((r) => setTimeout(r, 500));
  await shot('m6-02-notebook');
  await ev(() => window.game.resume());

  // save → reload → continue
  const before = await ev(() => { const g = window.game; g.clock.hours = 12.5; g.teleport(-3, -12); g.saveGame(true);
    const ms = [...g.entities.all.values()].filter((e) => e.origin === 'test').map((e) => ({ uid: e.uid, s: e.state, p: e.worldPos().toArray().map((v) => +v.toFixed(2)), yaw: +e.yaw.toFixed(3), tilt: +e.tilt.toFixed(2) }));
    return { ms, nb: g.notebook.state.entries.length, hours: g.clock.hours, player: g.player.pos.toArray().map((v) => +v.toFixed(1)), opps: g.opps.snapshot(), bag: g.interaction.bag.length };
  });
  log('BEFORE', before);
  await page.reload();
  await page.waitForFunction(() => window.game && window.store.get().screen === 'title', null, { timeout: 120000 });
  log('TITLE_HAS_SAVE', await ev(() => window.store.get().hasSave));
  await ev(() => { window.game.allowUnlocked = true; window.game.continueGame(); });
  await run([], 10);
  const after = await ev(() => { const g = window.game;
    const ms = [...g.entities.all.values()].filter((e) => e.origin === 'test').map((e) => ({ uid: e.uid, s: e.state, p: e.worldPos().toArray().map((v) => +v.toFixed(2)), yaw: +e.yaw.toFixed(3), tilt: +e.tilt.toFixed(2) }));
    return { ms, nb: g.notebook.state.entries.length, hours: g.clock.hours, player: g.player.pos.toArray().map((v) => +v.toFixed(1)), opps: g.opps.snapshot(), bag: g.interaction.bag.length, screen: window.store.get().screen };
  });
  log('AFTER', after);
  log('SAVE_MATCH', { mirrors: JSON.stringify(before.ms) === JSON.stringify(after.ms), notebook: before.nb === after.nb, clock: Math.abs(before.hours - after.hours) < 0.01, player: JSON.stringify(before.player) === JSON.stringify(after.player), opps: JSON.stringify(before.opps) === JSON.stringify(after.opps), bag: before.bag === after.bag });
  await run([], 40);
  log('AFTER_LIGHT', await ev(() => window.game.light.result.chains.map((c) => c.terminalKey)));
}
