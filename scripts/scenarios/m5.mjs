// Milestone 5: living town. Routines, collision-free walking, dialogue, gifts, light reactions.
export default async function ({ shot, ev, run }) {
  const log = (k, v) => console.log(k, JSON.stringify(v));
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.setTime(10.6);
    window.__evs = []; g.bus.on('*', (e) => { if (/^npc\.|building\.|light\.lit|beam\./.test(e.type)) window.__evs.push({ type: e.type, npc: e.npc, kind: e.kind, key: e.key, text: e.text }); }); });
  const snap = () => ev(() => window.game.people.npcs.map((n) => ({ id: n.id, vis: n.visible, act: n.act, x: +n.pos.x.toFixed(1), z: +n.pos.z.toFixed(1), path: n.path.length })));
  const s0 = await snap();
  log('NPCS_START', s0);
  await run([], 900); // 30 s
  const s1 = await snap();
  log('NPCS_30S', s1);
  // nobody inside a building footprint
  log('INSIDE_WALLS', await ev(() => { const g = window.game; return g.people.npcs.filter((n) => n.visible && g.world.phys.near(n.pos.x, n.pos.z, 1).some((c) => c.owner && g.world.buildings.has(c.owner) && g.world.phys.contains2D(c, n.pos.x, n.pos.z, -0.05))).map((n) => n.id); }));

  // routine: Gunnar walks to the power station after 11:12
  await ev(() => { window.game.clock.hours = 11.25; });
  await run([], 30 * 60, 1 / 30);
  log('GUNNAR_60S', await ev(() => { const n = window.game.people.byId('gunnar'); return { x: n.pos.x, z: n.pos.z, path: n.path.length, goal: n.goal }; }));

  // dialogue with Sigrid
  await ev(() => { const g = window.game; g.setTime(10.8); const n = g.people.byId('sigrid'); g.teleport(n.pos.x + 1.6, n.pos.z + 0.4); g.cam.yaw = Math.PI / 2; });
  await run([], 20);
  const focus = await ev(() => { const f = window.game.interaction.focus; return f ? { kind: f.kind, id: f.id } : null; });
  log('FOCUS', focus);
  await ev(() => window.game.input.simulate('KeyE'));
  await run([], 2);
  log('DIALOGUE', await ev(() => window.store?.get?.().dialogue ?? null));
  const d = await ev(() => { const g = window.game; const out = []; for (const id of ['need', 'hint', 'hint', 'hint']) { g.dialogueChoose(id); out.push(document.querySelector('.dialogue p')?.textContent ?? ''); } return out; });
  await new Promise((r) => setTimeout(r, 300));
  log('DIALOGUE_LINES', d);
  log('DIALOGUE_DOM', await ev(() => document.querySelector('.dialogue')?.textContent?.slice(0, 300)));
  await shot('m5-01-dialogue');
  await ev(() => window.game.dialogueChoose('bye'));

  // gift: hand mirror to Kari
  await ev(() => { const g = window.game; const n = g.people.byId('kari'); g.teleport(n.pos.x + 1.3, n.pos.z); g.give('handMirror'); });
  await run([], 10);
  await ev(() => { const g = window.game; const n = g.people.byId('kari'); n.override = { x: n.pos.x, z: n.pos.z, until: g.elapsed + 30, act: 'idle', why: 'test' }; g.teleport(n.pos.x + 1.3, n.pos.z); });
  await run([], 10);
  log('FOCUS_KARI', await ev(() => { const f = window.game.interaction.focus; return f ? { kind: f.kind, id: f.id } : null; }));
  await ev(() => window.game.input.simulate('KeyG'));
  await run([], 30);
  log('KARI_HELD', await ev(() => { const g = window.game; const n = g.people.byId('kari'); return { held: n.held?.def.id ?? null, playerHeld: g.interaction.held?.def.id ?? null, bubble: n.bubble?.text }; }));
  await ev(() => { const g = window.game; const n = g.people.byId('kari'); g.cam.yaw = -Math.PI / 2; g.cam.dist = 4; });
  await run([], 10);
  await new Promise((r) => setTimeout(r, 400));
  await shot('m5-02-kari-gift');

  // light reactions: the ledge mirror lights a window of some building that has a resident
  const win = await ev(() => {
    const g = window.game; g.setTime(12.1); g.clock.frozen = true;
    const s = [...g.entities.all.values()].find((e) => e.def.id === 'mirrorStand' && e.origin === 'ledge');
    const m = [...g.entities.all.values()].find((e) => e.def.id === 'bigMirror' && e.origin === 'ledge');
    g.entities.attach(m, s, 0, 0); window.__m = m;
    const homes = new Set(g.people.npcs.map((n) => n.def.home));
    const wins = g.world.staticOptical.filter((o) => o.userData.optic?.windowIndex !== undefined && homes.has(o.userData.optic.buildingId));
    return wins.map((w) => { const p = new w.constructor().position; w.getWorldPosition(p); return { b: w.userData.optic.buildingId, i: w.userData.optic.windowIndex, p: [p.x, p.y, p.z] }; });
  });
  let hitWin = null;
  for (const w of win) {
    await ev((w) => { window.game.aimAt(window.__m.uid, ...w.p); window.game.light.forceNext = true; }, w);
    await run([], 4);
    const k = await ev(() => window.game.light.result.chains[0]?.terminalKey);
    if (k === `bld:${w.b}:win:${w.i}`) { hitWin = w; break; }
  }
  log('WINDOW_HIT', hitWin);
  await ev(() => { window.__evs.length = 0; });
  await run([], 120);
  log('REACT_EVENTS', await ev(() => window.__evs.filter((e) => e.type !== 'light.lit')));

  // light on a person: aim the ledge mirror at Kari
  await ev(() => { const g = window.game; const n = g.people.byId('kari'); n.override = { x: n.pos.x, z: n.pos.z, until: g.elapsed + 60, act: 'idle', why: 'test' }; window.__evs.length = 0;
    g.aimAt(window.__m.uid, n.pos.x, n.pos.y + 1.0, n.pos.z); g.light.forceNext = true; });
  await run([], 60);
  log('KARI_LIT', await ev(() => ({ key: window.game.light.result.chains[0]?.terminalKey, evs: window.__evs })));

  // seek light: a sunlit patch on the snow in the square attracts people
  await ev(() => { const g = window.game; const n = g.people.byId('kari'); n.override = null; window.__evs.length = 0;
    g.aimAt(window.__m.uid, -2, g.world.heightAt(-2, -20), -20); g.light.forceNext = true; });
  await run([], 30);
  log('PATCH_KEY', await ev(() => window.game.light.result.chains[0]?.terminalKey));
  await run([], 30 * 12);
  log('SEEK', await ev(() => ({ evs: window.__evs.filter((e) => e.type === 'npc.seeklight' || e.type === 'npc.reacted' || e.type === 'beam.blocked'), kari: (() => { const n = window.game.people.byId('kari'); return { x: n.pos.x, z: n.pos.z }; })() })));
  await ev(() => { const g = window.game; g.teleport(-2, -8); g.cam.yaw = Math.PI; g.cam.pitch = 0.25; g.cam.dist = 7; });
  await run([], 20);
  await new Promise((r) => setTimeout(r, 400));
  await shot('m5-03-seek-light');
}
