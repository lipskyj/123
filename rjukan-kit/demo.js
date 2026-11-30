import { createKit } from './src/index.js';

const load = (f) => fetch('data/' + f).then((r) => r.json());
const [entities, tags, factors, events] = await Promise.all(['entities.json', 'tags.json', 'factors.json', 'events.json'].map(load));
const data = { entities, tags, factors, events };
let kit = createKit(data, { day: 20 });

const $ = (id) => document.getElementById(id);
const cv = $('cv'), g = cv.getContext('2d');
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const VW = 800, VH = 360;
const X = (x) => (x / VW) * cv.width, Y = (y) => cv.height - (y / VH) * cv.height;
const fmt = (h) => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return `${String(hh).padStart(2, '0')}:${String(mm % 60).padStart(2, '0')}`; };

const AIM = { square: { x: 430, y: 41 }, snowman: { x: 398, y: 55 }, rink: { x: 335, y: 41 } };
let playing = false, last = performance.now();

function syncInputs() {
  $('hour').value = kit.W.hour; $('hourV').textContent = `${fmt(kit.W.hour)} · sun ${Math.max(0, kit.W.alt).toFixed(1)}°`;
  $('tilt').value = kit.W.mirrors[0].normalDeg; $('tiltV').textContent = kit.W.mirrors[0].normalDeg.toFixed(1) + '°';
  const cart = kit.W.things.find((t) => t.size); $('cart').classList.toggle('on', cart.running); $('cart').textContent = cart.running ? 'Cart moving' : 'Cart stopped';
  $('play').classList.toggle('on', playing);
}
$('hour').addEventListener('input', (e) => { kit.setHour(+e.target.value, 'player'); syncInputs(); });
$('tilt').addEventListener('input', (e) => { kit.setMirrorDeg('mirrorA', +e.target.value, 'player'); syncInputs(); });
$('tilt').addEventListener('change', () => kit.commitAttempt());
$('hour').addEventListener('change', () => kit.commitAttempt());
document.querySelectorAll('[data-aim]').forEach((b) => b.addEventListener('click', () => { kit.setMirrorDeg('mirrorA', kit.normalToHit('mirrorA', AIM[b.dataset.aim]), 'shown'); kit.commitAttempt(); syncInputs(); }));
$('cart').addEventListener('click', () => { const c = kit.W.things.find((t) => t.size); kit.setCart(!c.running); syncInputs(); });
$('play').addEventListener('click', () => { playing = !playing; syncInputs(); });
$('newday').addEventListener('click', () => { kit.newDay(); syncInputs(); });

function renderLog() {
  const items = kit.bus.log.slice(-60).reverse().map((e) => {
    const who = e.to ?? e.target ?? e.who ?? e.by ?? e.mirror ?? '';
    const ev = (e.evidence || []).map((x) => `<span class="chip">${x}</span>`).join('');
    return `<li><time>${fmt(e.hour)}</time><span><code>${e.code.replace('EVT_', '')}</code> ${who}${e.from !== undefined ? ` <span class="cause">from ${e.from}</span>` : ''}${e.cause ? ` <span class="cause">· ${e.cause}</span>` : ''}${ev}</span></li>`;
  });
  $('log').innerHTML = items.join('') || '<li><time></time><span class="cause">Turn the mirror or the hour.</span></li>';
}
function renderState() {
  const th = (id) => kit.W.things.find((t) => t.id === id);
  const cat = kit.W.creatures.find((c) => c.id === 'cat');
  const b = kit.light.beams[0];
  const rows = [
    ['Mirror', b.receives ? (b.facing ? 'in the sun' : 'faces away from the sun') : 'in the mountain\'s shadow'],
    ['Light lands on', b.hits.length ? b.hits.map((h) => h.id).join(' → ') : 'nothing'],
    ['Cat', cat.machine.state],
    ...kit.W.creatures.filter((c) => c.mechanism === 'utility').map((c) => [`${c.id} (warmth ${c.traits.warmth})`, c.action]),
    ['Snowman', `${Math.round(th('snowman').ice * 100)}% ice${th('snowman').melting && !th('snowman').melted ? ', melting' : ''}`],
    ['Ice rink', `${Math.round(th('rink').ice * 100)}% ice${th('rink').melting && !th('rink').melted ? ', melting' : ''}`],
    ['Neighbour', (th('neighbour').dazzledUntil || 0) > kit.W.t ? 'dazzled, covering her eyes' : 'at the window'],
    ['Attempts logged', `${kit.W.attempts.length} (${kit.W.attempts.filter((a) => a.help === 'alone').length} alone, ${kit.W.attempts.filter((a) => a.help === 'shown').length} shown)`],
  ];
  $('state').innerHTML = rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
}

