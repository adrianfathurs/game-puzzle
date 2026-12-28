import type { PuzzleTheme } from '@/types/game';

interface ThemeCardProps {
  theme: PuzzleTheme;
  selected: boolean;
  onSelect: (theme: PuzzleTheme) => void;
}

/** One tappable picture card in the gallery picker. */
export function ThemeCard({ theme, selected, onSelect }: ThemeCardProps) {
  const classes = selected
    ? 'bg-primary-95 border-primary border-b-primary-30'
    : 'bg-surface-container-lowest border-outline-variant border-b-surface-dim hover:border-primary-70';

  return (
    <button
      type="button"
      onClick={() => onSelect(theme)}
      aria-pressed={selected}
      className={`rounded-lg border-4 border-b-8 p-gutter-sm flex flex-col items-center gap-gutter-xs cursor-pointer active:translate-y-1 transition-transform duration-button-press ${classes}`}
    >
      <img
        src={theme.image}
        alt={theme.title}
        className="w-full h-24 rounded-md object-cover border-2 border-surface-container-high"
      />
      <span className="font-headline text-title-md text-on-surface">{theme.label}</span>
    </button>
  );
}
