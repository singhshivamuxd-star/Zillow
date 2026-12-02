import { BedDouble, Bath, Maximize2, MapPin } from 'lucide-react';
import { Card } from '../common/Card';
import { formatCurrency, formatNumber, formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const statusStyles = {
  Active: 'bg-emerald-900/90 text-white',
  Pending: 'bg-bronze text-white',
  Sold: 'bg-charcoal/90 text-white',
};

export function PropertyCard({ property, onSelect, className, isHighlighted = false }) {
  const isRent = property.listingType === 'For Rent';
  const isSold = property.status === 'Sold';

  return (
    <Card
      padding="none"
      interactive
      onClick={() => onSelect?.(property)}
      className={cn(
        'overflow-hidden cursor-pointer group flex flex-col h-full',
        isHighlighted && 'ring-2 ring-bronze border-bronze',
        className
      )}
    >
      {/* Property Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-stone">
        <img
          src={property.image}
          alt={property.address}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              'rounded-button px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider shadow-subtle',
              statusStyles[property.status] || statusStyles.Active
            )}
          >
            {isSold ? 'Sold' : isRent ? 'For Rent' : property.status}
          </span>

          {property.representation && (
            <span className="rounded-button bg-bg-primary/95 backdrop-blur-sm px-2.5 py-1 font-sans text-[11px] font-medium text-charcoal shadow-subtle">
              {property.representation}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-serif text-2xl font-semibold text-charcoal">
              {formatCurrency(property.price)}
              {isRent && (
                <span className="font-sans text-xs font-normal text-charcoal-muted">
                  /mo
                </span>
              )}
            </p>
            {isSold && property.soldDate && (
              <span className="font-sans text-xs text-charcoal-muted">
                Closed {formatDate(property.soldDate)}
              </span>
            )}
          </div>

          <p className="font-sans text-sm font-semibold text-charcoal line-clamp-1">
            {property.address}
          </p>
          <p className="inline-flex items-center gap-1 font-sans text-xs text-charcoal-muted">
            <MapPin className="h-3.5 w-3.5 text-bronze shrink-0" />
            <span>
              {property.city}, {property.state} {property.zip}
            </span>
          </p>
        </div>

        {/* Specs Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border-subtle text-xs font-medium text-charcoal-secondary">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-3.5 w-3.5 text-bronze" />
            {property.beds} Beds
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-3.5 w-3.5 text-bronze" />
            {property.baths} Baths
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-bronze" />
            {formatNumber(property.sqft)} Sq Ft
          </span>
        </div>
      </div>
    </Card>
  );
}
