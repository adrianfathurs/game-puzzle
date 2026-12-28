import { useCallback, useState } from 'react';
import type { QuizFact } from '@/data/quizFacts';
import { nextStreak, POINTS_PER_CORRECT_ANSWER } from '@/lib/scoring';

export interface AnswerOutcome {
  wasCorrect: boolean;
  note: string;
}

interface QuizGameState {
  factIndex: number;
  score: number;
  streak: number;
  correctCount: number;
  outcome: AnswerOutcome | null;
  isLastFact: boolean;
  answer: (choice: boolean) => void;
  advance: () => void;
}

/**
 * Owns quiz flow: show feedback for ~1.1s, then the caller advances.
 * Streak multiplier grows with each consecutive correct answer.
 */
export function useQuizGame(facts: QuizFact[]): QuizGameState {
  const [factIndex, setFactIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);

  const answer = useCallback(
    (choice: boolean) => {
      if (outcome) return; // ignore double taps while feedback shows
      const fact = facts[factIndex];
      const wasCorrect = choice === fact.answer;
      const newStreak = nextStreak(streak, wasCorrect);
      setStreak(newStreak);
      setOutcome({ wasCorrect, note: fact.note });
      if (wasCorrect) {
        setCorrectCount((prev) => prev + 1);
        setScore((prev) => prev + POINTS_PER_CORRECT_ANSWER * newStreak);
      }
    },
    [facts, factIndex, outcome, streak],
  );

  const advance = useCallback(() => {
    setOutcome(null);
    setFactIndex((prev) => Math.min(prev + 1, facts.length - 1));
  }, [facts.length]);

  return {
    factIndex,
    score,
    streak,
    correctCount,
    outcome,
    isLastFact: factIndex === facts.length - 1,
    answer,
    advance,
  };
}
