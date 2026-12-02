import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Map as MapIcon,
  Sparkles,
  Home,
  Building2,
  Building,
  Warehouse,
  Palmtree,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { filterProperties, sortProperties } from '../utils/filterProperties';
import { SearchBar } from '../components/marketplace/SearchBar';
import { SearchOverlay } from '../components/marketplace/SearchOverlay';
import { FilterChips } from '../components/marketplace/FilterChips';
import { FilterBottomSheet } from '../components/marketplace/FilterBottomSheet';
import { PropertyCard } from '../components/marketplace/PropertyCard';
import { EmptyState } from '../components/marketplace/EmptyState';
import { cn } from '../utils/cn';

const TYPE_CHIPS = [
  { label: 'All', value: 'All', icon: Sparkles },
  { label: 'House', value: 'House', icon: Home },
  { label: 'Condo', value: 'Condo', icon: Building2 },
  { label: 'Apartment', value: 'Apartment', icon: Building },
  { label: 'Townhouse', value: 'Townhouse', icon: Warehouse },
  { label: 'Villa', value: 'Villa', icon: Palmtree },
];

export function ExploreScreen() {
  const navigate = useNavigate();
  const {
    properties,
    listingMode,
    setListingMode,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    resetFilters,
  } = useApp();

  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [showTotalPrice, setShowTotalPrice] = useState(false);

  const availableChips = useMemo(() => {
    const modeProps = properties.filter((p) => p.listingType === listingMode);
    const types = new Set(modeProps.map((p) => p.propertyType));
    return TYPE_CHIPS.filter((c) => c.value === 'All' || types.has(c.value));
  }, [properties, listingMode]);

  const results = useMemo(() => {
    const filtered = filterProperties(properties, { listingMode, searchQuery, filters });
    return sortProperties(filtered, sortBy);
  }, [properties, listingMode, searchQuery, filters, sortBy]);

  return (
    <div className="px-4 pt-2 pb-24 space-y-3.5">
      {/* Top Row: Buy/Rent Pill Buttons (matching All / Homes style) + Map Button */}
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          {[
            { label: 'Buy', value: 'sale', icon: Home },
            { label: 'Rent', value: 'rent', icon: Building2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = listingMode === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setListingMode(tab.value)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all border',
                  isActive
                    ? 'bg-[#EBEBEB] border-[#DDDDDD] text-[#222222] shadow-sm'
                    : 'bg-white border-[#EBEBEB] text-[#222222] shadow-sm hover:border-[#DDDDDD]'
                )}
              >
                <Icon className="h-4 w-4 text-[#222222] stroke-[2]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigate('/map')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors shrink-0 shadow-sm"
        >
          <MapIcon className="h-3.5 w-3.5" />
          <span>Map</span>
        </button>
      </div>

      {/* Search Bar (opens Airbnb-style SearchOverlay on tap) */}
      <div onClick={() => setSearchOverlayOpen(true)} className="cursor-pointer">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onOpenFilters={(e) => {
            e?.stopPropagation?.();
            setSheetOpen(true);
          }}
        />
      </div>

      {/* Edge-to-Edge Horizontal Filter Chips */}
      <FilterChips
        chips={availableChips}
        activeChip={filters.propertyType}
        onSelect={(val) => setFilters((prev) => ({ ...prev, propertyType: val }))}
        className="-mx-4 px-4"
      />

      {/* Display Total Price Toggle Banner (Airbnb Screen 1) */}
      <div className="flex items-center justify-between rounded-2xl border border-[#DDDDDD] bg-white px-4 py-3">
        <div>
          <p className="text-[14px] font-semibold text-[#222222]">
            Display total price
          </p>
          <p className="text-[12px] text-[#717171]">
            Includes estimated taxes &amp; fees
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={showTotalPrice}
          onClick={() => setShowTotalPrice(!showTotalPrice)}
          className={cn(
            'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200',
            showTotalPrice ? 'bg-[#222222]' : 'bg-[#B0B0B0]'
          )}
        >
          <span
            className={cn(
              'pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition duration-200',
              showTotalPrice ? 'translate-x-5' : 'translate-x-0'
            )}
          />
        </button>
      </div>

      {/* Single-Row Result Count, Sort & Grid/List Toggle */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <p className="text-xs font-bold text-slate-800">
          {results.length} {results.length === 1 ? 'property' : 'properties'}
        </p>

        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort properties"
            className="rounded-xl border border-[#EEF2F6] bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#FF385C] shadow-sm"
          >
            <option value="newest">Newest</option>
            <option value="price-asc">Price: Low</option>
            <option value="price-desc">Price: High</option>
            <option value="sqft-desc">Largest</option>
          </select>

          <div className="inline-flex rounded-xl border border-[#EEF2F6] bg-white p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                viewMode === 'grid'
                  ? 'bg-[#FF385C]/10 text-[#FF385C]'
                  : 'text-slate-400 hover:text-slate-700'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                viewMode === 'list'
                  ? 'bg-[#FF385C]/10 text-[#FF385C]'
                  : 'text-slate-400 hover:text-slate-700'
              )}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Grid / List */}
      {results.length === 0 ? (
        <EmptyState
          icon={SlidersHorizontal}
          title="No matching properties"
          description="Try adjusting your price range, bedroom count, or clearing active filters."
          action={
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                resetFilters();
              }}
              className="rounded-xl bg-[#FF385C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#093C75]"
            >
              Reset All Filters
            </button>
          }
        />
      ) : (
        <div
          className={cn(
            'grid gap-3',
            viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'
          )}
        >
          {results.map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              layout={viewMode}
              compact={viewMode === 'grid'}
              showTotalPrice={showTotalPrice}
            />
          ))}
        </div>
      )}

      {/* Floating Dark Map Pill Button (Airbnb Screen 1) */}
      <button
        type="button"
        onClick={() => navigate('/map')}
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 rounded-full bg-[#222222] px-5 py-2.5 text-[14px] font-semibold text-white shadow-elevated hover:scale-105 transition-transform"
      >
        <span>Map</span>
        <MapIcon className="h-4 w-4" />
      </button>

      {/* Airbnb-Style Expandable Search Overlay */}
      <SearchOverlay
        isOpen={searchOverlayOpen}
        onClose={() => setSearchOverlayOpen(false)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        listingMode={listingMode}
        onListingModeChange={setListingMode}
        beds={filters.beds || 0}
        onBedsChange={(val) => setFilters((prev) => ({ ...prev, beds: val }))}
      />

      {/* Filter Bottom Sheet */}
      <FilterBottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        filters={filters}
        listingMode={listingMode}
        onApply={setFilters}
        onReset={resetFilters}
      />
    </div>
  );
}
