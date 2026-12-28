import mascotUrl from '@/assets/art/mascot-owl.svg';
import { Icon } from '@/components/ui/Icon';
import { PillBadge } from '@/components/ui/PillBadge';
import { useState } from 'react';

/** Top bar of the hub: mascot, title, star trophy, and sound toggle. */
export function HubHeader() {
  const [soundOn, setSoundOn] = useState(true);

  return (
    <header className="flex items-center justify-between gap-gutter-md flex-wrap">
      <div className="flex items-center gap-gutter-md">
        <div className="w-20 h-20 rounded-full bg-surface-container-lowest border-4 border-primary-70 border-b-8 overflow-hidden">
          <img src={mascotUrl} alt="Ollie the friendly owl mascot" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            WonderPlay!
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Pick a fun game to play today
          </p>
        </div>
      </div>
      <div className="flex items-center gap-gutter-md">
        <PillBadge icon="emoji_events">120</PillBadge>
        <button
          type="button"
          aria-label="Toggle sound"
          aria-pressed={soundOn}
          onClick={() => setSoundOn((on) => !on)}
          className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-container-lowest text-primary border-4 border-primary-70 border-b-8 hover:bg-primary-95 active:translate-y-1 active:border-b-4 transition-transform duration-button-press cursor-pointer"
        >
          <Icon name={soundOn ? 'volume_up' : 'volume_off'} className="text-headline-md" />
          {soundOn && (
            <span aria-label="Sound on" className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-tertiary-70 border-2 border-surface" />
          )}
        </button>
      </div>
    </header>
  );
}
