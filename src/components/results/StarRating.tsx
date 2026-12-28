import { Icon } from '@/components/ui/Icon';

interface StarRatingProps {
  stars: number;
}

/** 1–3 twinkling stars earned for the round. */
export function StarRating({ stars }: StarRatingProps) {
  return (
    <div role="img" aria-label={`${stars} out of 3 stars earned`} className="flex items-center justify-center gap-gutter-md">
      {[1, 2, 3].map((position) => (
        <Icon
          key={position}
          name="star"
          filled={position <= stars}
          className={`text-5xl ${position <= stars ? 'text-sunny-80 animate-star' : 'text-surface-container-highest'}`}
        />
      ))}
    </div>
  );
}
