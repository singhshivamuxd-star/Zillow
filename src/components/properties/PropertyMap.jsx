import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { formatCurrency } from '../../utils/formatters';

/**
 * Interactive Leaflet map plotting active and sold listings across MD, DC & VA.
 */
export function PropertyMap({ properties = [], selectedId, onSelectProperty }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [39.04, -77.12],
      zoom: 10,
      scrollWheelZoom: false,
    });

    // Clean, warm-neutral CartoDB Positron basemap
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const bounds = [];

    properties.forEach((prop) => {
      if (typeof prop.lat !== 'number' || typeof prop.lng !== 'number') return;
      bounds.push([prop.lat, prop.lng]);

      const isSold = prop.status === 'Sold';
      const isSelected = prop.id === selectedId;
      const fillColor = isSold ? '#1C1B19' : prop.status === 'Pending' ? '#A6895B' : '#065F46';

      const marker = L.circleMarker([prop.lat, prop.lng], {
        radius: isSelected ? 10 : 8,
        fillColor,
        color: '#FFFFFF',
        weight: isSelected ? 3 : 2,
        opacity: 1,
        fillOpacity: 0.95,
      });

      const popupHtml = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 190px;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #A6895B; margin-bottom: 2px;">
            ${prop.status}${prop.representation ? ' • ' + prop.representation : ''}
          </div>
          <div style="font-family: 'Cormorant Garamond', serif; font-size: 18px; font-weight: 600; color: #1C1B19;">
            ${formatCurrency(prop.price)}${prop.listingType === 'For Rent' ? '/mo' : ''}
          </div>
          <div style="font-size: 12px; font-weight: 600; color: #1C1B19; margin-top: 2px;">
            ${prop.address}
          </div>
          <div style="font-size: 11px; color: #57534E;">
            ${prop.city}, ${prop.state} &bull; ${prop.beds} bd &bull; ${prop.baths} ba
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.on('click', () => {
        onSelectProperty?.(prop);
      });
      marker.addTo(layer);

      if (isSelected) {
        marker.openPopup();
      }
    });

    if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 12 });
    } else if (bounds.length === 1) {
      map.setView(bounds[0], 12);
    }
  }, [properties, selectedId, onSelectProperty]);

  return (
    <div className="relative overflow-hidden rounded-card border border-border-subtle shadow-card bg-bg-stone">
      <div ref={containerRef} className="h-[360px] sm:h-[420px] w-full z-0" />

      {/* Map Legend */}
      <div className="flex flex-wrap items-center gap-4 bg-bg-primary/95 backdrop-blur-sm px-4 py-2.5 border-t border-border-subtle text-xs font-medium text-charcoal-secondary">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-800" /> Active
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-bronze" /> Pending
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-charcoal" /> Sold
        </span>
      </div>
    </div>
  );
}
