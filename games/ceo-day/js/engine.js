// The only file that knows where the voice and the language model come from.
// Today: Claude inside claude.ai. A school version with its own server replaces this file and keeps the same three names:
//   sample(prompt, {onText, signal}) → {text},  sample.json(prompt) → object;  dictation: start/stop/onPartial/onFinal/onState;  tts: speak/add/stop/onLine/onPosition/onState
const wait = ms => new Promise(r => setTimeout(r, ms, null));
const claude = name => Promise.race([Promise.resolve(window.claude?.use?.(name)).catch(() => null), wait(65000)]);

export const live = () => !!window.claude?.use;
// Outside claude.ai the browser's own speech recognition listens (Chrome, Edge, Safari). It asks the person for the microphone itself.
function browserEars() {
  const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return null;
  const on = { p: [], f: [], s: [] }, tell = (k, e) => on[k].forEach(f => f(e)); let r = null;
  return { onPartial: f => on.p.push(f), onFinal: f => on.f.push(f), onState: f => on.s.push(f),
    async start({ language }) { r = new R(); r.lang = { he: 'he-IL', en: 'en-US', es: 'es-AR' }[language] || language; r.interimResults = true; r.continuous = true; let why = null;
      r.onresult = e => { let g = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) tell('f', { text: x[0].transcript + ' ' }); else g += x[0].transcript; } if (g) tell('p', { text: g }); };
      r.onerror = e => { why = { 'not-allowed': 'not_granted', 'service-not-allowed': 'not_granted', 'no-speech': 'dismissed', aborted: 'stopped' }[e.error] || 'upstream_error'; }; const me = r; r.onend = () => { if (r === me) r = null; tell('s', { state: 'idle', reason: why || 'stopped' }); }; r.onstart = () => tell('s', { state: 'listening' }); r.start(); },
    async stop() { const x = r; if (!x) return; await new Promise(ok => { const end = x.onend; x.onend = () => { end(); ok(); }; x.stop(); setTimeout(ok, 1500); }); } };
}
export const use = name => live() ? claude(name) : Promise.resolve(name === 'dictation' ? browserEars() : null);
