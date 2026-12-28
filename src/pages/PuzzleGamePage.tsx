import { PuzzleGameLayout } from '@/components/puzzle/PuzzleGameLayout';
import { usePuzzleRound } from '@/hooks/usePuzzleRound';
import { useGameSession } from '@/context/GameSessionContext';
import { Navigate } from 'react-router-dom';

/** Main puzzle screen: guards settings, then renders the game layout. */
export function PuzzleGamePage() {
  const { settings } = useGameSession();
  if (!settings) return <Navigate to="/setup" replace />;
  return <PuzzleGameScreen key={settings.theme.id + settings.gridSize} settings={settings} />;
}

function PuzzleGameScreen({ settings }: { settings: NonNullable<ReturnType<typeof useGameSession>['settings']> }) {
  const round = usePuzzleRound(settings);
  return <PuzzleGameLayout settings={settings} round={round} />;
}
