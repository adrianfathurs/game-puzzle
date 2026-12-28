import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface PillBadgeProps {
  icon?: string;
  children: ReactNode;
  tone?: 'sunny' | 'tertiary' | 'secondary';
}

const TONES = {
  sunny: 'bg-sunny-container text-on-sunny-container border-sunny-80 border-b-sunny-60',
  tertiary: 'bg-tertiary-95 text-tertiary border-tertiary-70',
  secondary: 'bg-secondary-95 text-secondary border-secondary-80',
};

/** Chunky pill badge for scores, streaks, and screen labels. */
export function PillBadge({ icon, children, tone = 'sunny' }: PillBadgeProps) {
  const withLedge = tone === 'sunny';
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full border-4 font-headline text-title-md ${TONES[tone]} ${withLedge ? 'border-b-8' : ''}`}
    >
      {icon && <Icon name={icon} className="text-title-lg" />}
      {children}
    </span>
  );
}
