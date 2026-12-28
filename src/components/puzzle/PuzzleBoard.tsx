import { PuzzleTile } from './PuzzleTile';

interface PuzzleBoardProps {
  tiles: number[];
  gridSize: number;
  imageUrl: string;
  selectedIndex: number | null;
  justSnapped: number[];
  onSelect: (position: number) => void;
}

/** The framed toy board holding every tile. */
export function PuzzleBoard({
  tiles,
  gridSize,
  imageUrl,
  selectedIndex,
  justSnapped,
  onSelect,
}: PuzzleBoardProps) {
  return (
    <div
      role="grid"
      aria-label={`${gridSize} by ${gridSize} Puzzle Board`}
      className="w-full aspect-square grid gap-gutter-xs p-gutter-sm rounded-lg bg-surface-container-high border-4 border-surface-dim border-b-8"
      style={{
        gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        gridTemplateRows: `repeat(${gridSize}, 1fr)`,
      }}
    >
      {tiles.map((piece, position) => (
        <PuzzleTile
          key={position}
          piece={piece}
          position={position}
          gridSize={gridSize}
          imageUrl={imageUrl}
          isCorrect={piece === position}
          isSelected={selectedIndex === position}
          justSnapped={justSnapped.includes(position)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
