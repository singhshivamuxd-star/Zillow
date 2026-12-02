import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { List, LocateFixed, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { filterProperties } from '../utils/filterProperties';
import { PropertyCard } from '../components/marketplace/PropertyCard';
import { FilterBottomSheet } from '../components/marketplace/FilterBottomSheet';
import { formatCurrency } from '../utils/formatters';

export function MapScreen() {
  const navigate = useNavigate();
  const {
    properties,
    listingMode,
    searchQuery,
    filters,
    setFilters,
    resetFilters,
    showToast,
  } = useApp();

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const layerRef = useRef(null);

  const results = useMemo(
    () => filterProperties(properties, { listingMode, searchQuery, filters }),
    [properties, listingMode, searchQuery, filters]
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [39.5, -98.35],
      zoom: 4,
      zoomControl: false,
      attributionControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const timer = setTimeout(() => map.invalidateSize(), 250);
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(mapContainerRef.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const bounds = [];

    results.forEach((prop) => {
      bounds.push([prop.lat, prop.lng]);
      const isSelected = selectedProperty?.id === prop.id;
      const shortPrice =
        prop.listingType === 'rent'
          ? `${formatCurrency(prop.price)}/mo`
          : prop.price >= 1000000
            ? `$${(prop.price / 1000000).toFixed(2)}M`
            : `$${Math.round(prop.price / 1000)}K`;

      const icon = L.divIcon({
        className: 'custom-price-marker',
        html: `<div style="
          background: ${isSelected ? '#172033' : '#FFFFFF'};
          color: ${isSelected ? '#FFFFFF' : '#1C2433'};
          border: 1.5px solid ${isSelected ? '#246BCE' : '#E6EAF0'};
          padding: 4px 10px;
          border-radius: 999px;
          font-family: Inter, sans-serif;
          font-size: 11px;
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(23,32,51,0.18);
          white-space: nowrap;
          display: inline-block;
        ">${shortPrice}</div>`,
        iconSize: [70, 28],
        iconAnchor: [35, 14],
      });

      const marker = L.marker([prop.lat, prop.lng], { icon });
      marker.on('click', () => {
        setSelectedProperty(prop);
        map.panTo([prop.lat, prop.lng], { animate: true });
      });
      marker.addTo(layer);
    });

    if (bounds.length > 0 && !selectedProperty) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 11 });
    }
  }, [results, selectedProperty]);

  const handleCurrentLocation = () => {
    if (mapRef.current) {
      mapRef.current.setView([27.8524, -82.8122], 11, { animate: true });
      showToast('Centered on Seminole / Tampa Bay, FL');
    }
  };

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl text-navy">Map View</h1>
          <p className="text-xs text-ink-secondary">
            {results.length} {listingMode === 'rent' ? 'rentals' : 'homes'} on map
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-surface border border-line px-3.5 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-primary"
          >
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <span>Filters</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-navy-light"
          >
            <List className="h-4 w-4" />
            <span>List</span>
          </button>
        </div>
      </div>

      {/* Full Map + Floating Preview Card */}
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-2xl border border-line shadow-card bg-surface">
          <div ref={mapContainerRef} className="h-[58vh] min-h-[380px] w-full z-0" />

          {/* Current Location Button */}
          <button
            type="button"
            onClick={handleCurrentLocation}
            aria-label="Center on current location"
            className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-xl bg-surface/95 backdrop-blur-sm border border-line px-3 py-2 text-xs font-semibold text-ink shadow-card hover:border-primary"
          >
            <LocateFixed className="h-4 w-4 text-primary" />
            <span>Near Me</span>
          </button>

          {/* Selected Property Preview Card */}
          {selectedProperty && (
            <div className="absolute bottom-3 left-3 right-3 z-10">
              <PropertyCard property={selectedProperty} />
            </div>
          )}
        </div>
      </div>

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
