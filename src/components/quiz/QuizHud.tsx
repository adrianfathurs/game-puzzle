import { Icon } from '@/components/ui/Icon';
import { IconButton } from '@/components/ui/IconButton';
import { formatClock } from '@/lib/format';

interface QuizHudProps {
  secondsRemaining: number;
  streak: number;
  score: number;
}

/** Quiz top bar: back home, countdown clock, streak badge, and score. */
export function QuizHud({ secondsRemaining, streak, score }: QuizHudProps) {
  return (
    <header className="flex items-center justify-between gap-gutter-md flex-wrap">
      <div className="flex items-center gap-gutter-md">
        <IconButton icon="arrow_back" label="Back to Home" to="/" />
        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-container-lowest text-primary border-4 border-primary-70 border-b-8 font-headline text-title-md tabular-nums">
          <Icon name="timer" className="text-title-lg" />
          {formatClock(secondsRemaining)}
        </span>
      </div>
      <div className="flex items-center gap-gutter-md">
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-secondary-95 text-secondary border-4 border-secondary-80 border-b-8 font-headline text-title-md">
          <Icon name="local_fire_department" className="text-title-lg" />
          {streak}x Streak!
        </span>
        <span role="status" className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-sunny-container text-on-sunny-container border-4 border-sunny-80 border-b-8 font-headline text-title-md tabular-nums">
          <Icon name="star" className="text-title-lg" />
          {score}
        </span>
      </div>
    </header>
  );
}
