export interface ToneOptions {
  frequency: number;
  /** Absolute AudioContext time when the note starts. */
  startAt: number;
  duration: number;
  type?: OscillatorType;
  volume?: number;
}

/** One soft synth note with a quick attack and exponential decay. */
export function playTone(ctx: AudioContext, options: ToneOptions): void {
  const { frequency, startAt, duration, type = 'triangle', volume = 0.12 } = options;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(volume, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.05);
}
