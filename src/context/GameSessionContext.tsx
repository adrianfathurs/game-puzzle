import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { GameResult, PuzzleSettings } from '@/types/game';

interface GameSession {
  settings: PuzzleSettings | null;
  result: GameResult | null;
  setSettings: (settings: PuzzleSettings) => void;
  setResult: (result: GameResult) => void;
}

const GameSessionContext = createContext<GameSession | null>(null);

/** Carries setup choices and the finished-game result between screens. */
export function GameSessionProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<PuzzleSettings | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);

  return (
    <GameSessionContext.Provider value={{ settings, result, setSettings, setResult }}>
      {children}
    </GameSessionContext.Provider>
  );
}

export function useGameSession(): GameSession {
  const session = useContext(GameSessionContext);
  if (!session) throw new Error('useGameSession must be used inside GameSessionProvider');
  return session;
}
