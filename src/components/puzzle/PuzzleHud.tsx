import { IconButton } from '@/components/ui/IconButton';
import { Icon } from '@/components/ui/Icon';
import { TimerBar } from './TimerBar';

interface PuzzleHudProps {
  secondsRemaining: number;
  totalSeconds: number;
  score: number;
  onRestart: () => void;
  onPeek: () => void;
}

/** Top HUD: home, restart, countdown bar, live score, and peek button. */
export function PuzzleHud({ secondsRemaining, totalSeconds, score, onRestart, onPeek }: PuzzleHudProps) {
  return (
    <header className="flex items-center justify-between gap-gutter-md flex-wrap">
      <div className="flex items-center gap-gutter-sm">
        <IconButton icon="home" label="Home" to="/" />
        <IconButton icon="refresh" label="Restart puzzle" onClick={onRestart} />
      </div>
      <TimerBar secondsRemaining={secondsRemaining} totalSeconds={totalSeconds} />
      <div className="flex items-center gap-gutter-md">
        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-tertiary-95 text-tertiary border-4 border-tertiary-70 border-b-8 font-headline text-title-md tabular-nums"
        >
          <Icon name="star" className="text-title-lg" />
          {score}
        </span>
        <button
          type="button"
          onClick={onPeek}
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-surface-container-lowest text-primary border-4 border-primary-70 border-b-8 font-headline text-label-lg hover:bg-primary-95 active:translate-y-1 active:border-b-4 transition-transform duration-button-press cursor-pointer"
        >
          <Icon name="visibility" />
          Peek Image
        </button>
      </div>
    </header>
  );
}
