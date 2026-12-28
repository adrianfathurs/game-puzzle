import { IconButton } from '@/components/ui/IconButton';
import { PillBadge } from '@/components/ui/PillBadge';

/** Header of the Puzzle Setup screen with back button and mode badge. */
export function SetupHeader() {
  return (
    <header className="flex items-center justify-between gap-gutter-md flex-wrap">
      <div className="flex items-center gap-gutter-md">
        <IconButton icon="arrow_back" label="Back to Home" to="/" />
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
            Pick Your Puzzle!
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Choose a picture, grid size, and timer
          </p>
        </div>
      </div>
      <PillBadge icon="extension">Picture Puzzle</PillBadge>
    </header>
  );
}
