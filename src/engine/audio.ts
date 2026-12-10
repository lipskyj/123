// Procedural audio (Web Audio API): wind, footsteps in snow, object sounds, a light "shimmer",
// and a gentle music box in a Norwegian folk mode. No audio files needed.
export class Audio {
  ctx: AudioContext | null = null;
  private master!: GainNode; private sfxBus!: GainNode; private musicBus!: GainNode; private windGain!: GainNode;
  private noiseBuf!: AudioBuffer;
  private musicTimer = 0;
  private started = false;
  volume = 0.8; music = 0.5;

  start() {
    if (this.started) return;
    this.started = true;
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const c = this.ctx!;
    this.master = c.createGain(); this.master.gain.value = this.volume; this.master.connect(c.destination);
    this.sfxBus = c.createGain(); this.sfxBus.connect(this.master);
    this.musicBus = c.createGain(); this.musicBus.gain.value = this.music * 0.5; this.musicBus.connect(this.master);
    this.noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    let b = 0; for (let i = 0; i < d.length; i++) { b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = b * 6; }
    // wind: looping filtered noise with slow gusts
    const src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.6;
    this.windGain = c.createGain(); this.windGain.gain.value = 0.05;
    src.connect(f); f.connect(this.windGain); this.windGain.connect(this.master); src.start();
    const lfo = c.createOscillator(); lfo.frequency.value = 0.07; const lg = c.createGain(); lg.gain.value = 180;
    lfo.connect(lg); lg.connect(f.frequency); lfo.start();
  }

  setVolumes(v: number, m: number) {
    this.volume = v; this.music = m;
    if (this.ctx) { this.master.gain.value = v; this.musicBus.gain.value = m * 0.5; }
  }

  setWind(altitude01: number) { if (this.ctx) this.windGain.gain.setTargetAtTime(0.035 + altitude01 * 0.09, this.ctx.currentTime, 1); }

  private env(g: GainNode, t: number, a: number, peak: number, dec: number) {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  private tone(freq: number, type: OscillatorType, peak: number, dec: number, when = 0, bus?: GainNode) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + when;
    const o = c.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = c.createGain(); this.env(g, t, 0.005, peak, dec);
    o.connect(g); g.connect(bus ?? this.sfxBus); o.start(t); o.stop(t + dec + 0.1);
  }
  private noise(peak: number, dec: number, fq: number, type: BiquadFilterType = 'lowpass', when = 0) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + when;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = fq;
    const g = c.createGain(); this.env(g, t, 0.004, peak, dec);
    s.connect(f); f.connect(g); g.connect(this.sfxBus); s.start(t, Math.random() * 1.5); s.stop(t + dec + 0.1);
  }

  sfx(name: string) {
    if (!this.ctx) return;
    switch (name) {
      case 'step': this.noise(0.09, 0.09, 900 + Math.random() * 500); break;
      case 'stepRun': this.noise(0.12, 0.08, 1200 + Math.random() * 500); break;
      case 'jump': this.noise(0.06, 0.12, 700); break;
      case 'land': this.noise(0.18, 0.18, 500); break;
      case 'pickup': this.tone(660, 'triangle', 0.08, 0.15); this.tone(990, 'triangle', 0.05, 0.2, 0.06); break;
      case 'place': this.noise(0.14, 0.12, 400); this.tone(180, 'sine', 0.06, 0.12); break;
      case 'attach': this.tone(1200, 'square', 0.03, 0.05); this.noise(0.12, 0.06, 2500, 'highpass', 0.02); this.tone(740, 'triangle', 0.05, 0.2, 0.05); break;
      case 'creak': this.tone(90 + Math.random() * 40, 'sawtooth', 0.015, 0.05); break;
      case 'deny': this.tone(200, 'square', 0.05, 0.12); break;
      case 'click': this.tone(1800, 'square', 0.04, 0.03); break;
      case 'shimmer': [0, 0.07, 0.14, 0.21].forEach((w, i) => this.tone([1318, 1568, 1976, 2637][i], 'sine', 0.05, 0.9, w)); break;
      case 'discover': [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 'triangle', 0.07, 0.6, i * 0.09)); break;
      case 'talk': this.tone(300 + Math.random() * 120, 'triangle', 0.03, 0.08); break;
      case 'page': this.noise(0.08, 0.25, 3000, 'highpass'); break;
      case 'melt': this.noise(0.05, 0.6, 2200, 'bandpass'); break;
    }
  }

  /** Called every frame: a sparse music-box melody in D dorian, more notes when the sun is out. */
  update(dt: number, brightness: number) {
    if (!this.ctx || this.music <= 0) return;
    this.musicTimer -= dt;
    if (this.musicTimer > 0) return;
    const scale = [293.66, 329.63, 349.23, 392, 440, 493.88, 523.25, 587.33];
    const n = scale[Math.floor(Math.random() * scale.length)] * (Math.random() < 0.3 ? 0.5 : 1);
    this.tone(n, 'sine', 0.05, 2.4, 0, this.musicBus);
    this.tone(n * 2, 'sine', 0.012, 1.4, 0, this.musicBus);
    if (Math.random() < 0.35) this.tone(n * 1.5, 'sine', 0.025, 2, 0.4, this.musicBus);
    this.musicTimer = 1.2 + Math.random() * (3.5 - brightness * 1.8);
  }
}
