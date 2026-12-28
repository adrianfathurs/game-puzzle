import type { PuzzleSettings, PuzzleTheme } from '@/types/game';
import animalsImg from '@/assets/art/puzzle-animals.svg';
import spaceImg from '@/assets/art/puzzle-space.svg';
import dinosaursImg from '@/assets/art/puzzle-dinosaurs.svg';
import oceanImg from '@/assets/art/puzzle-ocean.svg';

/** The four original pictures kids can pick on the setup screen. */
export const PUZZLE_THEMES: PuzzleTheme[] = [
  { id: 'animals', label: 'Animals', title: 'Jungle Friends', image: animalsImg },
  { id: 'space', label: 'Space', title: 'Space Rocket', image: spaceImg },
  { id: 'dinosaurs', label: 'Dinosaurs', title: 'Happy Dinosaurs', image: dinosaursImg },
  { id: 'ocean', label: 'Ocean', title: 'Underwater World', image: oceanImg },
];

export const GRID_SIZES = [
  { size: 3, label: 'Easy', detail: '3×3' },
  { size: 4, label: 'Medium', detail: '4×4' },
  { size: 5, label: 'Hard', detail: '5×5' },
  { size: 7, label: 'Super Hard', detail: '7×7' },
] as const;

export const TIMER_OPTIONS = [1, 3, 5, 10];

export const DEFAULT_SETTINGS: PuzzleSettings = {
  theme: PUZZLE_THEMES[0],
  gridSize: 4,
  timerMinutes: 5,
};
