import { CelebrationCard } from '@/components/results/CelebrationCard';
import { Confetti } from '@/components/results/Confetti';
import { useGameSession } from '@/context/GameSessionContext';
import { Navigate } from 'react-router-dom';

/** Celebration screen after either game finishes. */
export function ResultsPage() {
  const { result } = useGameSession();
  if (!result) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen flex px-page-margin py-gutter-lg">
      <Confetti />
      <CelebrationCard result={result} />
    </div>
  );
}
