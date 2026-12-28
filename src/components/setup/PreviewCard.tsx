import { Icon } from '@/components/ui/Icon';
import type { PuzzleSettings } from '@/types/game';

interface PreviewCardProps {
  settings: PuzzleSettings;
}

/** Live preview card showing the chosen picture with its grid overlay. */
export function PreviewCard({ settings }: PreviewCardProps) {
  const { theme, gridSize, timerMinutes } = settings;

  return (
    <article className="bg-surface-container-lowest rounded-2xl border-4 border-surface-dim border-b-8 p-gutter-lg flex flex-col gap-gutter-md">
      <header className="flex items-center justify-between gap-gutter-sm flex-wrap">
        <div>
          <span className="font-body text-label-md text-primary uppercase">Live Preview</span>
          <h3 className="font-headline text-headline-md text-on-surface">{theme.title}</h3>
        </div>
        <span className="px-gutter-md py-gutter-xs rounded-full bg-tertiary-95 text-tertiary border-2 border-tertiary-70 font-headline text-label-md">
          {gridSize}×{gridSize}
        </span>
      </header>

      <div className="relative w-full aspect-square rounded-xl overflow-hidden border-4 border-surface-container-high bg-surface-container">
        <img src={theme.image} alt="Selected puzzle preview" className="w-full h-full object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0 grid pointer-events-none"
          style={{ gridTemplate: `repeat(${gridSize}, 1fr) / repeat(${gridSize}, 1fr)` }}
        >
          {Array.from({ length: gridSize * gridSize }, (_, i) => (
            <div key={i} className="border border-white/70" />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-lg bg-surface-container-low flex-wrap gap-gutter-sm">
        <span className="flex items-center gap-gutter-xs font-body text-body-md text-on-surface">
          <Icon name="timer" className="text-sunny-60" />
          Timer:
          <strong className="font-headline text-title-md">{timerMinutes} Min</strong>
        </span>
        <span className="flex items-center gap-gutter-xs font-body text-body-md text-on-surface">
          <Icon name="star" className="text-sunny-60 animate-star" />+10 pts / move
        </span>
      </div>
    </article>
  );
}
