// A quiet way back to the shelf, shown only while a game is on its opening screen. data-on: what the opening screen looks like. data-side: the free corner.
{
  const me = document.currentScript, on = me.dataset.on, a = document.createElement('a'), en = () => document.documentElement.lang === 'en', es = () => document.documentElement.lang === 'es';
  a.href = '../'; a.id = 'to-shelf'; a.hidden = true;
  a.style.cssText = `position:fixed;z-index:50;top:calc(12px + env(safe-area-inset-top,0px));${me.dataset.side}:14px;min-height:44px;display:inline-flex;align-items:center;padding:0 16px;border-radius:22px;background:rgba(10,14,22,.62);color:#fff;font:700 16px/1.2 Heebo,Heb,"Source Sans 3",Arial,sans-serif;text-decoration:none`;
  const see = () => { const e = on ? document.querySelector(on) : null, r = e && !e.closest('[hidden]') && e.getClientRects()[0]; const show = !!r && r.width > 0 && getComputedStyle(e).visibility !== 'hidden'; if (a.hidden === show) { a.hidden = !show; a.style.display = show ? 'inline-flex' : 'none'; } a.textContent = en() ? 'All games' : es() ? 'Todos los juegos' : 'כל המשחקים'; };
  a.style.display = 'none'; const go = () => { document.body.append(a); see(); setInterval(see, 700); }; document.body ? go() : addEventListener('DOMContentLoaded', go);
}
