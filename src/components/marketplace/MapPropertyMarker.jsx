import { formatCurrency } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export function MapPropertyMarker({ price, listingType, selected, onClick }) {
  const shortPrice =
    listingType === 'rent'
      ? `${formatCurrency(price)}/mo`
      : price >= 1000000
        ? `$${(price / 1000000).toFixed(2)}M`
        : `$${Math.round(price / 1000)}K`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full px-3 py-1 text-xs font-bold shadow-card border transition-transform',
        selected
          ? 'bg-navy text-white border-white scale-110 z-10'
          : 'bg-surface text-ink border-line hover:border-primary hover:scale-105'
      )}
    >
      {shortPrice}
    </button>
  );
}
