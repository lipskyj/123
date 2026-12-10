import { execSync } from 'node:child_process';
const rss = () => execSync("ps -eo rss,args --sort=-rss | grep -m1 'type=renderer' | awk '{print int($1/1024)}'").toString().trim();
export default async function ({ ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.clock.frozen = true; });
  await new Promise((r) => setTimeout(r, 3000));
  console.log('RSS start', rss());
  await ev(() => { for (let i = 0; i < 30; i++) window.game.r.updateEnvironment(); });
  await new Promise((r) => setTimeout(r, 2000));
  console.log('RSS after 30 env updates', rss());
  await ev(() => { for (let i = 0; i < 30; i++) window.game.r.updateEnvironment(); });
  await new Promise((r) => setTimeout(r, 2000));
  console.log('RSS after 60 env updates', rss());
  await run([], 600);
  console.log('RSS after 600 steps (frozen clock)', rss());
  await run([], 600);
  console.log('RSS after 1200 steps', rss());
  await new Promise((r) => setTimeout(r, 15000));
  console.log('RSS after 15 s of rendering', rss());
}
