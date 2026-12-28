/** Shared domain types for every game mode. */

export interface PuzzleTheme {
  id: string;
  label: string;
  /** Full title shown on the setup preview card. */
  title: string;
  /** Imported image URL of the puzzle picture. */
  image: string;
}

/** Options chosen on the Puzzle Setup screen. */
export interface PuzzleSettings {
  theme: PuzzleTheme;
  gridSize: number;
  timerMinutes: number;
}

export interface PuzzleResult {
  game: 'puzzle';
  themeTitle: string;
  score: number;
  piecesSnapped: number;
  totalPieces: number;
  timeBonus: number;
  stars: number;
  solved: boolean;
}

export interface QuizResult {
  game: 'quiz';
  score: number;
  correctAnswers: number;
  totalQuestions: number;
  bestStreak: number;
  stars: number;
}

export type GameResult = PuzzleResult | QuizResult;
