import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Search, MapPin, Minus, Plus } from 'lucide-react';
import { cn } from '../../utils/cn';

const REGIONS = [
  { label: "I'm flexible", sub: 'All Florida' },
  { label: 'Tampa Bay', sub: 'Hillsborough & Pinellas' },
  { label: 'St. Petersburg', sub: 'Waterfront & Downtown' },
  { label: 'Clearwater', sub: 'Beach & Coastal' },
  { label: 'Sarasota', sub: 'Gulf Coast' },
];

export function SearchOverlay({
  isOpen,
  onClose,
  searchQuery,
  onSearchChange,
  listingMode,
  onListingModeChange,
  beds,
  onBedsChange,
}) {
  const [activeStep, setActiveStep] = useState('where');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F7F7F7]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 pt-4 pb-3">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#DDDDDD] text-[#222222] shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-6">
              {[
                { label: 'Buy', value: 'sale' },
                { label: 'Rent', value: 'rent' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => onListingModeChange(tab.value)}
                  className={cn(
                    'pb-1.5 text-[15px] font-semibold transition-colors border-b-2',
                    listingMode === tab.value
                      ? 'border-[#222222] text-[#222222]'
                      : 'border-transparent text-[#717171]'
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="w-8" />
          </div>

          {/* Accordion Steps */}
          <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-3">
            {/* Step 1: Where */}
            <motion.div
              layout
              className="rounded-3xl bg-white p-5 shadow-elevated border border-[#EBEBEB]"
            >
              <button
                type="button"
                onClick={() => setActiveStep('where')}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-[22px] font-bold text-[#222222]">Where to?</span>
                {activeStep !== 'where' && (
                  <span className="text-[14px] font-semibold text-[#222222]">
                    {searchQuery || "I'm flexible"}
                  </span>
                )}
              </button>

              <AnimatePresence initial={false}>
                {activeStep === 'where' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#DDDDDD] bg-white px-3.5 py-3">
                      <Search className="h-4 w-4 text-[#222222] shrink-0" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search city, neighborhood, or ZIP"
                        className="w-full bg-transparent text-[14px] text-[#222222] placeholder:text-[#717171] focus:outline-none"
                      />
                    </div>

                    <div className="mt-4 flex gap-3 overflow-x-auto no-scrollbar pb-1">
                      {REGIONS.map((region) => {
                        const selected =
                          (region.label === "I'm flexible" && !searchQuery) ||
                          searchQuery.toLowerCase() === region.label.toLowerCase();
                        return (
                          <button
                            key={region.label}
                            type="button"
                            onClick={() =>
                              onSearchChange(
                                region.label === "I'm flexible" ? '' : region.label
                              )
                            }
                            className={cn(
                              'shrink-0 w-32 rounded-2xl border p-3 text-left transition-all',
                              selected
                                ? 'border-[#222222] bg-[#F7F7F7]'
                                : 'border-[#DDDDDD] bg-white hover:border-[#222222]'
                            )}
                          >
                            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7F7] border border-[#EBEBEB]">
                              <MapPin className="h-5 w-5 text-[#FF385C]" />
                            </div>
                            <p className="text-[13px] font-semibold text-[#222222] truncate">
                              {region.label}
                            </p>
                            <p className="text-[11px] text-[#717171] truncate">{region.sub}</p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Step 2: Bedrooms */}
            <motion.div
              layout
              className="rounded-3xl bg-white p-5 shadow-card border border-[#EBEBEB]"
            >
              <button
                type="button"
                onClick={() => setActiveStep('beds')}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="text-[16px] font-semibold text-[#222222]">Bedrooms</span>
                <span className="text-[14px] font-semibold text-[#717171]">
                  {beds > 0 ? `${beds}+ beds` : 'Any'}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {activeStep === 'beds' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 flex items-center justify-between pt-2 border-t border-[#EBEBEB]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#222222]">Minimum beds</p>
                        <p className="text-[13px] text-[#717171]">Filter by bedroom count</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onBedsChange(Math.max(0, beds - 1))}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDDDDD] text-[#222222] disabled:opacity-40"
                          disabled={beds === 0}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-[15px] font-semibold text-[#222222]">
                          {beds}
                        </span>
                        <button
                          type="button"
                          onClick={() => onBedsChange(Math.min(6, beds + 1))}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDDDDD] text-[#222222]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Sticky Footer */}
          <div className="fixed bottom-0 inset-x-0 flex items-center justify-between bg-white border-t border-[#EBEBEB] px-6 py-3.5 pb-safe">
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onBedsChange(0);
              }}
              className="text-[15px] font-semibold text-[#222222] underline"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF385C] hover:bg-[#E31C5F] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors"
            >
              <Search className="h-4 w-4 stroke-[2.5]" />
              Search
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
