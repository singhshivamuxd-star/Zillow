import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Displays a 5-star visual rating with optional numeric score and review count.
 */
export function RatingStars({
  rating = 5,
  reviewCount,
  size = 'sm',
  showScore = true,
  className,
  onClick,
}) {
  const starSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  const filledCount = Math.round(rating);

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2',
        onClick && 'cursor-pointer hover:opacity-80 transition-opacity',
        className
      )}
      aria-label={`Rated ${rating} out of 5 stars${reviewCount ? ` from ${reviewCount} reviews` : ''}`}
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, idx) => {
          const isFilled = idx < filledCount;
          return (
            <Star
              key={idx}
              className={cn(
                starSize,
                isFilled
                  ? 'fill-bronze text-bronze'
                  : 'fill-border-subtle text-border-strong'
              )}
            />
          );
        })}
      </div>

      {showScore && (
        <span className="font-sans text-sm font-semibold text-charcoal">
          {rating.toFixed(1)}
        </span>
      )}

      {typeof reviewCount === 'number' && (
        <span className="font-sans text-sm text-charcoal-muted">
          ({reviewCount} reviews)
        </span>
      )}
    </Wrapper>
  );
}
