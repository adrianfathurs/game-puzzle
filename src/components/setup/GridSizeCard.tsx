interface GridSizeCardProps {
  size: number;
  label: string;
  detail: string;
  /** Color of the mini-grid squares (a Tailwind bg-* class). */
  accent: string;
  selected: boolean;
  onSelect: (size: number) => void;
}

/** One tappable difficulty card with a mini grid preview. */
export function GridSizeCard({ size, label, detail, accent, selected, onSelect }: GridSizeCardProps) {
  const base =
    'rounded-lg border-4 border-b-8 p-gutter-md flex flex-col items-center gap-gutter-sm cursor-pointer active:translate-y-1 transition-transform duration-button-press';
  const stateClasses = selected
    ? 'bg-tertiary-95 border-tertiary border-b-tertiary-30'
    : 'bg-surface-container-lowest border-outline-variant border-b-surface-dim';

  return (
    <button
      type="button"
      onClick={() => onSelect(size)}
      aria-pressed={selected}
      className={`${base} ${stateClasses}`}
    >
      <div
        aria-hidden="true"
        className="w-12 h-12 grid gap-0.5 p-1 rounded-sm bg-white/60 border-2 border-surface-container-high"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
      >
        {Array.from({ length: size * size }, (_, i) => (
          <span key={i} className={`rounded-[2px] ${accent}`} />
        ))}
      </div>
      <div className="text-center">
        <span className="block font-headline text-title-md text-on-surface">{label}</span>
        <span className="block font-body text-label-md text-on-surface-variant">{detail}</span>
      </div>
    </button>
  );
}
