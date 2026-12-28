import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { audio } from '@/audio/audioController';

interface SoundControls {
  soundOn: boolean;
  toggleSound: () => void;
}

const SoundContext = createContext<SoundControls | null>(null);

/**
 * Global sound switch. Browsers block audio until a user gesture, so the
 * tune starts on the first tap anywhere while sound is on.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundOn, setSoundOn] = useState(true);
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  useEffect(() => {
    const unlock = () => {
      if (soundOnRef.current) audio.startMusic();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    return () => window.removeEventListener('pointerdown', unlock);
  }, []);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      audio.setEnabled(next);
      return next;
    });
  };

  return <SoundContext.Provider value={{ soundOn, toggleSound }}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundControls {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used inside SoundProvider');
  return context;
}
