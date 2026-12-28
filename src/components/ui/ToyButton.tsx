import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'sunny' | 'tertiary' | 'secondary';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-primary-container text-on-primary-container border-primary-30 hover:bg-primary',
  sunny: 'bg-sunny-container text-on-sunny-container border-sunny-60 ring-sunny-80 hover:bg-sunny-80',
  tertiary: 'bg-tertiary-container text-on-tertiary-container border-tertiary-30 hover:bg-tertiary',
  secondary: 'bg-secondary-container text-on-secondary-container border-secondary-30 hover:bg-secondary',
};

interface ToyButtonProps {
  to?: string;
  onClick?: () => void;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  type?: 'button' | 'submit';
}

/** Chunky 3D pressable button (or link) with the solid bottom ledge. */
export function ToyButton({
  to, onClick, variant = 'primary', children, className = '', ariaLabel, type = 'button',
}: ToyButtonProps) {
  const classes = [
    'inline-flex items-center justify-center gap-gutter-md rounded-xl border-4 border-b-8',
    'font-headline font-bold active:translate-y-1 active:border-b-4 cursor-pointer',
    'transition-transform duration-button-press ease-button-press',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary',
    VARIANTS[variant], variant === 'sunny' ? 'ring-4' : '', className,
  ].join(' ');

  if (to) {
    return (
      <Link to={to} aria-label={ariaLabel} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
