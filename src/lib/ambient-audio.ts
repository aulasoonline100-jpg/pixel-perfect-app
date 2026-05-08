// Lightweight WebAudio ambient player. No external assets — all generated
// in the browser. Each "track" is a stable layered drone with gentle filter
// and tremolo, tuned by a base frequency. Real play/pause + master volume.

export type AmbientTrack = {
  key: string;
  label: string;
  baseHz: number; // root tone
  brightness: number; // 0..1 lowpass
  warmth: number; // 0..1 gain of low octave
};

export const AMBIENT_TRACKS: Record<string, AmbientTrack> = {
  piano:    { key: "piano",    label: "Piano relaxante",         baseHz: 174.6, brightness: 0.55, warmth: 0.8 },
  rain:     { key: "rain",     label: "Sons da natureza, chuva", baseHz: 110,   brightness: 0.45, warmth: 0.9 },
  pop:      { key: "pop",      label: "Pop suave, beats",        baseHz: 261.6, brightness: 0.85, warmth: 0.4 },
  affirm:   { key: "affirm",   label: "Afirmações cantadas",     baseHz: 220,   brightness: 0.7,  warmth: 0.6 },
  bowls:    { key: "bowls",    label: "Tigelas tibetanas",       baseHz: 130.8, brightness: 0.4,  warmth: 1.0 },
};

export function pickTrack(label?: string): AmbientTrack {
  if (!label) return AMBIENT_TRACKS.piano;
  const l = label.toLowerCase();
  if (l.includes("chuva") || l.includes("natureza")) return AMBIENT_TRACKS.rain;
  if (l.includes("pop") || l.includes("beat")) return AMBIENT_TRACKS.pop;
  if (l.includes("afirma")) return AMBIENT_TRACKS.affirm;
  if (l.includes("tibet") || l.includes("tigel")) return AMBIENT_TRACKS.bowls;
  return AMBIENT_TRACKS.piano;
}

export class AmbientPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private noiseSrc: AudioBufferSourceNode | null = null;
  playing = false;

  start(track: AmbientTrack, volume = 0.35) {
    this.stop();
    const C = window.AudioContext || (window as any).webkitAudioContext;
    if (!C) return;
    const ctx = new C();
    this.ctx = ctx;
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.master = master;

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 400 + 2400 * track.brightness;
    lp.Q.value = 0.6;
    lp.connect(master);

    // 3 stacked sine partials → soft pad
    const partials = [1, 1.5, 2.0];
    partials.forEach((mult, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = track.baseHz * mult;
      const g = ctx.createGain();
      g.gain.value = (i === 0 ? 0.22 : 0.09) * (i === 0 ? track.warmth : 1);
      // slow tremolo
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.15 + i * 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.04;
      lfo.connect(lfoGain).connect(g.gain);
      o.connect(g).connect(lp);
      o.start(); lfo.start();
      this.nodes.push(o, g, lfo, lfoGain);
    });

    // soft noise bed (rain / breath)
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.5;
    const noise = ctx.createBufferSource();
    noise.buffer = buf; noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 800;
    noiseFilter.Q.value = 0.5;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = track.key === "rain" ? 0.18 : 0.05;
    noise.connect(noiseFilter).connect(noiseGain).connect(lp);
    noise.start();
    this.noiseSrc = noise;
    this.nodes.push(noiseFilter, noiseGain);

    // fade in
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.linearRampToValueAtTime(volume, now + 1.2);
    this.playing = true;
  }

  setVolume(v: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.linearRampToValueAtTime(v, now + 0.3);
  }

  stop() {
    if (!this.ctx || !this.master) { this.playing = false; return; }
    const ctx = this.ctx, master = this.master;
    const now = ctx.currentTime;
    try {
      master.gain.cancelScheduledValues(now);
      master.gain.linearRampToValueAtTime(0, now + 0.4);
    } catch {}
    setTimeout(() => {
      try { this.noiseSrc?.stop(); } catch {}
      this.nodes.forEach((n) => { try { (n as any).stop?.(); (n as any).disconnect?.(); } catch {} });
      try { master.disconnect(); } catch {}
      try { ctx.close(); } catch {}
      this.nodes = []; this.noiseSrc = null; this.master = null; this.ctx = null;
    }, 450);
    this.playing = false;
  }
}
