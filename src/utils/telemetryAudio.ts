class TelemetryAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private ambientOsc: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;

  public isEnabled() {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.startAmbient();
      this.beep(880, 0.06, 0.05);
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  private ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private startAmbient() {
    this.ensureContext();
    if (!this.ctx) return;
    if (this.ambientOsc) return;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.value = 58;
    filter.type = 'lowpass';
    filter.frequency.value = 140;
    gain.gain.value = 0.018;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();

    this.ambientOsc = osc;
    this.ambientGain = gain;
  }

  private stopAmbient() {
    try {
      this.ambientOsc?.stop();
      this.ambientOsc?.disconnect();
      this.ambientGain?.disconnect();
    } catch {
      // Ignore cleanup errors
    }
    this.ambientOsc = null;
    this.ambientGain = null;
  }

  public beep(freq = 640, duration = 0.05, volume = 0.04) {
    if (!this.enabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }
}

export const telemetryAudio = new TelemetryAudioEngine();
