import type { AnswerOutcome } from '@/hooks/useQuizGame';
import type { QuizFact } from '@/data/quizFacts';

interface FactCardProps {
  fact: QuizFact;
  factNumber: number;
  totalFacts: number;
  outcome: AnswerOutcome | null;
}

/** Big illustrated fact card, flipping to feedback after each answer. */
export function FactCard({ fact, factNumber, totalFacts, outcome }: FactCardProps) {
  return (
    <article className="bg-surface-container-lowest rounded-xl border-4 border-surface-dim border-b-8 overflow-hidden flex flex-col">
      <div className="aspect-[4/3] bg-surface-container-high overflow-hidden">
        <img src={fact.image} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="p-gutter-lg flex flex-col gap-gutter-sm text-center">
        <span className="font-body text-label-md text-primary uppercase">
          Fact {factNumber} of {totalFacts}
        </span>
        <h1 className="font-headline text-headline-lg-mobile text-on-surface">{fact.text}</h1>
        {outcome && (
          <p
            role="status"
            className={`font-body text-body-lg ${outcome.wasCorrect ? 'text-tertiary' : 'text-secondary'}`}
          >
            {outcome.wasCorrect ? 'Nice! ' : 'Oops! '}
            {outcome.note}
          </p>
        )}
      </div>
    </article>
  );
}
