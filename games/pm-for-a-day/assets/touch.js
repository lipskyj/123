// Driving without a keyboard: buttons that press the same keys the game already listens to.
if (matchMedia('(pointer:coarse)').matches) {
  const send = (type, code) => dispatchEvent(new KeyboardEvent(type, { code, key: code, bubbles: true }));
  const pad = document.createElement('div'); pad.id = 'pad';
  for (const [code, sign, name] of [['ArrowLeft', '\u25C0', 'שמאלה'], ['ArrowRight', '\u25B6', 'ימינה'], ['ArrowDown', '\u25BC', 'אחורה'], ['ArrowUp', '\u25B2', 'קדימה']]) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = code; b.textContent = sign + '\uFE0E'; b.setAttribute('aria-label', name);
    b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); send('keydown', code); };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => send('keyup', code);
    b.oncontextmenu = e => e.preventDefault();
    pad.append(b);
  }
  document.body.classList.add('touch'); document.body.append(pad);
  const see = () => { const h = document.querySelector('.hud'); pad.hidden = !h || h.classList.contains('off') || !!document.querySelector('.sheet,.talk,.title,.load'); };
  setInterval(see, 200); see();
  document.addEventListener('click', e => { if (e.target.closest('#act')) send('keydown', 'KeyE'), send('keyup', 'KeyE'); });
}
