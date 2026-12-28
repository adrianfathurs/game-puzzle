import { Link } from 'react-router-dom';
import { Icon } from './Icon';

interface IconButtonProps {
  icon: string;
  label: string;
  to?: string;
  onClick?: () => void;
  pressed?: boolean;
}

/** Round icon-only button used for Home, Restart, Peek, and Sound toggles. */
export function IconButton({ icon, label, to, onClick, pressed }: IconButtonProps) {
  const classes = [
    'inline-flex items-center justify-center w-14 h-14 rounded-full',
    'bg-surface-container-lowest text-primary border-4 border-primary-70 border-b-8',
    'hover:bg-primary-95 active:translate-y-1 active:border-b-4',
    'transition-transform duration-button-press cursor-pointer',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary',
  ].join(' ');

  if (to) {
    return (
      <Link to={to} aria-label={label} className={classes}>
        <Icon name={icon} className="text-headline-md" />
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className={classes}
    >
      <Icon name={icon} className="text-headline-md" />
    </button>
  );
}
