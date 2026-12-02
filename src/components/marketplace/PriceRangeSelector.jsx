import { cn } from '../../utils/cn';

const SALE_PRESETS = [
  { label: 'Any', min: '', max: '' },
  { label: 'Under $1M', min: '', max: '1000000' },
  { label: '$1M – $1.8M', min: '1000000', max: '1800000' },
  { label: '$1.8M+', min: '1800000', max: '' },
];

const RENT_PRESETS = [
  { label: 'Any', min: '', max: '' },
  { label: 'Under $3,200', min: '', max: '3200' },
  { label: '$3,200 – $4,000', min: '3200', max: '4000' },
  { label: '$4,000+', min: '4000', max: '' },
];

export function PriceRangeSelector({
  listingMode = 'sale',
  minPrice,
  maxPrice,
  onChange,
}) {
  const presets = listingMode === 'rent' ? RENT_PRESETS : SALE_PRESETS;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-ink-secondary mb-1">
            Min Price
          </label>
          <input
            type="number"
            value={minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value, maxPrice })}
            placeholder={listingMode === 'rent' ? '$1,500' : '$500,000'}
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-secondary mb-1">
            Max Price
          </label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => onChange({ minPrice, maxPrice: e.target.value })}
            placeholder={listingMode === 'rent' ? '$5,000' : '$2,500,000'}
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => {
          const active = minPrice === p.min && maxPrice === p.max;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => onChange({ minPrice: p.min, maxPrice: p.max })}
              className={cn(
                'rounded-xl px-3 py-1.5 text-xs font-medium border transition-colors',
                active
                  ? 'bg-primary text-white border-primary'
                  : 'bg-canvas text-ink-secondary border-line hover:border-primary/40'
              )}
            >
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
