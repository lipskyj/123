// Milestones 2-4: pick up a mirror, place it in the sun, rotate it, watch the beam move, mount it, relay.
export default async function ({ page, shot, ev, run }) {
  const log = (...a) => console.log('  >', ...a);
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(12.0); g.clock.frozen = true; window.__ev = []; g.bus.on('*', (e) => window.__ev.push(e)); });
  // find the nearest big mirror and walk up to it
  const m = await ev(() => { const g = window.game; const ms = [...g.entities.all.values()].filter((e) => e.def.id === 'bigMirror'); return ms.map((e) => ({ uid: e.uid, p: e.worldPos().toArray(), o: e.origin })); });
  log('mirrors in world:', JSON.stringify(m.map((x) => [x.uid, x.o, x.p.map((v) => v.toFixed(1))])));
  const target = m[0];
  await ev((t) => { const g = window.game; g.teleport(t.p[0] + 1.6, t.p[2] + 0.2); g.player.yaw = -Math.PI / 2; g.cam.yaw = Math.PI / 2 - 0.0; }, target);
  await run([], 20);
  const prompt = await ev(() => window.__ui = (window.game && document.querySelector('.prompt')?.textContent));
  log('prompt near mirror:', prompt);
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 3);
  const held = await ev(() => window.game.interaction.held?.uid);
  log('held after E:', held);
  await shot('10-holding-mirror');

  // go to the sun ledge, put the mirror down on the deck facing south (toward the town & sun)
  await ev(() => { const g = window.game; g.teleport(18, -179.5); g.player.yaw = 0; g.cam.yaw = Math.PI; g.cam.pitch = 0.35; });
  await run([], 30);
  const ghost = await ev(() => { const t = window.game.interaction.ghostTarget; return t && { pos: t.pos.toArray().map((v) => +v.toFixed(2)), valid: t.valid, host: t.host?.def.id }; });
  log('ghost target', JSON.stringify(ghost));
  await ev(() => window.game.input.simulate('KeyF'));
  await run([], 20);
  const st = await ev(() => { const g = window.game; const e = g.entities.all.get(g.__lastUid || [...g.entities.all.values()].find((x) => x.def.id === 'bigMirror' && x.movedByPlayer).uid); const r = g.light.result.mirrors.get(e.uid); return { uid: e.uid, state: e.state, pos: e.worldPos().toArray().map((v) => +v.toFixed(2)), reading: r && { lit: r.lit, facing: r.facing, inc: r.incidence?.toFixed(1), refl: r.reflection?.toFixed(1) }, segs: g.light.result.segments.length }; });
  log('placed mirror', JSON.stringify(st));
  const hitA = await ev((uid) => { const c = window.game.light.result.chains.find((c) => c.source === uid); return c; }, st.uid);
  log('beam terminal A:', JSON.stringify(hitA));
  await ev(() => { const g = window.game; g.cam.yaw = 0.25; g.cam.pitch = 0.3; g.cam.dist = 6; });
  await run([], 20);
  await shot('11-mirror-on-ledge');

  // adjust: E to enter, hold D for 1.5 s, check the patch moved
  await ev((uid) => { const g = window.game; const p = g.entities.all.get(uid).worldPos(); g.teleport(p.x - 0.3, p.z - 1.6); g.player.yaw = 0; g.cam.yaw = Math.PI; g.cam.pitch = 0.3; }, st.uid);
  await run([], 10);
  const fp = await ev(() => { const f = window.game.interaction.focus; return f && (f.kind === 'entity' ? f.e.uid : f.kind); });
  log('focus before adjust:', fp);
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 2);
  const adj = await ev(() => !!window.game.interaction.adjusting);
  const p0 = await ev((uid) => { const g = window.game; const k = g.light.result.chains.find((c) => c.source === uid)?.terminalKey; const r = k && g.light.result.receipts.get(k); return r ? r.point.toArray() : null; }, st.uid);
  await run(['KeyD'], 45);
  const p1 = await ev((uid) => { const g = window.game; const k = g.light.result.chains.find((c) => c.source === uid)?.terminalKey; const r = k && g.light.result.receipts.get(k); return r ? r.point.toArray() : null; }, st.uid);
  log('adjusting:', adj, 'patch moved from', p0?.map((v) => v.toFixed(1)), 'to', p1?.map((v) => v.toFixed(1)));
  const ui = await ev(() => document.querySelector('.adjust')?.textContent);
  log('adjust panel:', ui);
  await run(['KeyS'], 30);
  await shot('12-adjusting');
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 3);

  // mount it on a stand (construction): pick it up with G, walk to a stand, E attaches
  const stands = await ev(() => [...window.game.entities.all.values()].filter((e) => e.def.id === 'mirrorStand').map((e) => ({ uid: e.uid, p: e.worldPos().toArray(), o: e.origin })));
  log('stands:', JSON.stringify(stands.map((s) => [s.uid, s.o, s.p.map((v) => v.toFixed(1))])));
  const ls = stands.find((s) => s.o === 'ledge');
  await ev(() => window.game.input.simulate('KeyG'));
  await run([], 3);
  log('held before going to stand:', await ev(() => window.game.interaction.held?.uid));
  await ev((s) => { const g = window.game; g.teleport(s.p[0], s.p[2] - 1.6); g.player.yaw = 0; g.cam.yaw = Math.PI; g.cam.pitch = 0.3; }, ls);
  await run([], 12);
  const pr = await ev(() => document.querySelector('.prompt')?.textContent);
  log('prompt at stand:', pr);
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 10);
  const att = await ev((uid) => { const e = window.game.entities.all.get(uid); return { state: e.state, host: e.host?.def.id, range: e.tiltRange }; }, st.uid);
  log('after attach:', JSON.stringify(att));
  // aim the mounted mirror with the keys and look at it from the town side
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 2);
  await run(['KeyW'], 20);
  await run(['KeyA'], 25);
  const reading = await ev((uid) => { const g = window.game; const m = g.light.result.mirrors.get(uid); const c = g.light.result.chains.find((c) => c.source === uid); return { m: m && { lit: m.lit, inc: m.incidence.toFixed(2), refl: m.reflection.toFixed(2) }, c }; }, st.uid);
  log('mounted + aimed:', JSON.stringify(reading));
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 3);
  const evs = await ev(() => window.__ev.map((e) => e.type));
  log('events so far:', JSON.stringify([...new Set(evs)]));
}
