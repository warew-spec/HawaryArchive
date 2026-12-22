// Zero-dependency Web Audio API engine for Hawary Archive:
// Always-on Tactile Museum SFX (silently unlocks on first user gesture)

class MuseumAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private unlockBound = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.bindUnlock();
    }
  }

  private bindUnlock(): void {
    if (this.unlockBound) return;
    this.unlockBound = true;
    const unlock = () => {
      this.ensureContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('wheel', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('wheel', unlock, { passive: true });
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.34;
    master.connect(ctx.destination);

    // Reusable white noise buffer for paper tear & relay air whoosh
    const sampleRate = ctx.sampleRate;
    const len = Math.floor(sampleRate * 0.5);
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    this.ctx = ctx;
    this.masterGain = master;
    this.noiseBuffer = buffer;
    return ctx;
  }

  private ready(): { ctx: AudioContext; master: GainNode } | null {
    if (typeof document !== 'undefined' && document.hidden) return null;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return null;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      return null;
    }
    return { ctx, master: this.masterGain };
  }

  public playChapterSwitch(): void {
    const audio = this.ready();
    if (!audio) return;
    const { ctx, master } = audio;
    const now = ctx.currentTime;

    // 1. Subtle spotlight relay click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(190, now);
    clickOsc.frequency.exponentialRampToValueAtTime(68, now + 0.06);
    clickGain.gain.setValueAtTime(0.14, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    clickOsc.connect(clickGain);
    clickGain.connect(master);
    clickOsc.start(now);
    clickOsc.stop(now + 0.08);

    // 2. Warm filtered low air whoosh
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.16);
      filter.frequency.exponentialRampToValueAtTime(140, now + 0.36);
      filter.Q.value = 1.4;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.07, now + 0.08);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(master);
      src.start(now);
      src.stop(now + 0.4);
    }
  }

  public playOrreryTick(): void {
    const audio = this.ready();
    if (!audio) return;
    const { ctx, master } = audio;
    const now = ctx.currentTime;

    // Crisp horological brass watch-gear tick
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1480, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.032);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playRingStep(): void {
    const audio = this.ready();
    if (!audio) return;
    const { ctx, master } = audio;
    const now = ctx.currentTime;

    // Warm wooden/brass turntable detent click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.045);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.06);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playTicketTear(): void {
    const audio = this.ready();
    if (!audio) return;
    const { ctx, master } = audio;
    const now = ctx.currentTime;

    // 1. Crisp 150ms paper perforation tear
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(2900, now + 0.08);
      filter.frequency.exponentialRampToValueAtTime(900, now + 0.16);
      filter.Q.value = 1.6;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.24, now + 0.025);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(master);
      src.start(now);
      src.stop(now + 0.18);
    }

    // 2. Tactile low-mid wax-seal stamp thud
    const tStamp = now + 0.11;
    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145, tStamp);
    thud.frequency.exponentialRampToValueAtTime(48, tStamp + 0.09);
    tGain.gain.setValueAtTime(0.26, tStamp);
    tGain.gain.exponentialRampToValueAtTime(0.001, tStamp + 0.12);
    thud.connect(tGain);
    tGain.connect(master);
    thud.start(tStamp);
    thud.stop(tStamp + 0.13);
  }

  public playUiClick(): void {
    const audio = this.ready();
    if (!audio) return;
    const { ctx, master } = audio;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.028);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.036);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 0.04);
  }
}

export const museumAudio = new MuseumAudioEngine();
