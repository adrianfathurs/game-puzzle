/** Shape of the puzzle board state owned by usePuzzleGame. */

/** Which mascot tip to show, derived from the last action. */
export type Encouragement = 'select' | 'snap' | 'swap';

export interface PuzzleGameState {
  tiles: number[];
  selectedIndex: number | null;
  score: number;
  piecesSnapped: number;
  totalPieces: number;
  solved: boolean;
  encouragement: Encouragement;
  /** Positions the child just fixed, so tiles can pop with a sparkle. */
  justSnapped: number[];
  selectTile: (position: number) => void;
  restart: () => void;
}
