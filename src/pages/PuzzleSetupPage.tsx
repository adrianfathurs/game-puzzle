import { useState } from 'react';
import { SetupHeader } from '@/components/setup/SetupHeader';
import { ThemePicker } from '@/components/setup/ThemePicker';
import { GridSizePicker } from '@/components/setup/GridSizePicker';
import { TimerPicker } from '@/components/setup/TimerPicker';
import { PreviewCard } from '@/components/setup/PreviewCard';
import { ToyButton } from '@/components/ui/ToyButton';
import { Icon } from '@/components/ui/Icon';
import { DEFAULT_SETTINGS } from '@/data/puzzleThemes';
import { useGameSession } from '@/context/GameSessionContext';

/** Setup screen: pick picture, grid size, and timer, then start. */
export function PuzzleSetupPage() {
  const { setSettings } = useGameSession();
  const [settings, setLocalSettings] = useState(DEFAULT_SETTINGS);

  const update = (patch: Partial<typeof settings>) => setLocalSettings((prev) => ({ ...prev, ...patch }));

  return (
    <div className="min-h-screen flex flex-col gap-gutter-lg px-page-margin py-gutter-lg max-w-6xl mx-auto">
      <SetupHeader />
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <ThemePicker selected={settings.theme} onSelect={(theme) => update({ theme })} />
          <GridSizePicker selected={settings.gridSize} onSelect={(gridSize) => update({ gridSize })} />
          <TimerPicker selected={settings.timerMinutes} onSelect={(timerMinutes) => update({ timerMinutes })} />
        </div>
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <PreviewCard settings={settings} />
          <ToyButton
            variant="sunny"
            onClick={() => setSettings(settings)}
            to="/play"
            className="w-full py-gutter-lg"
          >
            <Icon name="auto_awesome" className="text-headline-md text-sunny animate-star" />
            Start Puzzle!
            <Icon name="play_circle" className="text-headline-md text-sunny" />
          </ToyButton>
        </aside>
      </main>
    </div>
  );
}
