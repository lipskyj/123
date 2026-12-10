// Automated browser playtest: launches the dev server build in headless Chromium,
// drives the game through window.game, collects console errors and screenshots.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const OUT = process.env.OUT || 'playtest-out';
fs.mkdirSync(OUT, { recursive: true });
const PORT = 5199;
const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
await new Promise((res) => { server.stdout.on('data', (d) => { if (String(d).includes('Local')) res(); }); setTimeout(res, 8000); });

const scenario = process.argv[2] || 'm1';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); if (m.type() === 'info' || m.type() === 'log') console.log('[page]', m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
const url = `http://localhost:${PORT}/?${process.env.QS || ''}`;
await page.goto(url);
await page.waitForFunction(() => window.game && document.querySelector('.title h1'), null, { timeout: 120000 });

const shot = async (name) => { await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))); await page.screenshot({ path: `${OUT}/${name}.png`, timeout: 120000 }); console.log('shot', name); };
const ev = (fn, arg) => page.evaluate(fn, arg);
// Deterministic stepping helper: run N fixed steps with given keys held.
let cdp = null;
const gc = async () => { try { cdp ??= await page.context().newCDPSession(page); await cdp.send('HeapProfiler.collectGarbage'); } catch { cdp = null; } };
const run = async (keys, steps, dt = 1 / 30) => { for (let done = 0; done < steps; done += 300) { await runChunk(keys, Math.min(300, steps - done), dt); await gc(); } };
const runChunk = (keys, steps, dt) => ev(({ keys, steps, dt }) => {
  const g = window.game; keys.forEach((k) => g.input.keys.add(k));
  g.testHold = true;
  try { for (let i = 0; i < steps; i++) g.step(dt); } finally { g.testHold = false; }
  keys.forEach((k) => g.input.keys.delete(k));
}, { keys, steps, dt });

const mod = await import(`./scenarios/${scenario}.mjs`);
try {
  await mod.default({ page, shot, ev, run, OUT });
} catch (e) {
  errors.push('SCENARIO FAILED: ' + (e.stack || e));
}
console.log('console errors:', errors.length);
errors.slice(0, 20).forEach((e) => console.log('  ERR', e));
await browser.close();
server.kill();
process.exit(errors.length ? 1 : 0);
