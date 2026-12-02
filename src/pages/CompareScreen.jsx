import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ComparePropertyCard } from '../components/marketplace/ComparePropertyCard';
import { EmptyState } from '../components/marketplace/EmptyState';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { cn } from '../utils/cn';

export function CompareScreen() {
  const navigate = useNavigate();
  const { properties, compareIds, toggleCompare } = useApp();
  const [highlightDiff, setHighlightDiff] = useState(true);

  const selected = useMemo(
    () => properties.filter((p) => compareIds.includes(p.id)).slice(0, 3),
    [properties, compareIds]
  );

  const rows = [
    {
      label: 'Price',
      getValue: (p) =>
        `${formatCurrency(p.price)}${p.listingType === 'rent' ? '/mo' : ''}`,
    },
    { label: 'Bedrooms', getValue: (p) => `${p.beds} Beds` },
    { label: 'Bathrooms', getValue: (p) => `${p.baths} Baths` },
    { label: 'Square Footage', getValue: (p) => `${formatNumber(p.sqft)} sqft` },
    { label: 'Property Type', getValue: (p) => p.propertyType },
    { label: 'Year Built', getValue: (p) => String(p.yearBuilt) },
    { label: 'Parking', getValue: (p) => `${p.parking} Spaces` },
    { label: 'Pool', getValue: (p) => (p.pool ? 'Yes' : 'No') },
    { label: 'Pet Friendly', getValue: (p) => (p.petFriendly ? 'Yes' : 'No') },
    {
      label: 'Key Amenities',
      getValue: (p) => p.amenities.slice(0, 3).join(', '),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#DDDDDD] text-[#222222] hover:border-[#222222] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-[22px] sm:text-[26px] font-bold text-[#222222]">
              Compare Properties
            </h1>
            <p className="text-[12px] text-[#717171]">
              Side-by-side comparison (up to 3 properties)
            </p>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl bg-surface border border-line px-3.5 py-2 text-xs font-semibold text-ink cursor-pointer">
          <input
            type="checkbox"
            checked={highlightDiff}
            onChange={(e) => setHighlightDiff(e.target.checked)}
            className="h-4 w-4 accent-primary rounded"
          />
          Highlight Differences
        </label>
      </div>

      {selected.length < 2 ? (
        <EmptyState
          icon={Scale}
          title="Select at least 2 properties to compare"
          description="Go to your Saved properties and tap Compare on up to 3 listings."
          action={
            <button
              type="button"
              onClick={() => navigate('/saved')}
              className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white"
            >
              Go to Saved Properties
            </button>
          }
        />
      ) : (
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[640px] space-y-4">
            {/* Property Header Cards */}
            <div
              className={cn(
                'grid gap-4',
                selected.length === 2 ? 'grid-cols-3' : 'grid-cols-4'
              )}
            >
              <div className="flex items-end p-3 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Feature
              </div>
              {selected.map((prop) => (
                <ComparePropertyCard
                  key={prop.id}
                  property={prop}
                  onRemove={toggleCompare}
                />
              ))}
            </div>

            {/* Comparison Rows */}
            <div className="rounded-2xl bg-surface border border-line overflow-hidden shadow-card divide-y divide-line">
              {rows.map((row) => {
                const values = selected.map((p) => row.getValue(p));
                const allEqual = values.every((v) => v === values[0]);
                const isDiff = highlightDiff && !allEqual;

                return (
                  <div
                    key={row.label}
                    className={cn(
                      'grid gap-4 px-4 py-3.5 text-sm items-center',
                      selected.length === 2 ? 'grid-cols-3' : 'grid-cols-4',
                      isDiff && 'bg-primary-light/35'
                    )}
                  >
                    <div className="font-semibold text-ink-secondary text-xs sm:text-sm">
                      {row.label}
                    </div>
                    {values.map((val, idx) => (
                      <div key={idx} className="font-medium text-ink text-xs sm:text-sm">
                        {val}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
