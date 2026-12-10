import { execSync } from 'node:child_process';
const rss = () => +execSync("ps -eo rss,args --sort=-rss | grep -m1 'type=renderer' | awk '{print int($1/1024)}'").toString().trim();
export default async function ({ ev, run }) {
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.clock.frozen = true; g.r.updateEnvironment = () => {}; });
  const measure = async (label) => { const a = rss(); await run([], 300); const b = rss(); console.log('LEAK', label, a, '->', b, 'delta', b - a); };
  await measure('all');
  await ev(() => { window.game.atmosphere.update = () => {}; });
  await measure('no-atmosphere');
  await ev(() => { const g = window.game; g.light.update = () => {}; });
  await measure('no-light');
  await ev(() => { const g = window.game; g.people.update = () => {}; });
  await measure('no-people');
  await ev(() => { const g = window.game; g.updateSun = () => {}; });
  await measure('no-sun');
}
