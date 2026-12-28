import { PuzzleHud } from './PuzzleHud';
import { PuzzleBoard } from './PuzzleBoard';
import { PuzzleSidebar } from './PuzzleSidebar';
import { PeekModal } from './PeekModal';
import { Icon } from '@/components/ui/Icon';
import type { usePuzzleRound } from '@/hooks/usePuzzleRound';
import type { PuzzleSettings } from '@/types/game';

type Round = ReturnType<typeof usePuzzleRound>;

interface PuzzleGameLayoutProps {
  settings: PuzzleSettings;
  round: Round;
}

/** Full puzzle screen composition: HUD, board, sidebar, and peek modal. */
export function PuzzleGameLayout({ settings, round }: PuzzleGameLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col gap-gutter-lg px-page-margin py-gutter-lg max-w-6xl mx-auto">
      <PuzzleHud
        secondsRemaining={round.secondsRemaining} totalSeconds={round.totalSeconds}
        score={round.score} onRestart={round.restart} onPeek={() => round.setIsPeeking(true)}
      />
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <section className="lg:col-span-8 flex flex-col gap-gutter-md">
          <PuzzleBoard
            tiles={round.tiles}
            gridSize={settings.gridSize}
            imageUrl={settings.theme.image}
            selectedIndex={round.selectedIndex}
            justSnapped={round.justSnapped}
            onSelect={round.selectTile}
          />
          <p className="font-body text-body-md text-on-surface-variant flex items-center gap-gutter-xs">
            <Icon name="touch_app" className="text-primary" />
            Tap two tiles to swap them! Green borders mean a piece is in the right spot.
          </p>
        </section>
        <PuzzleSidebar settings={settings} round={round} />
      </main>
      <PeekModal
        imageUrl={settings.theme.image}
        imageAlt={`Full ${settings.theme.title} Picture`}
        open={round.isPeeking}
        onClose={() => round.setIsPeeking(false)}
      />
    </div>
  );
}
