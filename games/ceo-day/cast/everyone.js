// Everyone, for every game: one list, one chooser, one way to bring a person in. A game never needs to know which game a person came from.
//   const all = new Everyone('./cast/', { lite });  await all.list();            every person: { id, group, name }
//   const id = await all.choose({ lang, now });                                   the chooser. null when it was closed
//   const p = await all.get(id); scene.add(p.root);  each frame: p.drive(speed); p.update(dt);  leaving: p.free();
import { Cast } from './cast.js';
import { pack } from './pack.js';
import { folk } from './folk/folk.js';
export const GROUPS = { people: ['אנשים', 'People', 'Personas'], shared: ['עוד דמויות', 'More characters', 'Más personajes'] };
const FIRST = { sam: 'סם', leah: 'לאה', kenji: 'קנג׳י', maya: 'מאיה', daniel: 'דניאל', priya: 'פרייה', margaret: 'מרגרט' }, IX = { he: 0, en: 1, es: 2 };
const ES = { 'body-shirt': 'Camisa', 'body-sport': 'Deportiva', 'body-jacket': 'Campera', 'body-sweater': 'Suéter', 'body-cap': 'Gorra', 'body-buns': 'Rodetes', 'body-scarf': 'Bufanda', 'body-suit': 'Traje', 'body-blazer': 'Blazer', 'body-chef': 'Chef', 'body-tie': 'Corbata', 'body-tee': 'Remera', 'body-shorts': 'Pantalón corto', 'body-teal': 'Turquesa' };
const SAY = { title: ['מי אתם במשחק?', 'Who are you in the game?', '¿Quién sos en el juego?'], close: ['סגירה', 'Close', 'Cerrar'] };
export class Everyone {
  constructor(base = './cast/', { lite = false, manager } = {}) { this.base = base; this.cast = new Cast(base, { lite, manager }); }
  list() { return this.all ||= Promise.all([this.cast.list, fetch(this.base + 'games.json').then(r => r.json())]).then(([c, g]) => { this.who = {};
    for (const group in GROUPS) for (const p of g[group]) { const q = typeof p === 'string' ? { id: p, ...c.people[p] } : p, [en, he] = q.name || [q.id[0].toUpperCase() + q.id.slice(1), FIRST[q.id]]; this.who[q.id] = { ...q, group, name: [he, en, ES[q.id] || en] }; } return Object.values(this.who); }); }
  face(img, id) { pack(this.base + 'faces.pack').then(f => { img.src = f[id]; }).catch(e => console.warn('faces', e)); return img; } // puts the portrait of a character into a picture
  async get(id) { await this.list(); const w = this.who[id]; if (!w) throw Error('No one called ' + id); return w.kind ? folk(id, w) : this.cast.get(id); }
  async choose({ lang = 'en', now, title } = {}) { const all = await this.list(), i = IX[lang] ?? 1, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
    if (!document.getElementById('ev-css')) { const l = el('link'); l.id = 'ev-css'; l.rel = 'stylesheet'; l.href = this.base + 'everyone.css'; document.head.append(l); await new Promise(r => { l.onload = l.onerror = r; }); }
    const d = el('dialog', 'ev'), top = el('header'), h = el('h2', '', title || SAY.title[i]), x = el('button', 'ev-x', '×'), tabs = el('nav'), body = el('div', 'ev-all'); d.dir = i ? 'ltr' : 'rtl'; d.lang = lang; h.id = 'ev-h'; d.setAttribute('aria-labelledby', 'ev-h'); x.setAttribute('aria-label', SAY.close[i]); top.append(h, x); d.append(top, tabs, body);
    return new Promise(done => { let pick = null;
      for (const g in GROUPS) { const s = el('section'), grid = el('div', 'ev-grid'), t = el('button', '', GROUPS[g][i]); s.append(el('h3', '', GROUPS[g][i]), grid); t.onclick = () => body.scrollTo({ top: s.offsetTop - body.offsetTop, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); tabs.append(t); body.append(s);
        for (const p of all) if (p.group === g) { const b = el('button', 'ev-one'), m = el('img'); m.alt = ''; this.face(m, p.id); m.width = m.height = 160; b.append(m, el('span', '', p.name[i])); b.dataset.id = p.id; b.setAttribute('aria-pressed', p.id === now); b.onclick = () => { pick = p.id; d.close(); }; grid.append(b); } }
      x.onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; d.onkeydown = e => e.stopPropagation(); d.onclose = () => { d.remove(); done(pick); }; document.body.append(d); d.showModal(); const c = d.querySelector('.ev-one[aria-pressed=true]') || d.querySelector('.ev-one'); c.focus({ preventScroll: true }); if (now) c.scrollIntoView({ block: 'center' }); }); }
}
