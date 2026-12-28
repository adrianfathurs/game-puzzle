import { useCallback, useEffect, useState } from 'react';
import { usePuzzleGame } from './usePuzzleGame';
import { useCountdown } from './useCountdown';
import { computePuzzleStars, computeTimeBonus } from '@/lib/scoring';
import { useGameSession } from '@/context/GameSessionContext';
import { audio } from '@/audio/audioController';
import { useNavigate } from 'react-router-dom';
import type { PuzzleSettings } from '@/types/game';

/**
 * Composes the board and the countdown into one round:
 * finishing (solved or time-up) stores the result and moves on.
 */
export function usePuzzleRound(settings: PuzzleSettings) {
  const game = usePuzzleGame(settings.gridSize);
  const { setResult } = useGameSession();
  const navigate = useNavigate();
  const [isPeeking, setIsPeeking] = useState(false);
  const totalSeconds = settings.timerMinutes * 60;

  // Cheer for every swap; a brighter blip when a piece snaps into place.
  useEffect(() => {
    if (game.encouragement === 'snap') audio.snap();
    else if (game.encouragement === 'swap') audio.correct();
  }, [game.encouragement]);

  const finish = useCallback(
    (solved: boolean, secondsRemaining: number) => {
      const timeBonus = computeTimeBonus(secondsRemaining, solved);
      setResult({
        game: 'puzzle',
        themeTitle: settings.theme.title,
        score: game.score + timeBonus,
        piecesSnapped: solved ? game.totalPieces : game.piecesSnapped,
        totalPieces: game.totalPieces,
        timeBonus,
        stars: computePuzzleStars(solved, game.piecesSnapped, game.totalPieces),
        solved,
      });
      navigate('/results');
    },
    [game.score, game.piecesSnapped, game.totalPieces, navigate, setResult, settings.theme.title],
  );

  const { secondsRemaining } = useCountdown(totalSeconds, () => finish(false, 0));

  useEffect(() => {
    if (game.solved) finish(true, secondsRemaining);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.solved]);

  const finishNow = useCallback(() => finish(game.solved, secondsRemaining), [finish, game.solved, secondsRemaining]);

  return { ...game, secondsRemaining, totalSeconds, isPeeking, setIsPeeking, finishNow };
}
