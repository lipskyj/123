export default async function ({ page, shot, ev, run }) {
  await shot('01-title');
  await ev(() => { window.game.allowUnlocked = true; window.game.newGame(); });
  await run([], 30);
  await shot('02-start');
  const p0 = await ev(() => window.game.player.pos.toArray());
  await run(['KeyW'], 60);
  const p1 = await ev(() => window.game.player.pos.toArray());
  console.log('walk W 2s:', p0.map(v=>v.toFixed(2)), '->', p1.map(v=>v.toFixed(2)));
  await run(['KeyW', 'ShiftLeft'], 60);
  const p2 = await ev(() => window.game.player.pos.toArray());
  console.log('run 2s ->', p2.map(v=>v.toFixed(2)));
  // jump
  await ev(() => window.game.input.simulate('Space'));
  await run([], 8);
  const pj = await ev(() => [window.game.player.pos.y, window.game.player.grounded]);
  console.log('jump mid-air y/grounded', pj);
  await run([], 40);
  // collide with cafe: walk north from square into the cafe wall
  await ev(() => window.game.teleport(6, -28));
  await run(['KeyW'], 120);
  const pc = await ev(() => window.game.player.pos.toArray());
  console.log('after walking into cafe (front wall z≈-35.5):', pc.map(v=>v.toFixed(2)));
  await shot('03-cafe');
  // ledge view
  await ev(() => { window.game.teleport(20, -178); window.game.cam.yaw = Math.PI; window.game.cam.pitch = 0.15; });
  await run([], 30);
  await shot('04-ledge');
  await ev(() => { window.game.cam.yaw = 0.2; window.game.cam.pitch = 0.05; window.game.cam.dist = 7; });
  await run([], 30);
  await shot('05-ledge-to-town');
}