function draw() {
  const W = kit.W, L = kit.light, sun = css('--sun');
  const sky = g.createLinearGradient(0, 0, 0, cv.height); sky.addColorStop(0, css('--sky-top')); sky.addColorStop(1, css('--sky-low'));
  g.fillStyle = sky; g.fillRect(0, 0, cv.width, cv.height);
  // sun direction marker (top left): rays travel from upper left
  // the sun, placed back along its own rays from the mirror: it drops behind the south ridge when it is too low
  if (W.alt > -1) { const m0 = W.mirrors[0], a = (W.alt * Math.PI) / 180, k = 640; g.fillStyle = sun; g.beginPath(); g.arc(X(m0.pos.x - Math.cos(a) * k), Y(m0.pos.y + Math.sin(a) * k), 13, 0, 7); g.fill(); }
  // terrain
  const pl = entities.terrain.polyline; g.beginPath(); g.moveTo(X(pl[0][0]), Y(0)); pl.forEach(([x, y]) => g.lineTo(X(x), Y(y))); g.lineTo(X(VW), Y(0)); g.closePath();
  g.fillStyle = css('--rock'); g.fill(); g.strokeStyle = css('--snow'); g.lineWidth = 3; g.beginPath(); pl.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.stroke();
  const th = (id) => W.things.find((t) => t.id === id);
  // square, rink
  const seg = (t, col, w = 5) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(X(t.segment[0][0]), Y(t.segment[0][1])); g.lineTo(X(t.segment[1][0]), Y(t.segment[1][1])); g.stroke(); };
  seg(th('square'), (L.lit.get('square') || 0) > 0 ? sun : '#c9b48a', 6);
  const rk = th('rink'); g.globalAlpha = 0.35 + 0.65 * rk.ice; seg(rk, '#8fd0f2', 6); g.globalAlpha = 1;
  // house + window
  const hb = th('house').box; g.fillStyle = '#8b2f2a'; g.fillRect(X(hb[0][0]), Y(hb[1][1]), X(hb[1][0]) - X(hb[0][0]), Y(hb[0][1]) - Y(hb[1][1]));
  g.fillStyle = '#4b2a20'; g.beginPath(); g.moveTo(X(hb[0][0] - 4), Y(hb[1][1])); g.lineTo(X((hb[0][0] + hb[1][0]) / 2), Y(hb[1][1] + 22)); g.lineTo(X(hb[1][0] + 4), Y(hb[1][1])); g.fill();
  const nb = th('neighbour'); const dazzled = (nb.dazzledUntil || 0) > W.t; seg(nb, dazzled ? '#fff27a' : '#e9e2c8', 6);
  if (dazzled) { g.fillStyle = css('--ink'); g.font = `${Math.round(cv.width / 60)}px system-ui`; g.fillText('“Ow, my eyes!”', X(225), Y(118)); }
  // snowman
  const sm = th('snowman'), sx = (sm.box[0][0] + sm.box[1][0]) / 2, k = 0.35 + 0.65 * sm.ice;
  g.fillStyle = css('--snow'); g.strokeStyle = css('--muted'); g.lineWidth = 1;
  g.beginPath(); g.arc(X(sx), Y(41 + 7 * k), (X(7) - X(0)) * k, 0, 7); g.fill(); g.stroke();
  if (sm.ice > 0.25) { g.beginPath(); g.arc(X(sx), Y(41 + 17 * k), (X(5) - X(0)) * k, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e07a2c'; g.fillRect(X(sx + 4 * k), Y(41 + 17 * k), (X(4) - X(0)) * sm.ice, 3); }
  // cart
  const c = W.things.find((t) => t.size); g.fillStyle = '#7a4a24'; g.fillRect(X(c.x - c.size[0] / 2), Y(41 + c.size[1]), X(c.size[0]) - X(0), Y(41) - Y(41 + c.size[1]));
  g.fillStyle = '#2b2b2b'; [-8, 8].forEach((o) => { g.beginPath(); g.arc(X(c.x + o), Y(41), 5, 0, 7); g.fill(); });
  // mirror
  const m = W.mirrors[0]; const n = m.normal, t = { x: -n.y, y: n.x };
  g.strokeStyle = '#555'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(m.pos.x), Y(m.pos.y)); g.lineTo(X(m.pos.x + 4), Y(m.pos.y - 22)); g.stroke();
  g.strokeStyle = '#d9ecff'; g.lineWidth = 6; g.beginPath(); g.moveTo(X(m.pos.x - t.x * 14), Y(m.pos.y - t.y * 14)); g.lineTo(X(m.pos.x + t.x * 14), Y(m.pos.y + t.y * 14)); g.stroke();
  // incoming sunlight to the mirror, and the beam
  const b = L.beams[0];
  if (b.receives && b.facing) {
    const d = { x: Math.cos((-W.alt * Math.PI) / 180), y: Math.sin((-W.alt * Math.PI) / 180) };
    g.strokeStyle = sun; g.globalAlpha = 0.45; g.lineWidth = 2; g.setLineDash([6, 6]); g.beginPath(); g.moveTo(X(m.pos.x - d.x * 600), Y(m.pos.y - d.y * 600)); g.lineTo(X(m.pos.x), Y(m.pos.y)); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
    g.strokeStyle = sun; g.lineWidth = 3; g.beginPath(); b.path.forEach((p, i) => (i ? g.lineTo(X(p.x), Y(p.y)) : g.moveTo(X(p.x), Y(p.y)))); g.stroke();
    b.hits.forEach((h) => { if (!h.pt) return; const r = g.createRadialGradient(X(h.pt.x), Y(h.pt.y), 0, X(h.pt.x), Y(h.pt.y), 22); r.addColorStop(0, 'rgba(255,230,140,.9)'); r.addColorStop(1, 'rgba(255,230,140,0)'); g.fillStyle = r; g.beginPath(); g.arc(X(h.pt.x), Y(h.pt.y), 22, 0, 7); g.fill(); });
  }
  // creatures
  for (const cr of W.creatures) {
    if (cr.kind === 'cat') {
      g.fillStyle = '#6f7580'; g.beginPath(); g.ellipse(X(cr.x), Y(45), 9, 5, 0, 0, 7); g.fill();
      g.beginPath(); g.arc(X(cr.x + 8), Y(49), 4, 0, 7); g.fill();
      g.fillStyle = css('--ink'); g.font = `${Math.round(cv.width / 70)}px system-ui`; g.fillText(cr.machine.state, X(cr.x - 14), Y(30));
    } else {
      g.fillStyle = '#9aa3ad'; g.beginPath(); g.ellipse(X(cr.x), Y(44), 4, 3, 0, 0, 7); g.fill();
    }
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (playing) { const h = kit.W.hour + dt * 0.1; kit.setHour(h > 15.8 ? 9.35 : h, 'clock'); }
  kit.step(dt); draw();
  if (Math.floor(now / 250) !== Math.floor((now - dt * 1000) / 250)) { renderLog(); renderState(); syncInputs(); }
  requestAnimationFrame(frame);
}
syncInputs(); renderLog(); renderState(); requestAnimationFrame(frame);
