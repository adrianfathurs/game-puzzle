/** Pure scoring rules shared by both game modes. */

export const POINTS_PER_SWAP = 10;
export const POINTS_PER_CORRECT_ANSWER = 30;

/** Seconds left become bonus points when the puzzle is finished early. */
export function computeTimeBonus(secondsRemaining: number, solved: boolean): number {
  return solved ? secondsRemaining : 0;
}

/** Puzzle stars: 3 for solving, 2 for a strong effort, 1 for trying. */
export function computePuzzleStars(solved: boolean, piecesSnapped: number, totalPieces: number): number {
  if (solved) return 3;
  if (piecesSnapped / totalPieces >= 0.5) return 2;
  return 1;
}

/** Quiz stars scale with how many facts were answered correctly. */
export function computeQuizStars(correctAnswers: number, totalQuestions: number): number {
  const ratio = correctAnswers / totalQuestions;
  if (ratio >= 0.8) return 3;
  if (ratio >= 0.5) return 2;
  return 1;
}

/** Quiz streak multiplier: correct answers in a row (minimum 1x). */
export function nextStreak(current: number, wasCorrect: boolean): number {
  return wasCorrect ? current + 1 : 1;
}
