// Ears and voice. Ears: Claude dictation (words only, the page never gets the sound). Voice: Claude text to speech.
// Nothing here knows who the characters are. The engine behind it is chosen in engine.js.
import { use } from './engine.js';
export class Voice {
  constructor() { this.d = this.t = null; this.lang = 'en'; this.text = ''; this.guess = ''; this.on = {}; this.ear = 'idle'; this.talking = false; this.muted = false; this.gen = 0; }
  async init() {
    use('tts').then(t => { this.t = t || null; t?.onState(e => { this.talking = e.state === 'speaking'; this.on.change?.(); }); t?.onLine?.(e => { this.heardAt = 1; this.on.line?.(e.id); }); t?.onPosition?.(e => this.on.pos?.(e.ms)); });
    const d = this.d = await use('dictation') || null; if (d) {
      d.onPartial(e => { this.guess = e.text; this.heard(); }); d.onFinal(e => { this.text = (this.text + e.text).trimStart(); this.guess = ''; this.heard(); });
      d.onState(e => { const was = this.ear; this.ear = e.state; if (e.state === 'idle' && was !== 'idle') { clearTimeout(this.quiet); if (e.reason === 'viewer_stopped') this.flush(); else if (e.reason && e.reason !== 'stopped') this.on.trouble?.(e.reason); } this.on.change?.(); });
    } this.on.change?.(); }
  heard() { this.on.words?.((this.text + ' ' + this.guess).trim()); clearTimeout(this.quiet); if (this.text && !this.guess) this.quiet = setTimeout(() => this.finish(), 1700); } // a pause sends it, like in a conversation
  listen() { // must run directly inside the click or key press
    this.hush(); if (!this.d || this.ear !== 'idle') return; this.text = this.guess = '';
    this.d.start({ language: this.lang }).catch(e => this.on.trouble?.(e?.code || 'upstream_error')); }
  async finish() { clearTimeout(this.quiet); if (!this.d || this.ear === 'idle') return; try { await this.d.stop(); } catch {} this.flush(); }
  cancel() { clearTimeout(this.quiet); this.text = this.guess = ''; if (this.d && this.ear !== 'idle') this.d.stop().then(() => { this.text = ''; }, () => {}); }
  flush() { const s = (this.text || this.guess).trim(); this.text = this.guess = ''; if (s) this.on.said?.(s); else this.on.change?.(); }
  async speak(line, voice, rate, id) { // lines queue up behind each other; hush() drops them all
    const g = this.gen; if (this.t && !this.muted) { const l = [{ text: line, voice, rate, id, language: this.lang }], lead = !this.first; this.first = true; try { const run = lead ? this.t.speak(l) : this.t.add(l); this.heardAt = lead ? 0 : this.heardAt; await (lead ? Promise.race([run, new Promise((_, no) => setTimeout(() => this.heardAt || g !== this.gen || no({ code: 'silent' }), 9000))]) : run); return; } catch (e) { if (g !== this.gen || e?.code === 'viewer_stopped') return; if (e?.code === 'not_granted' || e?.code === 'silent') { const t = this.t; this.t = null; try { t.stop(); } catch {} } } }
    return this.chain = (this.chain || Promise.resolve()).then(() => g === this.gen ? this.plain(line, rate, id, g, voice) : 0); }
  quietNow() { try { this.t?.stop(); } catch {} try { window.speechSynthesis?.cancel(); } catch {} }
  plain(line, rate, id, g, voice) { // no Claude voice here: the device's own voice if it has one for this language, otherwise only mouth and words
    this.on.line?.(id); const calm = Math.min(9000, 700 + line.length * 72), S = window.speechSynthesis, v = !this.muted && S?.getVoices?.().find(v => v.lang?.replace('iw', 'he').toLowerCase().startsWith(this.lang)); if (!v) return new Promise(r => setTimeout(r, calm));
    return new Promise(r => { const u = new SpeechSynthesisUtterance(line), end = () => { clearTimeout(w); this.talking = false; this.on.change?.(); r(); }, w = setTimeout(end, calm * 2 + 3000); u.voice = v; u.lang = v.lang; u.rate = rate || 1; u.pitch = /^(rounded|glassy)$/.test(voice) ? .75 : 1.1; u.onend = u.onerror = end; this.talking = true; try { S.speak(u); } catch { end(); } if (g !== this.gen) end(); }); }
  begin() { this.first = false; }
  hush() { this.gen++; this.chain = null; this.first = false; try { this.t?.stop(); } catch {} try { window.speechSynthesis?.cancel(); } catch {} }
}
