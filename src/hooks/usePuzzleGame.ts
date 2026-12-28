import { useCallback, useMemo, useState } from 'react';
import {
  countCorrectTiles,
  createShuffledTiles,
  newlySnappedPositions,
  swapTiles,
} from '@/lib/puzzle';
import { POINTS_PER_SWAP } from '@/lib/scoring';
import type { Encouragement, PuzzleGameState } from '@/types/puzzle';

/** Owns the whole tile-swap board: selection, swaps, score, and progress. */
export function usePuzzleGame(gridSize: number): PuzzleGameState {
  const totalPieces = gridSize * gridSize;
  const [tiles, setTiles] = useState(() => createShuffledTiles(gridSize));
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [encouragement, setEncouragement] = useState<Encouragement>('select');
  const [justSnapped, setJustSnapped] = useState<number[]>([]);

  const piecesSnapped = useMemo(() => countCorrectTiles(tiles), [tiles]);
  const solved = piecesSnapped === totalPieces;

  const selectTile = useCallback(
    (position: number) => {
      if (selectedIndex === null) {
        setSelectedIndex(position);
        return;
      }
      if (selectedIndex === position) {
        setSelectedIndex(null); // tapping the same tile cancels selection
        return;
      }
      const next = swapTiles(tiles, selectedIndex, position);
      const gained = countCorrectTiles(next) - countCorrectTiles(tiles);
      setTiles(next);
      setScore((prev) => prev + POINTS_PER_SWAP);
      setSelectedIndex(null);
      setJustSnapped(newlySnappedPositions(tiles, next));
      setEncouragement(gained > 0 ? 'snap' : 'swap');
    },
    [selectedIndex, tiles],
  );

  const restart = useCallback(() => {
    setTiles(createShuffledTiles(gridSize));
    setSelectedIndex(null);
    setScore(0);
    setJustSnapped([]);
    setEncouragement('select');
  }, [gridSize]);

  return {
    tiles,
    selectedIndex,
    score,
    piecesSnapped,
    totalPieces,
    solved,
    encouragement,
    justSnapped,
    selectTile,
    restart,
  };
}
