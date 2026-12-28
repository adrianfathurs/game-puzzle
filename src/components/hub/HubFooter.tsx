import { Icon } from '@/components/ui/Icon';

/** Encouraging footer line under the game cards. */
export function HubFooter() {
  return (
    <footer className="flex items-center justify-center gap-gutter-md text-on-surface-variant">
      <Icon name="star" className="text-sunny-80 animate-star" />
      <p className="font-body text-body-md">Ages 4–9 • Tap any big card to start playing!</p>
      <Icon name="star" className="text-sunny-80 animate-star" />
    </footer>
  );
}
