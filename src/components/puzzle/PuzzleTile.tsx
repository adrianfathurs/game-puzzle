import { Icon } from '@/components/ui/Icon';

interface PuzzleTileProps {
  /** Which piece of the picture sits here (row-major). */
  piece: number;
  /** Board position of this tile. */
  position: number;
  gridSize: number;
  imageUrl: string;
  isCorrect: boolean;
  isSelected: boolean;
  justSnapped: boolean;
  onSelect: (position: number) => void;
}

/** A single puzzle piece rendered as a cropped window onto the picture. */
export function PuzzleTile({
  piece, position, gridSize, imageUrl, isCorrect, isSelected, justSnapped, onSelect,
}: PuzzleTileProps) {
  const col = piece % gridSize;
  const row = Math.floor(piece / gridSize);
  const classes = [
    'relative rounded-md overflow-hidden cursor-pointer border-4',
    'transition-transform duration-button-press',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sunny-80',
    isCorrect ? 'border-tertiary-70' : 'border-surface-container-lowest hover:scale-[1.03]',
    isSelected ? 'ring-4 ring-secondary-container scale-95' : '',
    justSnapped ? 'animate-snap' : '',
  ].join(' ');

  return (
    <button
      type="button"
      aria-label={`Puzzle position ${position + 1}`}
      onClick={() => onSelect(position)}
      className={classes}
      style={{
        backgroundImage: `url("${imageUrl}")`,
        backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
        backgroundPosition: `${(col / (gridSize - 1)) * 100}% ${(row / (gridSize - 1)) * 100}%`,
      }}
    >
      {isCorrect && (
        <span className="absolute top-1 right-1 w-6 h-6 rounded-full bg-tertiary-70 text-white flex items-center justify-center">
          <Icon name="auto_awesome" className="text-label-sm" />
        </span>
      )}
    </button>
  );
}
