import { Icon } from '@/components/ui/Icon';
import { ToyButton } from '@/components/ui/ToyButton';

interface GameCardProps {
  image: string;
  imageAlt: string;
  title: string;
  badgeIcon: string;
  badgeText: string;
  description: string;
  playTo: string;
}

/** Big tappable game-selection card on the main hub. */
export function GameCard({
  image,
  imageAlt,
  title,
  badgeIcon,
  badgeText,
  description,
  playTo,
}: GameCardProps) {
  return (
    <article className="bg-surface-container-lowest rounded-xl border-4 border-surface-dim border-b-8 overflow-hidden flex flex-col">
      <div className="aspect-[5/3] overflow-hidden border-b-4 border-surface-container-high">
        <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-sm grow">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">{title}</h2>
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 rounded-full bg-primary-95 text-primary border-2 border-primary-70 font-body text-label-sm">
            <Icon name={badgeIcon} className="text-label-md" />
            {badgeText}
          </span>
        </header>
        <p className="font-body text-body-md text-on-surface-variant">{description}</p>
      </div>
      <footer className="px-gutter-lg pb-gutter-lg">
        <ToyButton to={playTo} variant="primary" className="w-full py-gutter-md">
          <Icon name="play_arrow" className="text-title-lg" />
          Play!
        </ToyButton>
      </footer>
    </article>
  );
}
