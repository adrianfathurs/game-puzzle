import { QuizHud } from '@/components/quiz/QuizHud';
import { FactCard } from '@/components/quiz/FactCard';
import { AnswerButtons } from '@/components/quiz/AnswerButtons';
import { useQuizRound } from '@/hooks/useQuizRound';
import { QUIZ_FACTS } from '@/data/quizFacts';

/** True/False quiz screen: 10 facts against a 3-minute clock. */
export function QuizPage() {
  const round = useQuizRound();
  const fact = QUIZ_FACTS[round.factIndex];

  return (
    <div className="min-h-screen flex flex-col gap-gutter-lg px-page-margin py-gutter-lg max-w-3xl mx-auto">
      <QuizHud secondsRemaining={round.secondsRemaining} streak={round.streak} score={round.score} />
      <main className="flex grow">
        <FactCard
          fact={fact}
          factNumber={round.factIndex + 1}
          totalFacts={round.totalFacts}
          outcome={round.outcome}
        />
      </main>
      <AnswerButtons disabled={round.outcome !== null} onAnswer={round.answer} />
    </div>
  );
}
