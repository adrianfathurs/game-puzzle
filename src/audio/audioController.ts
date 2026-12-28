import { noteToFrequency, MELODY, BASS, TEMPO_BPM } from './melody';
import { playTone } from './synth';

/**
 * Singleton controlling all game audio: a looping toy tune plus short
 * effects, synthesized with Web Audio (no audio files needed).
 */
export class AudioController {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private loopTimer: ReturnType<typeof setTimeout> | null = null;
  private nextLoopAt = 0;

  private ensureContext(): AudioContext {
    if (!this.ctx) this.ctx = new AudioContext();
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  /** Gate for every sound; called from the sound toggle. */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled) this.startMusic();
    else this.stopMusic();
  }

  startMusic(): void {
    if (this.loopTimer) return;
    const ctx = this.ensureContext();
    this.nextLoopAt = ctx.currentTime + 0.1;
    this.scheduleLoop();
  }

  stopMusic(): void {
    if (this.loopTimer) clearTimeout(this.loopTimer);
    this.loopTimer = null;
  }

  /** Schedule one full pass of the tune, then re-arm just before it ends. */
  private scheduleLoop(): void {
    const ctx = this.ensureContext();
    const eighth = 60 / TEMPO_BPM / 2;
    MELODY.forEach((note, i) => {
      if (note !== '0') {
        playTone(ctx, { frequency: noteToFrequency(note), startAt: this.nextLoopAt + i * eighth, duration: eighth * 0.9 });
      }
    });
    const quarter = eighth * 2;
    BASS.forEach((note, i) => {
      if (note !== '0') {
        playTone(ctx, { frequency: noteToFrequency(note), startAt: this.nextLoopAt + i * quarter, duration: quarter * 0.9, type: 'sine', volume: 0.1 });
      }
    });
    const loopSeconds = (MELODY.length / 2) * (60 / TEMPO_BPM);
    this.nextLoopAt += loopSeconds;
    this.loopTimer = setTimeout(() => this.scheduleLoop(), (this.nextLoopAt - ctx.currentTime - 0.4) * 1000);
  }

  /** Play a short sequence of notes; duration & gap in seconds. */
  private playNotes(notes: string[], gap: number, duration: number, type: OscillatorType = 'square'): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    notes.forEach((note, i) => {
      playTone(ctx, { frequency: noteToFrequency(note), startAt: ctx.currentTime + 0.02 + i * gap, duration, type, volume: 0.14 });
    });
  }

  snap(): void {
    this.playNotes(['E5', 'G5'], 0.08, 0.12);
  }
  correct(): void {
    this.playNotes(['C5', 'E5', 'G5'], 0.1, 0.15);
  }
  wrong(): void {
    this.playNotes(['E4', 'C4'], 0.14, 0.2);
  }
  win(): void {
    this.playNotes(['C5', 'E5', 'G5', 'C6', 'E6'], 0.12, 0.25);
  }
}

/** Shared instance so the toggle and every screen control the same audio. */
export const audio = new AudioController();
