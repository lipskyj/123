import { execSync } from 'node:child_process';
const rss = () => +execSync("ps -eo rss,args --sort=-rss | grep -m1 'type=renderer' | awk '{print int($1/1024)}'").toString().trim();
export default async function ({ page, ev, run }) {
  const cdp = await page.context().newCDPSession(page);
  const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage'); return Math.round(h.usedSize / 1e6); };
  await ev(() => { const g = window.game; g.allowUnlocked = true; g.newGame(); g.clock.frozen = true; g.r.updateEnvironment = () => {}; });
  for (let i = 0; i < 4; i++) { await run([], 300); console.log('STEP', i, 'heapMB', await heap(), 'rss', rss()); }
  await ev(() => { window.game.testHold = true; });
  for (let i = 0; i < 3; i++) { await new Promise((r) => setTimeout(r, 4000)); console.log('IDLE-NO-RENDER', i, 'heapMB', await heap(), 'rss', rss()); }
  await ev(() => { window.game.testHold = false; });
  for (let i = 0; i < 3; i++) { await new Promise((r) => setTimeout(r, 4000)); console.log('RENDER', i, 'heapMB', await heap(), 'rss', rss()); }
}
