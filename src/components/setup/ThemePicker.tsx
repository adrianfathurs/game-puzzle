import { Icon } from '@/components/ui/Icon';
import { ThemeCard } from './ThemeCard';
import { PUZZLE_THEMES } from '@/data/puzzleThemes';
import type { PuzzleTheme } from '@/types/game';

interface ThemePickerProps {
  selected: PuzzleTheme;
  onSelect: (theme: PuzzleTheme) => void;
}

/** Step 1: choose one of the four puzzle pictures. */
export function ThemePicker({ selected, onSelect }: ThemePickerProps) {
  return (
    <section className="flex flex-col gap-gutter-sm">
      <h2 className="font-headline text-title-lg text-on-surface flex items-center gap-gutter-sm">
        <Icon name="photo_library" className="text-primary" />
        1. Choose a Picture
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
        {PUZZLE_THEMES.map((theme) => (
          <ThemeCard
            key={theme.id}
            theme={theme}
            selected={selected.id === theme.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
