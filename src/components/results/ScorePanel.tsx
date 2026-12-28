import type { GameResult } from '@/types/game';
import { Icon } from '@/components/ui/Icon';

function detailLines(result: GameResult): string[] {
  if (result.game === 'puzzle') {
    return [
      `${result.piecesSnapped} / ${result.totalPieces} Pieces Snapped`,
      `+${result.timeBonus} Time Bonus`,
    ];
  }
  return [
    `${result.correctAnswers} / ${result.totalQuestions} Correct Answers`,
    `${result.bestStreak}x Best Streak`,
  ];
}

/** Final score box with per-game detail lines. */
export function ScorePanel({ result }: { result: GameResult }) {
  return (
    <section className="w-full rounded-xl bg-surface-container-low border-4 border-surface-dim border-b-8 p-gutter-md flex flex-col gap-gutter-sm">
      <span className="font-body text-label-md text-on-surface-variant uppercase">Final Score</span>
      <div className="flex items-center justify-center gap-gutter-sm font-headline text-display-lg-mobile text-sunny tabular-nums">
        <Icon name="emoji_events" className="text-title-lg" />
        {result.score}
      </div>
      <div className="flex items-center justify-center gap-gutter-md font-body text-label-md text-on-surface-variant flex-wrap">
        {detailLines(result).map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </section>
  );
}
