import { useCallback, useEffect } from 'react';
import { useQuizGame } from './useQuizGame';
import { useCountdown } from './useCountdown';
import { QUIZ_FACTS, QUIZ_TOTAL_SECONDS } from '@/data/quizFacts';
import { computeQuizStars } from '@/lib/scoring';
import { useGameSession } from '@/context/GameSessionContext';
import { audio } from '@/audio/audioController';
import { useNavigate } from 'react-router-dom';

/**
 * Composes the quiz game and its countdown into one round:
 * finishing (last fact answered or time-up) stores the result and moves on.
 */
export function useQuizRound() {
  const quiz = useQuizGame(QUIZ_FACTS);
  const { setResult } = useGameSession();
  const navigate = useNavigate();

  const finish = useCallback(
    (finalScore: number, finalCorrect: number, finalStreak: number) => {
      setResult({
        game: 'quiz',
        score: finalScore,
        correctAnswers: finalCorrect,
        totalQuestions: QUIZ_FACTS.length,
        bestStreak: finalStreak,
        stars: computeQuizStars(finalCorrect, QUIZ_FACTS.length),
      });
      navigate('/results');
    },
    [navigate, setResult],
  );

  const { secondsRemaining } = useCountdown(QUIZ_TOTAL_SECONDS, () =>
    finish(quiz.score, quiz.correctCount, quiz.streak),
  );

  // Sound cue right after each answer.
  useEffect(() => {
    if (!quiz.outcome) return;
    if (quiz.outcome.wasCorrect) audio.correct();
    else audio.wrong();
  }, [quiz.outcome]);

  // Show feedback ~1.1s, then advance (or finish on the last fact).
  // Outcome is the only dependency: score/streak were updated in the same
  // click, so this closure always sees the final values for the round.
  useEffect(() => {
    if (!quiz.outcome) return;
    const id = setTimeout(() => {
      if (quiz.isLastFact) finish(quiz.score, quiz.correctCount, quiz.streak);
      else quiz.advance();
    }, 1100);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quiz.outcome]);

  return { ...quiz, secondsRemaining, totalFacts: QUIZ_FACTS.length };
}
