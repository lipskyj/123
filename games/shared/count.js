// Counts visits and playing time for the maker's stats page, with no names, and says so on the opening screen.
// data-page: the game's id. data-title: its name on the stats page. data-on: what the opening screen looks like. data-side: the free corner.
// Your own computer: open a game once with ?nostats=1 (undo: ?nostats=0).
import { Track } from './stats.js';
const URL = 'https://script.google.com/macros/s/AKfycbxNyTtEvXNVNfS1FF7OuPQkD-MQgOw7oIq7OJCxPBmU8Z70o1qEeGvKNprXVzXYqt0Z6w/exec';
const { page, title, on, side } = document.querySelector('script[data-page]').dataset, S = Track({ url: URL, page, title });
if (S.auto) {
  const p = document.createElement('p'), SAY = { he: 'נספרים כאן כניסות וזמן משחק, בלי שמות', en: 'Visits and playing time are counted here, without names', es: 'Aquí se cuentan visitas y tiempo de juego, sin nombres' };
  p.id = 'count-note'; p.style.cssText = `position:fixed;z-index:50;top:calc(60px + env(safe-area-inset-top,0px));${side}:14px;max-width:190px;margin:0;padding:4px 10px;border-radius:10px;background:rgba(10,14,22,.62);color:#fff;font:400 13px/1.35 Heebo,Heb,"Source Sans 3",Arial,sans-serif;text-align:start;pointer-events:none;display:none`;
  const see = () => { const e = document.querySelector(on), r = e && !e.closest('[hidden]') && e.getClientRects()[0], l = document.documentElement.lang; p.style.display = r && r.width > 0 && getComputedStyle(e).visibility !== 'hidden' ? 'block' : 'none'; p.textContent = SAY[l] || SAY.he; p.dir = SAY[l] && l !== 'he' ? 'ltr' : 'rtl'; };
  document.body.append(p); see(); setInterval(see, 700);
}
