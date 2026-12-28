import { Icon } from '@/components/ui/Icon';
import { formatClock } from '@/lib/format';

interface TimerBarProps {
  secondsRemaining: number;
  totalSeconds: number;
}

/** Animated countdown bar that turns coral when time is running low. */
export function TimerBar({ secondsRemaining, totalSeconds }: TimerBarProps) {
  const fraction = totalSeconds > 0 ? secondsRemaining / totalSeconds : 0;
  const isLow = fraction <= 0.25;

  return (
    <div className="flex items-center gap-gutter-sm grow max-w-md">
      <Icon name="timer" className="text-primary text-title-lg" />
      <div className="grow h-6 rounded-full bg-surface-container-high border-2 border-surface-dim overflow-hidden">
        <div
          role="progressbar"
          aria-label="Time remaining"
          aria-valuemin={0}
          aria-valuemax={totalSeconds}
          aria-valuenow={secondsRemaining}
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${
            isLow ? 'bg-secondary-container' : 'bg-primary-container'
          }`}
          style={{ width: `${fraction * 100}%` }}
        />
      </div>
      <span className="font-headline text-title-md tabular-nums">{formatClock(secondsRemaining)}</span>
    </div>
  );
}
