import { useEffect } from 'react';
import { Icon } from '@/components/ui/Icon';

interface PeekModalProps {
  imageUrl: string;
  imageAlt: string;
  open: boolean;
  onClose: () => void;
}

/** Dialog showing the full picture while the timer keeps running. */
export function PeekModal({ imageUrl, imageAlt, open, onClose }: PeekModalProps) {
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-page-margin">
      <dialog open aria-label="Full Picture" className="m-auto bg-surface-container-lowest rounded-xl border-4 border-surface-dim border-b-8 p-gutter-lg flex flex-col gap-gutter-md max-w-lg w-full">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-title-lg text-on-surface">Full Picture</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close peek"
            className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface-variant border-2 border-outline-variant flex items-center justify-center cursor-pointer hover:bg-surface-container-high"
          >
            <Icon name="close" />
          </button>
        </header>
        <img src={imageUrl} alt={imageAlt} className="rounded-lg w-full aspect-square object-cover border-4 border-surface-container-high" />
        <button
          type="button"
          onClick={onClose}
          className="w-full py-gutter-md rounded-xl bg-primary-container text-on-primary-container border-4 border-primary-30 border-b-8 font-headline text-title-md hover:bg-primary active:translate-y-1 active:border-b-4 transition-transform duration-button-press cursor-pointer"
        >
          Back to Puzzle
        </button>
      </dialog>
    </div>
  );
}
