import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Heart,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  Calculator,
  Compass,
  CalendarClock,
  ThumbsUp,
  Star,
} from 'lucide-react';
import { kathleenProfile } from '../data/kathleenProfile';
import { kathleenSoldListings, kathleenForSaleListings } from '../data/kathleenListings';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { useApp } from '../context/AppContext';
import { cn } from '../utils/cn';

export function HomeScreen() {
  const navigate = useNavigate();
  const { savedIds, toggleSaved, setListingMode, setSearchQuery, showToast } = useApp();

  const [listingTab, setListingTab] = useState('sale');
  const [mapFilter, setMapFilter] = useState('All');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [helpfulIds, setHelpfulIds] = useState([]);

  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [27.89, -82.76],
      zoom: 10,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const timer = setTimeout(() => map.invalidateSize(), 250);
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(mapContainerRef.current);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  const mapMarkers = useMemo(() => {
    const sold = kathleenSoldListings.map((s) => ({ ...s, kind: 'Sold' }));
    const sale = kathleenForSaleListings.map((f) => ({ ...f, kind: 'For sale' }));
    if (mapFilter === 'Sold') return sold;
    if (mapFilter === 'For sale') return sale;
    return [...sold, ...sale];
  }, [mapFilter]);

  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = mapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();
    const bounds = [];

    mapMarkers.forEach((item) => {
      bounds.push([item.lat, item.lng]);
      const isSale = item.kind === 'For sale';
      const shortPrice =
        item.price >= 1000000
          ? `$${(item.price / 1000000).toFixed(1)}M`
          : `$${Math.round(item.price / 1000)}K`;

      const icon = L.divIcon({
        className: 'zillow-pin',
        html: `<div style="background:${isSale ? '#FF385C' : '#F59E0B'};color:${isSale ? '#fff' : '#111827'};padding:3px 8px;border-radius:999px;font-size:10px;font-weight:700;border:1.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.22);white-space:nowrap;display:inline-block;">${shortPrice}</div>`,
        iconSize: [52, 22],
        iconAnchor: [26, 11],
      });

      const marker = L.marker([item.lat, item.lng], { icon });
      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;min-width:150px;">
          <div style="font-size:10px;font-weight:700;color:#FF385C">${item.kind}</div>
          <div style="font-size:14px;font-weight:700">${formatCurrency(item.price)}</div>
          <div style="font-size:11px">${item.address}</div>
        </div>`
      );
      marker.addTo(layer);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [24, 24], maxZoom: 12 });
    }
  }, [mapMarkers]);

  const activeList = listingTab === 'sale' ? kathleenForSaleListings : kathleenSoldListings;
  const reviews = kathleenProfile.reviews;
  const currentReview = reviews[reviewIdx] || reviews[0];
  const isHelpful = helpfulIds.includes(currentReview.id);

  const quickActions = [
    {
      label: 'Buy Homes',
      icon: Compass,
      onClick: () => {
        setListingMode('sale');
        navigate('/explore');
      },
    },
    {
      label: 'Rentals',
      icon: MapPin,
      onClick: () => {
        setListingMode('rent');
        navigate('/explore');
      },
    },
    {
      label: 'Full Map',
      icon: MapPin,
      onClick: () => navigate('/map'),
    },
    {
      label: 'Calculator',
      icon: Calculator,
      onClick: () => navigate('/guides/buy'),
    },
  ];

  return (
    <div className="px-4 pb-6 pt-1 space-y-4">
      {/* Eye-Catching Hero Banner */}
      <motion.section
        whileTap={{ scale: 0.99 }}
        onClick={() => navigate('/explore')}
        className="relative rounded-[20px] overflow-hidden shadow-[0_6px_20px_rgba(11,74,143,0.16)] cursor-pointer h-44 bg-slate-900"
      >
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
          alt="Modern residential home"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-5 space-y-2.5">
          <h1 className="text-[24px] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-sm">
            Rentals. Homes.
            <br />
            Agents. Loans.
          </h1>
          <span className="inline-flex items-center gap-1 self-start rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#FF385C] shadow-sm">
            Explore Properties <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </motion.section>

      {/* Interactive Quick Action Strip */}
      <div className="grid grid-cols-4 gap-2">
        {quickActions.map((act) => {
          const Icon = act.icon;
          return (
            <motion.button
              key={act.label}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={act.onClick}
              className="flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-white border border-[#EEF2F6] py-2.5 px-1 shadow-sm hover:border-[#FF385C] transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF385C]/10 text-[#FF385C]">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-semibold text-slate-700">{act.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Eye-Catching Interactive Properties & Sales Showcase */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Properties &amp; Sales</h2>
          <button
            type="button"
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#FF385C]"
          >
            See all <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Segmented Control */}
        <div className="grid grid-cols-2 rounded-xl bg-white border border-[#EEF2F6] p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setListingTab('sale')}
            className={cn(
              'rounded-lg py-2 text-xs font-semibold transition-all',
              listingTab === 'sale'
                ? 'bg-[#FF385C] text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            )}
          >
            For Sale (5)
          </button>
          <button
            type="button"
            onClick={() => setListingTab('sold')}
            className={cn(
              'rounded-lg py-2 text-xs font-semibold transition-all',
              listingTab === 'sold'
                ? 'bg-[#FF385C] text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            )}
          >
            Recent Sales (5)
          </button>
        </div>

        {/* Interactive Property Cards Carousel */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1">
          {activeList.map((item) => {
            const targetId = item.linkedId || item.id;
            const isSaved = savedIds.includes(targetId);

            return (
              <motion.div
                key={item.id}
                whileTap={{ scale: 0.985 }}
                className="group snap-start shrink-0 w-64 rounded-[20px] bg-white border border-[#EEF2F6] overflow-hidden shadow-[0_4px_14px_rgba(15,23,42,0.06)] flex flex-col"
              >
                <div
                  onClick={() => navigate(`/property/${targetId}`)}
                  className="relative h-36 bg-slate-100 cursor-pointer overflow-hidden"
                >
                  <img
                    src={item.image}
                    alt={item.address}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/80 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Top Tag */}
                  <span
                    className={cn(
                      'absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold shadow-sm',
                      listingTab === 'sale'
                        ? 'bg-[#FF385C] text-white'
                        : 'bg-slate-900/90 text-white'
                    )}
                  >
                    {item.badge || item.role}
                  </span>

                  {/* Interactive Heart Favorite */}
                  <button
                    type="button"
                    aria-label={isSaved ? 'Remove from saved' : 'Save property'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSaved(targetId);
                    }}
                    className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-sm hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={cn(
                        'h-3.5 w-3.5',
                        isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                      )}
                    />
                  </button>

                  {/* Price Overlaid on Image Bottom */}
                  <p className="absolute bottom-2.5 left-3 text-lg font-extrabold text-white tracking-tight">
                    {formatCurrency(item.price)}
                  </p>
                </div>

                {/* Clean Concise Card Footer */}
                <div
                  onClick={() => navigate(`/property/${targetId}`)}
                  className="p-3 space-y-2 cursor-pointer"
                >
                  <p className="text-xs font-semibold text-slate-900 truncate">{item.address}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="h-3 w-3 text-[#FF385C]" />
                        {item.beds}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bath className="h-3 w-3 text-[#FF385C]" />
                        {item.baths}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#FF385C]" />
                        {typeof item.sqft === 'number' ? formatNumber(item.sqft) : item.sqft}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/schedule-tour/${targetId}`);
                      }}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#FF385C] hover:underline"
                    >
                      <CalendarClock className="h-3 w-3" />
                      Tour
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Interactive Tampa Bay Map Preview */}
      <section className="rounded-[20px] bg-white border border-[#EEF2F6] p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-bold text-slate-900">Tampa Bay Map</h2>
          <div className="flex items-center gap-1">
            {['All', 'For sale', 'Sold'].map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => setMapFilter(pill)}
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[10px] font-bold transition-colors',
                  mapFilter === pill
                    ? 'bg-[#FF385C] text-white'
                    : 'bg-slate-100 text-slate-600'
                )}
              >
                {pill}
              </button>
            ))}
          </div>
        </div>
        <div ref={mapContainerRef} className="h-44 w-full rounded-xl border border-slate-200 z-0" />
      </section>

      {/* Compact Interactive Client Review Slider */}
      <section className="rounded-[20px] bg-white border border-[#EEF2F6] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.03)] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-[#FF385C] text-[#FF385C]" />
            <h2 className="text-xs font-bold text-slate-900">
              5.0 Client Reviews ({kathleenProfile.reviewCount})
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => setReviewIdx((i) => (i === 0 ? reviews.length - 1 : i - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:border-[#FF385C] hover:text-[#FF385C]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="text-[10px] font-semibold text-slate-500">
              {reviewIdx + 1}/{reviews.length}
            </span>
            <button
              type="button"
              aria-label="Next review"
              onClick={() => setReviewIdx((i) => (i === reviews.length - 1 ? 0 : i + 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:border-[#FF385C] hover:text-[#FF385C]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-slate-100 p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-slate-500">
            <span className="font-bold text-slate-800">{currentReview.author}</span>
            <span>{currentReview.date}</span>
          </div>
          <p className="text-xs font-semibold text-[#FF385C] leading-snug">
            {currentReview.title}
          </p>
          <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
            &ldquo;{currentReview.body}&rdquo;
          </p>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() =>
                setHelpfulIds((prev) =>
                  prev.includes(currentReview.id)
                    ? prev.filter((x) => x !== currentReview.id)
                    : [...prev, currentReview.id]
                )
              }
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold border transition-colors',
                isHelpful
                  ? 'bg-[#FF385C] text-white border-[#FF385C]'
                  : 'bg-white text-slate-500 border-slate-200 hover:border-[#FF385C]'
              )}
            >
              <ThumbsUp className="h-2.5 w-2.5" />
              <span>Helpful{isHelpful ? ' (1)' : ''}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Compact Horizontal Service Areas Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 py-0.5">
        {kathleenProfile.serviceAreas.slice(0, 10).map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => {
              setSearchQuery(area.split(',')[0]);
              showToast(`Filtering ${area}`);
              navigate('/explore');
            }}
            className="shrink-0 rounded-full bg-white border border-[#EEF2F6] px-3 py-1.5 text-[10px] font-semibold text-slate-600 hover:border-[#FF385C] hover:text-[#FF385C] shadow-sm transition-colors"
          >
            {area}
          </button>
        ))}
      </div>
    </div>
  );
}
