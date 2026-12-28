import mascotUrl from '@/assets/art/mascot-owl.svg';
import type { GameResult } from '@/types/game';
import { StarRating } from './StarRating';
import { ScorePanel } from './ScorePanel';
import { ToyButton } from '@/components/ui/ToyButton';
import { Icon } from '@/components/ui/Icon';

interface CelebrationCardProps {
  result: GameResult;
}

const HEADLINES: Record<number, string> = {
  1: 'Good Try!',
  2: 'Well Done!',
  3: 'Awesome Job!',
};

/** The joyful results card: mascot, stars, score, and action buttons. */
export function CelebrationCard({ result }: CelebrationCardProps) {
  const headline = HEADLINES[result.stars] ?? 'Good Try!';

  return (
    <main
      role="dialog"
      aria-labelledby="celebration-title"
      className="relative z-10 m-auto max-w-xl bg-surface-container-lowest rounded-2xl border-4 border-surface-dim border-b-8 p-gutter-xl flex flex-col items-center gap-gutter-lg text-center"
    >
      <img src={mascotUrl} alt="Ollie the owl cheering for you" className="w-28 h-28 rounded-full border-4 border-sunny-80 border-b-8 bg-sunny-95" />
      <StarRating stars={result.stars} />
      <header className="flex flex-col gap-gutter-xs">
        <h1 id="celebration-title" className="font-headline text-headline-lg-mobile text-primary">{headline}</h1>
        <p className="font-body text-body-md text-on-surface-variant">
          You earned {result.stars} shiny star{result.stars > 1 ? 's' : ''} for your great moves!
        </p>
      </header>
      <ScorePanel result={result} />
      <footer className="w-full flex gap-gutter-md justify-center flex-wrap">
        <ToyButton to="/setup" variant="sunny" className="py-gutter-md grow">
          <Icon name="replay" className="text-title-lg" />
          Play Again
        </ToyButton>
        <ToyButton to="/" variant="primary" className="py-gutter-md grow">
          <Icon name="home" className="text-title-lg" />
          Home
        </ToyButton>
      </footer>
    </main>
  );
}
