import { PictureGuide } from './PictureGuide';
import { MascotTip } from './MascotTip';
import { ToyButton } from '@/components/ui/ToyButton';
import { Icon } from '@/components/ui/Icon';
import type { usePuzzleRound } from '@/hooks/usePuzzleRound';
import type { PuzzleSettings } from '@/types/game';

type Round = ReturnType<typeof usePuzzleRound>;

interface PuzzleSidebarProps {
  settings: PuzzleSettings;
  round: Round;
}

/** Right column: picture guide, Ollie's tip, and the finish button. */
export function PuzzleSidebar({ settings, round }: PuzzleSidebarProps) {
  return (
    <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
      <PictureGuide
        imageUrl={settings.theme.image}
        imageAlt={`${settings.theme.title} Reference`}
        piecesSnapped={round.piecesSnapped}
        totalPieces={round.totalPieces}
      />
      <MascotTip encouragement={round.encouragement} />
      <ToyButton onClick={round.finishNow} to="/results" variant="tertiary" className="w-full py-gutter-md">
        <Icon name="flag" />
        Finish & See Stars!
      </ToyButton>
    </aside>
  );
}
