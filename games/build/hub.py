import json,html
OUT=__file__.rsplit('/build/',1)[0]+'/' if '/build/' in __file__ else '../';G=json.load(open(OUT+'build/games.json'));q=lambda x:html.escape(x,quote=True)
T=lambda he,en,tag='span':f'<{tag} class="he">{q(he)}</{tag}><{tag} class="en" lang="en" dir="ltr">{q(en)}</{tag}>'
LN={'he':('עברית','Hebrew'),'en':('אנגלית','English'),'es':('ספרדית','Spanish')}
lang=lambda g:T('בעברית' if g['lang']==['he'] else ', '.join(LN[l][0] for l in g['lang']),'In Hebrew' if g['lang']==['he'] else ', '.join(LN[l][1] for l in g['lang']))
note=lambda g:(' · '+T(g['note']['he'],g['note']['en'])) if 'note' in g else ''
stage=''.join(f'''<article id="g-{g['id']}" style="--c:{g['c']}"{'' if k==0 else ' hidden'}><h2>{T(g['he'].split(' · ')[0],g['en'].split(' · ')[0])}</h2>{f'<p class="sub">{T(g["he"].split(" · ")[1],g["en"].split(" · ")[1])}</p>' if ' · ' in g['he'] else ''}<p class="ask">{T(g['qhe'],g['qen'])}</p><p class="how">{T(g['she'],g['sen'])}</p><p class="go"><a class="play" href="{g['id']}/" data-g="{g['id']}">{T('לשחק','Play')}</a><small>{lang(g)}{note(g)}</small></p></article>''' for k,g in enumerate(G))
shelf=''.join(f'''<li><button type="button" data-i="{k}" aria-pressed="{'true' if k==0 else 'false'}" style="--c:{g['c']}"><img src="art/{g['id']}-box.webp" alt="" width="368" height="480"{' loading="lazy"' if k>6 else ''}><b>{T(g['he'].split(' · ')[0],g['en'].split(' · ')[0])}</b></button></li>''' for k,g in enumerate(G))
rows=''.join(f'''<li><a href="{g['id']}/" data-g="{g['id']}"><img src="art/{g['id']}.webp" alt="" loading="lazy" width="1600" height="900" style="object-position:{g['pos']}"></a><div><h3><a href="{g['id']}/" data-g="{g['id']}">{T(g['he'],g['en'])}</a></h3><p>{T(g['ghe'],g['gen'])}</p></div><p class="see">{T(g['ehe'],g['een'])}</p></li>''' for g in G)
page=f'''<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>מדף המשחקים</title>
<meta name="description" content="אחד־עשר משחקי למידה בתלת־ממד: מקומות אמיתיים, החלטות קשות ושאלות שאין להן תשובה בספר. חינם, בדפדפן, בלי הרשמה.">
<meta name="theme-color" content="#0f1420"><meta property="og:type" content="website"><meta property="og:title" content="מדף המשחקים"><meta property="og:description" content="אחד־עשר משחקי למידה. בוחרים שאלה, ונכנסים."><meta property="og:image" content="https://lipskyj.github.io/123/games/art/rjukan-share.jpg"><meta property="og:url" content="https://lipskyj.github.io/123/games/"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f1420'/%3E%3Cpath d='M12 14h10v36H12zM26 10h12v40H26z' fill='%23ffc94d'/%3E%3Cpath d='M43 15l9-2 6 35-9 2z' fill='%23ef5b45'/%3E%3C/svg%3E">
<link rel="stylesheet" href="shared/shelf.css"><script>try{{var l=new URLSearchParams(location.search).get('lang')||localStorage.getItem('shelf.lang');if(l==='en'){{document.documentElement.lang='en';document.documentElement.dir='ltr'}}}}catch(e){{}}</script></head>
<body>
<main id="stage" data-text="{G[0]['text']}"><div id="pics" aria-hidden="true"><img src="art/{G[0]['id']}.webp" alt="" style="object-position:{G[0]['pos']}"></div>
<header><h1>{T('מדף המשחקים','The Game Shelf')}</h1><nav><a href="#learn">{T('מה לומדים כאן','What students learn')}</a><button id="lang" type="button">{T('English','עברית')}</button></nav></header>
<div id="now" aria-live="polite">{stage}</div>
<ul id="shelf" aria-label="Games">{shelf}</ul></main>
<section id="learn"><h2>{T('מה לומדים, ואיך רואים את זה','What students learn, and how you can tell')}</h2><p class="lead">{T('ניצחון במשחק הוא לא ההוכחה. ההוכחה היא מה שהתלמיד ניחש, בחר, הסביר ושינה בדרך. לכל משחק כתוב איפה לחפש אותה.','Winning is not the proof. The proof is what a student guessed, chose, explained and changed along the way. Each game says where to look for it.')}</p>
<div class="cols" aria-hidden="true"><span></span><span>{T('מה מתפתח','What grows')}</span><span>{T('איפה רואים את החשיבה','Where the thinking shows')}</span></div><ul id="rows">{rows}</ul></section>
<footer><p>{T('חינם, בלי הרשמה ובלי פרסומות. ההתקדמות נשמרת רק בדפדפן שבו משחקים. האנשים והשיחות במשחקים בדויים, והמקורות לעובדות רשומים בתוך המשחקים.','Free, with no sign-up and no ads. Progress is saved only in the browser you play in. The people and conversations are invented, and sources for facts are listed inside the games.')}</p>
<p class="credits" dir="ltr" lang="en">Lifelike people: Microsoft Rocketbox (MIT). Movement: Carnegie Mellon University Graphics Lab, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217; Quaternius (CC0). 3D: three.js (MIT). Maps: © OpenStreetMap contributors, Overture Maps, Natural Earth. Earth pictures: NASA Blue Marble; contains modified Copernicus Sentinel data 2023–2024. Fonts: SIL Open Font License.</p></footer>
<script src="shared/shelf.js"></script></body></html>'''
open(OUT+'index.html','w',encoding='utf-8').write(page)
js='''// The shelf: pick a box, the room changes. Without this script the first game and the full list below still work.
{
  const G = '''+json.dumps([[g['id'],g['pos'],g['text']] for g in G])+''', D = document, R = D.documentElement, $ = i => D.getElementById(i), boxes = [...$('shelf').querySelectorAll('button')], arts = [...$('now').children];
  let now = 0; const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
  const links = () => D.querySelectorAll('a[data-g]').forEach(a => { const l = R.lang; a.href = a.dataset.g + '/' + (a.dataset.g === 'ceo-day' ? '?lang=' + l : a.dataset.g === 'talk' ? '#' + l : ''); });
  function pick(i, move) { if (i === now) return; now = i; $('stage').dataset.text = G[i][2]; arts.forEach((a, k) => a.hidden = k !== i); boxes.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); const im = new Image(); im.alt = ''; im.style.objectPosition = G[i][1]; im.onload = () => { if (now !== i) return; $('pics').append(im); requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add('on'))); setTimeout(() => { while ($('pics').children.length > 1 && $('pics').lastChild === im) $('pics').firstChild.remove(); }, 700); }; im.className = 'in'; im.src = 'art/' + G[i][0] + '.webp'; set('shelf.last', G[i][0]); if (move) { const s = $('shelf'), b = boxes[i].getBoundingClientRect(), r = s.getBoundingClientRect(); s.scrollBy({ left: b.left + b.width / 2 - r.left - r.width / 2, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
  boxes.forEach((b, i) => { b.onclick = () => pick(i, true); b.onkeydown = e => { const d = { ArrowLeft: R.dir === 'rtl' ? 1 : -1, ArrowRight: R.dir === 'rtl' ? -1 : 1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + boxes.length) % boxes.length; boxes[n].focus({ preventScroll: true }); pick(n, true); }; });
  $('lang').onclick = () => { const en = R.lang !== 'en'; R.lang = en ? 'en' : 'he'; R.dir = en ? 'ltr' : 'rtl'; D.title = en ? 'The Game Shelf' : 'מדף המשחקים'; set('shelf.lang', R.lang); links(); };
  links(); if (R.lang === 'en') D.title = 'The Game Shelf'; const last = G.findIndex(g => g[0] === (location.hash.slice(1) || get('shelf.last'))); if (last > 0) pick(last, true);
}
'''
open(OUT+'shared/shelf.js','w',encoding='utf-8').write(js)
