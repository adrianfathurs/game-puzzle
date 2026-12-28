import { Icon } from '@/components/ui/Icon';
import { TIMER_OPTIONS } from '@/data/puzzleThemes';

interface TimerPickerProps {
  selected: number;
  onSelect: (minutes: number) => void;
}

/** Step 3: countdown length, shown as chunky pill buttons. */
export function TimerPicker({ selected, onSelect }: TimerPickerProps) {
  return (
    <section className="flex flex-col gap-gutter-sm">
      <h2 className="font-headline text-title-lg text-on-surface flex items-center gap-gutter-sm">
        <Icon name="timer" className="text-secondary" />
        3. Choose Timer
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
        {TIMER_OPTIONS.map((minutes) => {
          const isSelected = selected === minutes;
          return (
            <button
              key={minutes}
              type="button"
              onClick={() => onSelect(minutes)}
              aria-pressed={isSelected}
              className={`px-gutter-md py-gutter-md rounded-full border-4 border-b-8 font-headline text-title-md cursor-pointer active:translate-y-1 transition-transform duration-button-press ${
                isSelected
                  ? 'bg-sunny-container text-on-sunny-container border-sunny-60 border-b-sunny'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant border-b-surface-dim'
              }`}
            >
              {minutes} Min
            </button>
          );
        })}
      </div>
    </section>
  );
}
