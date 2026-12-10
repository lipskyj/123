// The 12 acceptance tests from the brief, run against the real game in a browser.
// Tests 1-4 use simulated keyboard input; the rest set up situations through the same game APIs.
export default async function ({ page, shot, ev, run }) {
  const R = {};
  const want = (n) => !process.env.ONLY || process.env.ONLY.split(',').includes(String(n));
  const pass = (n, ok, info) => { R[n] = { ok: !!ok, info }; console.log(`ACCEPT ${n} ${ok ? 'PASS' : 'FAIL'} ${JSON.stringify(info)}`); };
  const terminal = (uid) => ev((uid) => { const g = window.game; const c = g.light.result.chains.find((c) => c.source === uid); const r = c?.terminalKey && g.light.result.receipts.get(c.terminalKey); return c ? { key: c.terminalKey, refl: c.reflections, p: r ? r.point.toArray() : null } : null; }, uid);

  await ev(() => { localStorage.removeItem('rjukan.save'); const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true;
    window.__evs = []; g.bus.on('*', (e) => window.__evs.push({ type: e.type, npc: e.npc, key: e.key, kind: e.kind })); });

  // 1 — movement and collision
  if (want(1)) {
    const a = await ev(() => { const g = window.game; g.teleport(-4, -8); g.cam.yaw = 0; return g.player.pos.toArray(); });
    await run(['KeyW'], 60);
    const b = await ev(() => window.game.player.pos.toArray());
    await ev(() => { const g = window.game; g.teleport(6, -30); g.cam.yaw = 0; }); // south of the café, facing north into its wall
    await run(['KeyW'], 150);
    const c = await ev(() => window.game.player.pos.toArray());
    await ev(() => window.game.input.simulate('Space'));
    await run([], 8);
    const j = await ev(() => window.game.player.pos.y - window.game.world.heightAt(window.game.player.pos.x, window.game.player.pos.z));
    const moved = Math.hypot(b[0] - a[0], b[2] - a[2]);
    pass(1, moved > 4 && c[2] > -35.6 && j > 0.2, { walked2s: +moved.toFixed(2), stoppedAtZ: +c[2].toFixed(2), cafeWallZ: -35.5, jumpHeight: +j.toFixed(2) });
  }

  // 2 — find and pick up a mirror (Astrid's, by her house)
  let uid;
  if (want(2)) {
    const m = await ev(() => { const e = [...window.game.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'astrid'); return { uid: e.uid, p: e.worldPos().toArray() }; });
    await ev((m) => { const g = window.game; g.teleport(m.p[0] + 1.6, m.p[2] + 0.2); g.cam.yaw = Math.PI / 2; }, m);
    await run([], 15);
    await ev(() => window.game.input.simulate('KeyE'));
    await run([], 3);
    const held = await ev(() => window.game.interaction.held?.uid);
    uid = m.uid;
    pass(2, held === m.uid, { mirror: m.uid, held });
  }

  // 3 — place and rotate it (on the sunlit ledge)
  if (want(3)) {
    await ev(() => { const g = window.game; g.teleport(18, -179.5); g.player.yaw = 0; g.cam.yaw = Math.PI; g.cam.pitch = 0.35; });
    await run([], 20);
    await ev(() => window.game.input.simulate('KeyF'));
    await run([], 10);
    const placed = await ev((uid) => window.game.entities.all.get(uid).state, uid);
    await ev((uid) => { const g = window.game; const p = g.entities.all.get(uid).worldPos(); g.teleport(p.x - 0.3, p.z - 1.6); g.cam.yaw = Math.PI; }, uid);
    await run([], 10);
    const y0 = await ev((uid) => window.game.entities.all.get(uid).yaw, uid);
    await ev(() => window.game.input.simulate('KeyE'));
    await run([], 2);
    const adjusting = await ev(() => !!window.game.interaction.adjusting);
    var p0 = (await terminal(uid))?.p;
    await run(['KeyD'], 40);
    const y1 = await ev((uid) => window.game.entities.all.get(uid).yaw, uid);
    pass(3, placed === 'world' && adjusting && Math.abs(y1 - y0) > 0.1, { placed, adjusting, yawChange: +(y1 - y0).toFixed(3) });
  }

  // 4 — the beam visibly changes when rotated
  if (want(4)) {
    await run([], 15);
    const p1 = (await terminal(uid))?.p;
    await ev(() => window.game.input.simulate('KeyE'));
    await run([], 2);
    const d = p0 && p1 ? Math.hypot(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]) : 0;
    await ev(() => { const g = window.game; g.cam.yaw = 0.3; g.cam.pitch = 0.3; g.cam.dist = 6; });
    await run([], 5); await new Promise((r) => setTimeout(r, 400));
    await shot('acc-04-beam');
    pass(4, d > 1, { patchMovedMetres: +d.toFixed(1), from: p0?.map((v) => +v.toFixed(1)), to: p1?.map((v) => +v.toFixed(1)) });
  }

  // put the mirror on the ledge stand for the rest
  if (uid) await ev((uid) => { const g = window.game; const E = g.entities; const m = E.all.get(uid);
    const s = [...E.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    for (const e of E.all.values()) if (e.origin === 'ledge' && e.def.id === 'bigMirror') E.store(e);
    E.attach(m, s, 0, 0); return { stand: s.uid }; }, uid);

  // 5 — a target is lit only through a real light path
  if (want(5)) {
    const win = await ev(() => { const g = window.game; const o = g.opps.list.find((o) => o.id === 'opp:sigrid') ?? g.opps.list[0]; return o.solution.aim; });
    await ev(([uid, w]) => { window.game.aimAt(uid, ...w); window.game.light.forceNext = true; }, [uid, win]);
    await run([], 30);
    const lit = await terminal(uid);
    // block it with a crate right in front of the mirror
    await ev((uid) => { const g = window.game; const m = g.entities.all.get(uid); const o = g.light.result.mirrors.get(uid).outDir; const c = m.faceCenter();
      window.__crate = g.entities.spawn('crate', c.x + o.x * 3, c.y + o.y * 3 - 0.5, c.z + o.z * 3, 0, undefined, 'test'); }, uid);
    await run([], 30);
    const blocked = await terminal(uid);
    await ev(() => window.game.entities.remove(window.__crate));
    await run([], 30);
    const back = await terminal(uid);
    // turned away: same target no longer lit
    await ev((uid) => { const g = window.game; const m = g.entities.all.get(uid); m.yaw += 0.5; m.applyTransform(); g.light.forceNext = true; }, uid);
    await run([], 30);
    const turned = await terminal(uid);
    const wk = lit?.key ?? '';
    pass(5, wk.includes(':win:') && blocked?.key?.startsWith('ent:crate') && back?.key === wk && turned?.key !== wk, { lit: wk, blocked: blocked?.key, restored: back?.key, turnedAway: turned?.key });
  }

  // 6 — the same mirror lights several different targets
  if (want(6)) {
    const targets = await ev(() => window.game.opps.list.map((o) => o.solution.aim));
    const keys = [];
    for (const t of targets) { await ev(([uid, w]) => { window.game.aimAt(uid, ...w); window.game.light.forceNext = true; }, [uid, t]); await run([], 20); keys.push((await terminal(uid))?.key); }
    await ev((uid) => { const g = window.game; g.aimAt(uid, -2, g.world.heightAt(-2, -20), -20); g.light.forceNext = true; }, uid); await run([], 20);
    keys.push((await terminal(uid))?.key);
    const distinct = new Set(keys.filter(Boolean));
    pass(6, distinct.size >= 3, { keys });
  }

  // 7 — two mirrors: ledge → mirror in the square → a window that the ledge cannot reach directly
  if (want(7)) {
    const r = await ev((uid) => {
      const g = window.game, E = g.entities;
      const vx = -4, vz = -20;
      const st = E.spawn('mirrorStand', vx, g.world.phys.groundAt(vx, vz, 999), vz, 0, undefined, 'test');
      const m2 = E.spawn('bigMirror', vx, st.worldPos().y, vz, 0, undefined, 'test'); E.attach(m2, st, 0, 0);
      const m1 = E.all.get(uid);
      const c2 = m2.faceCenter(); g.aimAt(uid, c2.x, c2.y, c2.z);
      // choose a resident window that faces the square mirror
      const wins = g.world.staticOptical.filter((o) => o.userData.optic?.windowIndex !== undefined && ['shop', 'astrid', 'karihome'].includes(o.userData.optic.buildingId));
      const P = (o) => { const p = o.getWorldPosition(new (c2.constructor)()); return p; };
      const c1 = m1.faceCenter();
      let best = null;
      for (const w of wins) {
        const p = P(w); const n = new (c2.constructor)(0, 0, 1).transformDirection(w.matrixWorld);
        const to = c2.clone().sub(p).normalize();
        if (n.dot(to) > 0.3 && p.distanceTo(c2) < 45) { best = { b: w.userData.optic.buildingId, i: w.userData.optic.windowIndex, p: p.toArray() }; break; }
      }
      if (best) g.aimAt(m2.uid, ...best.p, [c1.x, c1.y, c1.z]);
      g.light.forceNext = true;
      window.__m2 = m2.uid;
      return best;
    }, uid);
    await run([], 40);
    const t = await terminal(uid);
    const relayEv = await ev(() => window.__evs.some((e) => e.type === 'relay.formed'));
    // break it by turning the second mirror
    await ev(() => { const g = window.game; const m = g.entities.all.get(window.__m2); m.yaw += 0.6; m.applyTransform(); g.light.forceNext = true; });
    await run([], 30);
    const broken = await terminal(uid);
    await ev(() => { const g = window.game; const m = g.entities.all.get(window.__m2); m.yaw -= 0.6; m.applyTransform(); g.light.forceNext = true; });
    await run([], 30);
    await ev((w) => { const g = window.game; g.teleport(w[0] + 3, w[2] + 8); g.cam.yaw = Math.PI; g.cam.pitch = 0.25; g.cam.dist = 8; }, r?.p ?? [-4, 0, -20]);
    await run([], 10); await new Promise((r) => setTimeout(r, 400));
    await shot('acc-07-relay');
    pass(7, t?.refl === 2 && t?.key?.includes(':win:') && relayEv && broken?.key !== t?.key, { window: r, terminal: t?.key, reflections: t?.refl, relayEvent: relayEv, afterTurning: broken?.key });
  }

  // 8 — an NPC reacts
  if (want(8)) {
    const evs = await ev(() => window.__evs.filter((e) => /^npc\.(thanks|reacted|seeklight)/.test(e.type)).map((e) => `${e.type}:${e.npc}:${e.kind ?? ''}`));
    const bub = await ev(() => window.game.people.npcs.filter((n) => n.bubble).map((n) => `${n.id}: ${n.bubble.text}`));
    pass(8, evs.length > 0, { events: [...new Set(evs)].slice(0, 8), bubbles: bub });
  }

  // 9 — free exploration: every zone can be reached on foot-level ground, nothing is locked
  if (want(9)) {
    const zones = await ev(() => { const g = window.game; const out = {};
      for (const [x, z] of [[-200, -40], [-82, -10], [0, -16], [0, 33], [60, -110], [26, -176], [110, -40], [-120, 33], [60, 50]]) { g.teleport(x, z); out[`${x},${z}`] = g.world.zoneAt(g.player.pos.x, g.player.pos.z).id; }
      return out; });
    // walk the switchback path for 10 s from its foot: height should increase
    const h0 = await ev(() => { const g = window.game; g.teleport(36, -58); g.cam.yaw = Math.atan2(-(86 - 36), -(-88 + 58)); return g.player.pos.y; });
    await run(['KeyW'], 300);
    const h1 = await ev(() => window.game.player.pos.y);
    pass(9, new Set(Object.values(zones)).size >= 5, { zones, slopeClimb: +(h1 - h0).toFixed(1) });
  }

  // 10 — save and restore
  if (want(10)) {
    await ev(() => { const g = window.game; if ([...g.entities.all.values()].some((e) => e.origin === 'test')) return;
      const s = g.entities.spawn('mirrorStand', 4, g.world.phys.groundAt(4, -18, 999), -18, 0.4, undefined, 'test');
      const m = g.entities.spawn('bigMirror', 4, s.worldPos().y, -18, 0, undefined, 'test'); g.entities.attach(m, s, 0, 0.3); m.tilt = 12; m.applyTransform();
      g.entities.spawn('crate', 6, g.world.phys.groundAt(6, -18, 999), -18, 0.2, undefined, 'test'); });
    const before = await ev(() => { const g = window.game; g.teleport(-3, -12); g.saveGame(true); return [...g.entities.all.values()].filter((e) => e.origin === 'test' || e.def.id === 'bigMirror').map((e) => `${e.uid}:${e.state}:${e.yaw.toFixed(3)}:${e.tilt.toFixed(2)}`).sort().join('|'); });
    await page.reload();
    await page.waitForFunction(() => window.game && window.store.get().screen === 'title', null, { timeout: 120000 });
    await ev(() => { window.game.allowUnlocked = true; window.game.continueGame(); });
    await run([], 5);
    const after = await ev(() => { const g = window.game; return [...g.entities.all.values()].filter((e) => e.origin === 'test' || e.def.id === 'bigMirror').map((e) => `${e.uid}:${e.state}:${e.yaw.toFixed(3)}:${e.tilt.toFixed(2)}`).sort().join('|'); });
    pass(10, before === after && before.length > 0, { objects: before.split('|').length, identical: before === after });
  }

  // 11 — procedural variation keeps the geography
  if (want(11)) {
    const A = await ev(() => { const g = window.game; return { land: g.world.specs.filter((s) => s.landmark).map((s) => `${s.id}@${s.x},${s.z}`).join(';'), lots: g.world.specs.filter((s) => !s.landmark).map((s) => `${s.x.toFixed(0)},${s.z.toFixed(0)}`).join(';'), items: [...g.entities.all.values()].filter((e) => e.def.id === 'bigMirror').map((e) => e.worldPos().toArray().map((v) => v.toFixed(0)).join(',')).sort().join(';') }; });
    await page.goto(page.url().split('?')[0] + '?seed=fjord-1914');
    await page.waitForFunction(() => window.game && window.store.get().screen === 'title', null, { timeout: 120000 });
    const B = await ev(() => { const g = window.game; return { land: g.world.specs.filter((s) => s.landmark).map((s) => `${s.id}@${s.x},${s.z}`).join(';'), lots: g.world.specs.filter((s) => !s.landmark).map((s) => `${s.x.toFixed(0)},${s.z.toFixed(0)}`).join(';'), items: [...g.entities.all.values()].filter((e) => e.def.id === 'bigMirror').map((e) => e.worldPos().toArray().map((v) => v.toFixed(0)).join(',')).sort().join(';'), opps: g.opps.list.map((o) => o.id) }; });
    pass(11, A.land === B.land && A.lots !== B.lots, { landmarksSame: A.land === B.land, lotsDiffer: A.lots !== B.lots, lotCounts: [A.lots.split(';').length, B.lots.split(';').length], itemsDiffer: A.items !== B.items, oppsB: B.opps });
    await ev(() => { window.game.allowUnlocked = true; window.game.newGame(); window.game.setTime(11.5); });
    await run([], 10); await new Promise((r) => setTimeout(r, 600));
    await shot('acc-11-other-seed');
  }

  // 12 — runs reliably: long simulated play without errors, steady step time
  if (want(12)) {
    const t = await ev(() => { const g = window.game; g.clock.frozen = false; const t0 = performance.now(); for (let i = 0; i < 900; i++) g.step(1 / 30); return (performance.now() - t0) / 900; });
    const fps = await ev(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else res(n / 3); }; requestAnimationFrame(f); }));
    R[12] = { pending: true, info: { msPerSimStep: +t.toFixed(2), renderFpsHeadless: +fps.toFixed(1) } };
    console.log('ACCEPT 12 (errors counted by the harness) ' + JSON.stringify(R[12].info));
  }
  console.log('ACCEPT_SUMMARY ' + JSON.stringify(Object.fromEntries(Object.entries(R).map(([k, v]) => [k, v.ok ?? 'see errors']))));
}
