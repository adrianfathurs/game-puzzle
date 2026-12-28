/** Pure helpers for the tile-swap puzzle — no React, easy to unit test. */

export function countCorrectTiles(tiles: number[]): number {
  return tiles.filter((piece, position) => piece === position).length;
}

export function isSolved(tiles: number[]): boolean {
  return countCorrectTiles(tiles) === tiles.length;
}

function shuffleInPlace(tiles: number[]): void {
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
}

/**
 * A fresh scrambled board. Never starts solved, and always keeps at least
 * one piece misplaced so the child always has a move to make.
 */
export function createShuffledTiles(gridSize: number): number[] {
  const tiles = Array.from({ length: gridSize * gridSize }, (_, i) => i);
  const maxSnapped = Math.floor(tiles.length / 2);
  do {
    shuffleInPlace(tiles);
  } while (isSolved(tiles) || countCorrectTiles(tiles) > maxSnapped);
  return tiles;
}

/** Swap two board positions, returning a new array (state stays immutable). */
export function swapTiles(tiles: number[], a: number, b: number): number[] {
  const next = [...tiles];
  [next[a], next[b]] = [next[b], next[a]];
  return next;
}

/** Positions that became correct in `next` but were wrong in `previous`. */
export function newlySnappedPositions(previous: number[], next: number[]): number[] {
  return next
    .map((piece, pos) => (piece === pos && previous[pos] !== pos ? pos : -1))
    .filter((pos) => pos >= 0);
}
