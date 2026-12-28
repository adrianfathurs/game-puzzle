import mascotUrl from '@/assets/art/mascot-owl.svg';
import type { Encouragement } from '@/types/puzzle';

const TIPS: Record<Encouragement, string> = {
  select: 'Tap two tiles to swap them!',
  snap: 'Sparkle snap! +10 stars!',
  swap: 'Great swap! Keep looking!',
};

interface MascotTipProps {
  encouragement: Encouragement;
}

/** Ollie the owl cheering the player on with a short tip. */
export function MascotTip({ encouragement }: MascotTipProps) {
  return (
    <div className="flex items-center gap-gutter-md p-gutter-md rounded-xl bg-sunny-95 border-4 border-sunny-80 border-b-8">
      <img src={mascotUrl} alt="Ollie the owl" className="w-16 h-16 rounded-full border-4 border-surface-container-lowest shrink-0" />
      <div className="min-w-0">
        <p className="font-headline text-title-md text-on-sunny-container truncate">{TIPS[encouragement]}</p>
        <p className="font-body text-label-md text-on-surface-variant">Every right snap earns +10 stars!</p>
      </div>
    </div>
  );
}
