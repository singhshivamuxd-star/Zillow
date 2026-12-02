import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, RotateCcw } from 'lucide-react';
import { PriceRangeSelector } from './PriceRangeSelector';
import { DEFAULT_FILTERS } from '../../context/AppContext';
import { cn } from '../../utils/cn';

const BED_OPTIONS = ['Any', '1+', '2+', '3+', '4+'];
const BATH_OPTIONS = ['Any', '1+', '2+', '3+'];
const TYPE_OPTIONS = ['All', 'House', 'Condo', 'Apartment', 'Townhouse', 'Villa'];
const PARKING_OPTIONS = ['Any', '1+', '2+', '3+'];

export function FilterFormContent({
  initialFilters,
  listingMode,
  onApply,
  onReset,
}) {
  const [draft, setDraft] = useState(initialFilters);

  useEffect(() => {
    setDraft(initialFilters);
  }, [initialFilters]);

  const update = (patch) => setDraft((prev) => ({ ...prev, ...patch }));

  return (
    <div className="space-y-6">
      {/* Price */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-ink">Price Range</h4>
        <PriceRangeSelector
          listingMode={listingMode}
          minPrice={draft.minPrice}
          maxPrice={draft.maxPrice}
          onChange={({ minPrice, maxPrice }) => update({ minPrice, maxPrice })}
        />
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-ink">Bedrooms</h4>
          <div className="flex flex-wrap gap-2">
            {BED_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => update({ beds: opt })}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors',
                  draft.beds === opt
                    ? 'bg-navy text-white border-navy'
                    : 'bg-canvas text-ink-secondary border-line hover:border-primary'
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-ink">Bathrooms</h4>
          <div className="flex flex-wrap gap-2">
            {BATH_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => update({ baths: opt })}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors',
                  draft.baths === opt
                    ? 'bg-navy text-white border-navy'
                    : 'bg-canvas text-ink-secondary border-line hover:border-primary'
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-ink">Property Type</h4>
        <div className="flex flex-wrap gap-2">
          {TYPE_OPTIONS.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => update({ propertyType: type })}
              className={cn(
                'rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors',
                draft.propertyType === type
                  ? 'bg-primary text-white border-primary'
                  : 'bg-canvas text-ink-secondary border-line hover:border-primary'
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Sqft, Lot Size, Year Built */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-ink-secondary mb-1">
            Min Sq Ft
          </label>
          <input
            type="number"
            value={draft.minSqft}
            onChange={(e) => update({ minSqft: e.target.value })}
            placeholder="e.g. 1500"
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-secondary mb-1">
            Min Lot Size (sqft)
          </label>
          <input
            type="number"
            value={draft.minLot}
            onChange={(e) => update({ minLot: e.target.value })}
            placeholder="e.g. 4000"
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-ink-secondary mb-1">
            Built After Year
          </label>
          <input
            type="number"
            value={draft.yearBuilt}
            onChange={(e) => update({ yearBuilt: e.target.value })}
            placeholder="e.g. 2010"
            className="w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Parking */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-ink">Parking Spaces</h4>
        <div className="flex flex-wrap gap-2">
          {PARKING_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => update({ parking: opt })}
              className={cn(
                'rounded-xl px-3.5 py-2 text-xs font-semibold border transition-colors',
                draft.parking === opt
                  ? 'bg-navy text-white border-navy'
                  : 'bg-canvas text-ink-secondary border-line hover:border-primary'
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex items-center justify-between rounded-xl border border-line bg-canvas px-4 py-3 cursor-pointer">
          <span className="text-sm font-medium text-ink">Swimming Pool</span>
          <input
            type="checkbox"
            checked={draft.pool}
            onChange={(e) => update({ pool: e.target.checked })}
            className="h-4 w-4 accent-primary rounded"
          />
        </label>
        <label className="flex items-center justify-between rounded-xl border border-line bg-canvas px-4 py-3 cursor-pointer">
          <span className="text-sm font-medium text-ink">Pet Friendly</span>
          <input
            type="checkbox"
            checked={draft.petFriendly}
            onChange={(e) => update({ petFriendly: e.target.checked })}
            className="h-4 w-4 accent-primary rounded"
          />
        </label>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t border-line">
        <button
          type="button"
          onClick={() => {
            setDraft(DEFAULT_FILTERS);
            onReset?.();
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink hover:bg-canvas transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="flex-1 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover transition-colors shadow-sm"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}

export function FilterBottomSheet({
  open,
  onClose,
  filters,
  listingMode,
  onApply,
  onReset,
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%', opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full sm:max-w-xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-surface p-6 border border-line shadow-elevated"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-line">
              <h3 className="font-editorial text-2xl text-navy">Filter Properties</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-canvas text-ink hover:bg-line/50"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <FilterFormContent
              initialFilters={filters}
              listingMode={listingMode}
              onApply={(next) => {
                onApply(next);
                onClose();
              }}
              onReset={onReset}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
