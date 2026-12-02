import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export function ComparePropertyCard({ property, onRemove }) {
  return (
    <div className="relative rounded-2xl bg-surface border border-line overflow-hidden shadow-card">
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(property.id)}
          aria-label={`Remove ${property.title} from compare`}
          className="absolute top-2.5 right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm hover:bg-surface"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <Link to={`/property/${property.id}`} className="block">
        <img
          src={property.images[0]}
          alt={property.title}
          className="h-36 w-full object-cover"
        />
        <div className="p-3.5 space-y-1">
          <p className="font-editorial text-xl text-navy">
            {formatCurrency(property.price)}
            {property.listingType === 'rent' && (
              <span className="font-sans text-xs text-ink-secondary">/mo</span>
            )}
          </p>
          <p className="text-xs font-semibold text-ink line-clamp-1">{property.address}</p>
          <p className="text-[11px] text-ink-secondary">
            {property.city}, {property.state}
          </p>
        </div>
      </Link>
    </div>
  );
}
