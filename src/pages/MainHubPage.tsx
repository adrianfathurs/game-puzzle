import { HubHeader } from '@/components/hub/HubHeader';
import { HubFooter } from '@/components/hub/HubFooter';
import { GameCard } from '@/components/hub/GameCard';
import puzzlePiecesArt from '@/assets/art/card-puzzle-pieces.svg';
import checkXArt from '@/assets/art/card-check-x.svg';

/** Landing screen: pick between the two games. */
export function MainHubPage() {
  return (
    <div className="min-h-screen flex flex-col gap-section px-page-margin py-gutter-lg max-w-6xl mx-auto">
      <HubHeader />
      <main className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <GameCard
          image={puzzlePiecesArt}
          imageAlt="Colorful smiling interlocking puzzle pieces"
          title="Picture Puzzle"
          badgeIcon="extension"
          badgeText="4 Themes"
          description="Snap colorful pieces together before time runs out!"
          playTo="/setup"
        />
        <GameCard
          image={checkXArt}
          imageAlt="Friendly green checkmark and coral red X cartoon characters"
          title="True or False Quiz"
          badgeIcon="bolt"
          badgeText="3 Min Fun"
          description="Guess silly and amazing facts to win big streaks!"
          playTo="/quiz"
        />
      </main>
      <HubFooter />
    </div>
  );
}
