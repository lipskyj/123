// People speak with their hands. A few drawn frames of the same person, in the same room, laid exactly over the still.
// Rest = the still itself. While someone speaks: the movement goes out, waits a little, and comes back.
const ROOM = [.13, .22, .49, .95, 59, 2.9], DOOR = [.32, .20, .57, .95, 47, 3.8], WHO = { shul: ROOM, office: ROOM, sport: ROOM, club: ROOM, ar1: ROOM, ar2: ROOM, ar3: ROOM, au1: ROOM, au2: ROOM, au3: ROOM, ca1: ROOM, ca2: ROOM, ca3: ROOM, door: DOOR, ar4: DOOR, au4: DOOR, ca4: DOOR };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, W = 1200, H = 750, COL = 8;
let cv, cx, mask, tmp, sheet, cur, t = 0, on = false, last = 0, raf = 0, shown = -1;
function edge(w, h) { mask = document.createElement('canvas'); mask.width = w; mask.height = h; const m = mask.getContext('2d'), f = 26; m.fillStyle = '#000'; m.fillRect(0, 0, w, h); m.globalCompositeOperation = 'destination-in'; for (const [x0, y0, x1, y1] of [[0, 0, w, 0], [0, 0, 0, h]]) { const g = m.createLinearGradient(x0, y0, x1, y1), k = f / (w * (x1 > 0) + h * (y1 > 0)); g.addColorStop(0, 'transparent'); g.addColorStop(k, '#000'); g.addColorStop(1 - k * (y1 > 0 ? 1.5 : 1), '#000'); g.addColorStop(1, 'transparent'); m.fillStyle = g; m.fillRect(0, 0, w, h); } }
function draw(p) { // p: 0 the still, 1 the far end of the movement
  const B = WHO[cur], n = B[4], w = sheet.width / COL, h = sheet.height / Math.ceil(n / COL), i = Math.round(p * (n - 1)); if (i === shown) return; shown = i;
  const c = tmp.getContext('2d'), put = j => { c.drawImage(sheet, j % COL * w, Math.floor(j / COL) * h, w, h, 0, 0, w, h); }; c.globalCompositeOperation = 'source-over'; put(i); c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0);
  cx.clearRect(0, 0, W, H); cx.drawImage(tmp, B[0] * W, (1 - B[3]) * H, w, h);
}
function step(now) {
  raf = 0; if (!sheet || document.hidden) return; const D = WHO[cur][5], dt = Math.min(.1, (now - last) / 1000); last = now; const all = D * 2 + 3.2; let p;
  if (on) t = (t + dt) % all; else if (t > D + .5) t = Math.min(all, t + dt); else if (t > 0) t = Math.max(0, t - dt); if (!on && t >= D * 2 + .5) t = 0;
  p = t < D ? t / D : t < D + .5 ? 1 : t < D * 2 + .5 ? 1 - (t - D - .5) / D : 0; const s = Math.max(0, Math.min(1, p)), e = .12; draw(s < e ? s * s / (2 * e) / (1 - e) : s > 1 - e ? 1 - (1 - s) ** 2 / (2 * e) / (1 - e) : (s - e / 2) / (1 - e));
  if (on || t > 0) raf = requestAnimationFrame(step);
}
const run = () => { if (!raf && sheet && !calm) { last = performance.now(); raf = requestAnimationFrame(step); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden && (on || t > 0)) run(); });
addEventListener('resize', () => { const i = cur && document.getElementById('t_' + cur); if (i && cv) cv.style.objectPosition = getComputedStyle(i).objectPosition; });
export const act = window.__act = {
  show(k, img) {
    if (k === cur) return; cur = null; sheet = null; t = 0; on = false; shown = -1; if (cv) { const o = cv; o.classList.remove('on'); setTimeout(() => o.remove(), 1500); cv = null; }
    if (!WHO[k] || calm) return; cur = k; const s = new Image(); s.src = `g_${k}.webp`;
    s.decode().then(() => { if (cur !== k) return; sheet = s; const B = WHO[k], w = s.width / COL, h = s.height / Math.ceil(B[4] / COL); edge(w, h); tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.setAttribute('aria-hidden', 'true'); cx = cv.getContext('2d'); cv.style.objectPosition = getComputedStyle(img).objectPosition; cv.style.transform = getComputedStyle(img).transform; img.after(cv); draw(0); void cv.offsetWidth; cv.style.transform = ''; cv.classList.add('on'); if (on) run(); }).catch(() => {});
  },
  speak() { on = true; run(); }, rest() { on = false; run(); }, get state() { return { cur, on, t, ready: !!sheet }; }
};
