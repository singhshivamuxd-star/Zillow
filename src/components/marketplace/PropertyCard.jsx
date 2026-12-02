import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatNumber } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export function PropertyCard({
  property,
  layout = 'grid',
  compact = false,
  showCompare = false,
  showTotalPrice = false,
  className,
}) {
  const { savedIds, toggleSaved, compareIds, toggleCompare } = useApp();
  const isSaved = savedIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);
  const isRent = property.listingType === 'rent';
  const isList = layout === 'list';
  const displayPrice = showTotalPrice
    ? isRent
      ? property.price + 150
      : Math.round(property.price * 1.045)
    : property.price;

  return (
    <div
      className={cn(
        'group relative flex transition-all duration-200',
        isList
          ? 'flex-row items-stretch gap-3 rounded-2xl bg-white border border-[#EBEBEB] p-2.5 shadow-card'
          : 'flex-col',
        className
      )}
    >
      {/* Image */}
      <Link
        to={`/property/${property.id}`}
        className={cn(
          'relative overflow-hidden bg-[#F7F7F7] shrink-0 block rounded-2xl',
          isList
            ? 'w-28 min-h-[108px]'
            : compact
              ? 'aspect-[4/3] w-full'
              : 'aspect-square w-full'
        )}
      >
        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Left Guest Favourite / Status Pill */}
        {!isList && (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
            <span className="rounded-full bg-white/95 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-[#222222] shadow-sm">
              {property.status === 'New' ? 'Guest favourite' : property.propertyType}
            </span>
          </div>
        )}

        {/* Pagination Dots */}
        {!isList && property.images.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1">
            {property.images.slice(0, 5).map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  'rounded-full transition-all',
                  idx === 0 ? 'h-1.5 w-1.5 bg-white' : 'h-1 w-1 bg-white/60'
                )}
              />
            ))}
          </div>
        )}
      </Link>

      {/* Favorite Heart Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.85 }}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleSaved(property.id);
        }}
        aria-label={isSaved ? 'Remove from saved' : 'Save property'}
        className={cn(
          'absolute z-10 flex items-center justify-center rounded-full transition-transform hover:scale-110',
          isList ? 'top-3 left-[82px] h-7 w-7' : 'top-2.5 right-2.5 h-7 w-7'
        )}
      >
        <Heart
          className={cn(
            'h-5 w-5 stroke-[1.75] drop-shadow-sm transition-colors',
            isSaved
              ? 'fill-[#FF385C] text-[#FF385C]'
              : 'fill-[#222222]/45 text-white'
          )}
        />
      </motion.button>

      {/* Metadata Stack (Name & Price only) */}
      <div className={cn('flex flex-1 flex-col justify-between min-w-0', !isList && 'pt-2')}>
        <Link to={`/property/${property.id}`} className="block space-y-0.5 min-w-0">
          <h3 className="text-[13px] font-semibold text-[#222222] truncate">
            {property.title}
          </h3>
          <p className="text-[12px] text-[#717171] truncate">
            <span>{formatCurrency(displayPrice)}</span>
            {showTotalPrice && (
              <span>{isRent ? '/mo incl. fees' : ' incl. taxes'}</span>
            )}
            {!showTotalPrice && isRent && <span>/mo</span>}
            <span> · ★ {property.rating || '4.9'}</span>
          </p>
        </Link>

        {showCompare && (
          <button
            type="button"
            onClick={() => toggleCompare(property.id)}
            className={cn(
              'mt-1.5 inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors',
              isCompared
                ? 'border-[#222222] bg-[#222222] text-white'
                : 'border-[#DDDDDD] bg-white text-[#222222] hover:border-[#222222]'
            )}
          >
            {isCompared && <Check className="h-3.5 w-3.5" />}
            {isCompared ? 'Comparing' : 'Compare'}
          </button>
        )}
      </div>
    </div>
  );
}
