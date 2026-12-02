import { useMemo, useState } from 'react';
import { Map as MapIcon, LayoutGrid } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../common/SectionHeading';
import { PropertyCard } from './PropertyCard';
import { PropertyMap } from './PropertyMap';
import { activeListings, soldListings } from '../../data/listings';
import { cn } from '../../utils/cn';

const TABS = ['All', 'For Sale', 'For Rent'];

export function ListingsSection({ onSelectProperty, selectedAreaFilter, onClearAreaFilter }) {
  const [activeTab, setActiveTab] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [showMap, setShowMap] = useState(true);
  const [mapSelectedId, setMapSelectedId] = useState(null);

  const filteredListings = useMemo(() => {
    let list = [...activeListings];

    if (activeTab !== 'All') {
      list = list.filter((item) => item.listingType === activeTab);
    }

    if (selectedAreaFilter) {
      const cityKey = selectedAreaFilter.split(',')[0].trim().toLowerCase();
      const areaMatches = list.filter((item) =>
        item.city.toLowerCase().includes(cityKey)
      );
      if (areaMatches.length > 0) {
        list = areaMatches;
      }
    }

    if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else {
      list.sort((a, b) => a.daysOnMarket - b.daysOnMarket);
    }

    return list;
  }, [activeTab, sortBy, selectedAreaFilter]);

  const mapProperties = useMemo(
    () => [...filteredListings, ...soldListings.slice(0, 6)],
    [filteredListings]
  );

  return (
    <section id="properties" className="py-16 sm:py-20 bg-bg-warm border-b border-border-subtle">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Active Inventory"
          title="Current Listings & Interactive Map"
          subtitle="Explore active residences for sale and lease alongside our regional footprint across Maryland, D.C., and Northern Virginia."
          action={
            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-button border border-border-strong bg-bg-primary px-4 py-2 text-sm font-medium text-charcoal hover:border-charcoal transition-colors"
            >
              {showMap ? (
                <>
                  <LayoutGrid className="h-4 w-4 text-bronze" />
                  Hide Map
                </>
              ) : (
                <>
                  <MapIcon className="h-4 w-4 text-bronze" />
                  Show Interactive Map
                </>
              )}
            </button>
          }
        />

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'rounded-button px-4 py-2 text-sm font-medium transition-colors',
                  activeTab === tab
                    ? 'bg-charcoal text-white'
                    : 'bg-bg-primary text-charcoal-secondary border border-border-subtle hover:border-border-strong'
                )}
              >
                {tab}
              </button>
            ))}

            {selectedAreaFilter && (
              <button
                type="button"
                onClick={onClearAreaFilter}
                className="rounded-button bg-bronze-100 px-3 py-2 text-xs font-semibold text-bronze-700 hover:bg-bronze-200 transition-colors"
              >
                Area: {selectedAreaFilter} &times;
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="listing-sort" className="text-xs font-medium text-charcoal-muted">
              Sort by:
            </label>
            <select
              id="listing-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-button border border-border-strong bg-bg-primary px-3 py-2 text-sm text-charcoal focus:outline-none focus:border-bronze"
            >
              <option value="newest">Newest Listed</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* Interactive Map */}
        {showMap && (
          <PropertyMap
            properties={mapProperties}
            selectedId={mapSelectedId}
            onSelectProperty={(prop) => {
              setMapSelectedId(prop.id);
              onSelectProperty?.(prop);
            }}
          />
        )}

        {/* Active Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isHighlighted={mapSelectedId === property.id}
              onSelect={(prop) => {
                setMapSelectedId(prop.id);
                onSelectProperty?.(prop);
              }}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
