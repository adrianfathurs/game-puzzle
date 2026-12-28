import { Icon } from '@/components/ui/Icon';
import { GridSizeCard } from './GridSizeCard';
import { GRID_SIZES } from '@/data/puzzleThemes';

interface GridSizePickerProps {
  selected: number;
  onSelect: (size: number) => void;
}

/** Mini-grid colors matching the design: mint, green, yellow, coral. */
const ACCENTS = ['bg-tertiary-70', 'bg-tertiary', 'bg-sunny-60', 'bg-secondary-80'];

/** Step 2: pick the puzzle difficulty. */
export function GridSizePicker({ selected, onSelect }: GridSizePickerProps) {
  return (
    <section className="flex flex-col gap-gutter-sm">
      <h2 className="font-headline text-title-lg text-on-surface flex items-center gap-gutter-sm">
        <Icon name="grid_view" className="text-tertiary" />
        2. Pick Grid Size
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
        {GRID_SIZES.map((option, index) => (
          <GridSizeCard
            key={option.size}
            size={option.size}
            label={option.label}
            detail={option.detail}
            accent={ACCENTS[index]}
            selected={selected === option.size}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
