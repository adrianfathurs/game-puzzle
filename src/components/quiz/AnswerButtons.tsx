import { Icon } from '@/components/ui/Icon';

interface AnswerButtonsProps {
  disabled: boolean;
  onAnswer: (choice: boolean) => void;
}

/** The two oversized TRUE / FALSE arcade buttons. */
export function AnswerButtons({ disabled, onAnswer }: AnswerButtonsProps) {
  const base =
    'flex-1 inline-flex items-center justify-center gap-gutter-md py-gutter-lg rounded-xl border-4 border-b-8 font-headline text-headline-md active:translate-y-1 active:border-b-4 transition-transform duration-button-press ease-button-press cursor-pointer disabled:opacity-60 disabled:cursor-default focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary';

  return (
    <div className="flex gap-gutter-lg">
      <button type="button" disabled={disabled} onClick={() => onAnswer(true)} className={`${base} bg-tertiary-container text-on-tertiary-container border-tertiary-30 hover:bg-tertiary`}>
        <Icon name="check_circle" className="text-title-lg" />
        TRUE ✓
      </button>
      <button type="button" disabled={disabled} onClick={() => onAnswer(false)} className={`${base} bg-secondary-container text-on-secondary-container border-secondary-30 hover:bg-secondary`}>
        <Icon name="cancel" className="text-title-lg" />
        FALSE ✗
      </button>
    </div>
  );
}
