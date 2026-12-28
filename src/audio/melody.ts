/** Original "WonderPlay" toy tune — composed for this game, no external assets. */

const NOTE_OFFSETS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** "A4" -> 440. "0" is handled by callers as a rest. */
export function noteToFrequency(note: string): number {
  const midi = NOTE_OFFSETS[note[0]] + (note[1] === '#' ? 1 : 0) + (Number(note.slice(-1)) + 1) * 12;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export const TEMPO_BPM = 132;
/** Every entry is one eighth note; "0" is a rest. */
export const MELODY: string[] = [
  'C5', 'E5', 'G5', 'E5', 'A5', 'G5', 'E5', 'C5',
  'D5', 'F5', 'A5', 'F5', 'G5', 'E5', 'C5', 'D5',
  'E5', 'E5', 'G5', 'G5', 'A5', 'A5', 'G5', '0',
  'F5', 'F5', 'E5', 'E5', 'D5', 'D5', 'C5', '0',
];

/** Bass plays one note every quarter note (two entries per bar). */
export const BASS: string[] = [
  'C3', 'C3', 'A2', 'A2',
  'F3', 'F3', 'G3', 'G3',
  'C3', 'C3', 'A2', 'A2',
  'F3', 'G3', 'C3', '0',
];
