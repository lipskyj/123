import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import { Game } from './game/Game';
import { store } from './game/store';
import './ui/style.css';

const canvas = document.getElementById('game') as HTMLCanvasElement;
createRoot(document.getElementById('ui')!).render(<App />);

// Let the loading screen paint before the (synchronous) world build.
setTimeout(() => {
  const params = new URLSearchParams(location.search);
  const seed = params.get('seed') || undefined;
  import('./config/world').then(({ DEFAULT_WORLD, withSeed }) => {
    const cfg = seed ? withSeed(seed) : DEFAULT_WORLD;
    const t0 = performance.now();
    const game = new Game(canvas, cfg);
    (window as any).game = game;
    (window as any).store = store;
    game.start();
    let hasSave = false, auto: string | null = null;
    try { hasSave = !!localStorage.getItem('rjukan.save'); } catch { /* storage blocked */ }
    try { auto = sessionStorage.getItem('rjukan.autostart'); sessionStorage.removeItem('rjukan.autostart'); } catch { /* storage blocked */ }
    store.set({ screen: 'title', hasSave });
    if (auto === 'continue') game.continueGame(); else if (auto === 'new') game.newGame();
    console.info(`[rjukan] world built in ${Math.round(performance.now() - t0)} ms (seed ${cfg.seed})`);
  });
}, 30);
