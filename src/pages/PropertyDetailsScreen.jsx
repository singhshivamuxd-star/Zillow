import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Share2,
  Star,
  BedDouble,
  Bath,
  Maximize2,
  MapPin,
  Check,
  ShieldCheck,
  CalendarClock,
  Sparkles,
  Scale,
  X,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AgentCard } from '../components/marketplace/AgentCard';
import { PropertyCard } from '../components/marketplace/PropertyCard';
import { formatCurrency, formatNumber } from '../utils/formatters';
import { cn } from '../utils/cn';

export function PropertyDetailsScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, savedIds, toggleSaved, compareIds, toggleCompare, showToast } = useApp();

  const [activeImage, setActiveImage] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  const [reviewSearch, setReviewSearch] = useState('');
  const [reviewSort, setReviewSort] = useState('recent');

  const property = useMemo(
    () => properties.find((p) => p.id === id) || properties[0],
    [properties, id]
  );

  const isSaved = savedIds.includes(property.id);
  const isCompared = compareIds.includes(property.id);
  const isRent = property.listingType === 'rent';

  const similar = useMemo(
    () =>
      properties
        .filter((p) => p.id !== property.id && p.listingType === property.listingType)
        .slice(0, 4),
    [properties, property]
  );

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    showToast('Listing link copied');
  };

  return (
    <div className="bg-white pb-28">
      {/* Full-Bleed Hero Image Carousel */}
      <div className="relative aspect-[4/3] w-full bg-[#F7F7F7] overflow-hidden">
        <motion.img
          key={activeImage}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          src={property.images[activeImage] || property.images[0]}
          alt={property.title}
          onClick={() => navigate(`/property/${property.id}/gallery`)}
          className="h-full w-full object-cover cursor-pointer"
        />

        {/* Top Floating Controls */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md hover:scale-105 transition-transform"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md hover:scale-105 transition-transform"
            >
              <Share2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => toggleSaved(property.id)}
              aria-label="Save"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#222222] shadow-md hover:scale-105 transition-transform"
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-[#222222]'
                )}
              />
            </button>
          </div>
        </div>

        {/* Image Counter Badge (1 / N) */}
        <button
          type="button"
          onClick={() =>
            setActiveImage((prev) => (prev + 1) % property.images.length)
          }
          className="absolute bottom-3 right-3 rounded-lg bg-[#222222]/80 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur-sm"
        >
          {activeImage + 1} / {property.images.length}
        </button>
      </div>

      {/* Main Content */}
      <div className="px-5 pt-5 space-y-6">
        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h1 className="text-[24px] font-bold text-[#222222] leading-tight">
            {property.title}
          </h1>
          <p className="text-[15px] font-medium text-[#222222]">
            {property.propertyType} in {property.city}, {property.state}
          </p>
          <p className="text-[14px] text-[#717171]">
            {property.beds} bedrooms · {property.baths} bathrooms ·{' '}
            {formatNumber(property.sqft)} sqft
          </p>
        </div>

        {/* Guest Favourite / Rating Card */}
        <div className="flex items-center justify-between rounded-2xl border border-[#DDDDDD] p-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-[#FF385C] shrink-0" />
            <div>
              <p className="text-[15px] font-bold text-[#222222]">
                Guest favourite
              </p>
              <p className="text-[12px] text-[#717171]">
                One of the most saved homes in {property.city}
              </p>
            </div>
          </div>
          <div className="text-right pl-3 border-l border-[#EBEBEB]">
            <p className="text-[18px] font-bold text-[#222222]">
              {property.rating || '4.9'}
            </p>
            <div className="flex items-center justify-end gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-2.5 w-2.5 fill-[#222222] text-[#222222]"
                />
              ))}
            </div>
          </div>
        </div>

        <hr className="border-[#EBEBEB]" />

        {/* Feature Highlights */}
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <CalendarClock className="h-6 w-6 text-[#222222] shrink-0 mt-0.5" />
            <div>
              <p className="text-[15px] font-semibold text-[#222222]">
                Self-guided & agent tours
              </p>
              <p className="text-[13px] text-[#717171]">
                Schedule an in-person or virtual walkthrough anytime.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 text-[#222222] shrink-0 mt-0.5" />
            <div>
              <p className="text-[15px] font-semibold text-[#222222]">
                Verified listing
              </p>
              <p className="text-[13px] text-[#717171]">
                Inspected and verified by our local real estate team.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="h-6 w-6 text-[#222222] shrink-0 mt-0.5" />
            <div>
              <p className="text-[15px] font-semibold text-[#222222]">
                Prime {property.city} location
              </p>
              <p className="text-[13px] text-[#717171]">
                Close to top-rated schools, dining, and waterfront parks.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-[#EBEBEB]" />

        {/* Description */}
        <div>
          <p className="text-[15px] leading-relaxed text-[#222222] line-clamp-3">
            {property.description}
          </p>
          <button
            type="button"
            onClick={() => setActiveModal('about')}
            className="mt-2 text-[15px] font-semibold text-[#222222] underline"
          >
            Show more &gt;
          </button>
        </div>

        <hr className="border-[#EBEBEB]" />

        {/* Where you'll live (Rooms) */}
        <div className="space-y-3">
          <h2 className="text-[19px] font-semibold text-[#222222]">
            Property highlights
          </h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            <div className="shrink-0 w-36 rounded-xl border border-[#DDDDDD] p-4">
              <BedDouble className="h-6 w-6 text-[#222222] mb-3" />
              <p className="text-[14px] font-semibold text-[#222222]">Bedrooms</p>
              <p className="text-[13px] text-[#717171]">{property.beds} rooms</p>
            </div>
            <div className="shrink-0 w-36 rounded-xl border border-[#DDDDDD] p-4">
              <Bath className="h-6 w-6 text-[#222222] mb-3" />
              <p className="text-[14px] font-semibold text-[#222222]">Bathrooms</p>
              <p className="text-[13px] text-[#717171]">{property.baths} baths</p>
            </div>
            <div className="shrink-0 w-36 rounded-xl border border-[#DDDDDD] p-4">
              <Maximize2 className="h-6 w-6 text-[#222222] mb-3" />
              <p className="text-[14px] font-semibold text-[#222222]">Living Area</p>
              <p className="text-[13px] text-[#717171]">
                {formatNumber(property.sqft)} sqft
              </p>
            </div>
          </div>
        </div>

        <hr className="border-[#EBEBEB]" />

        {/* What this place offers (Features) */}
        {property.features?.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-[19px] font-semibold text-[#222222]">
              What this home offers
            </h2>
            <div className="space-y-3">
              {property.features.slice(0, 6).map((feat) => (
                <div key={feat} className="flex items-center gap-3 text-[15px] text-[#222222]">
                  <Check className="h-5 w-5 text-[#222222] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setActiveModal('amenities')}
                className="flex-1 rounded-xl border border-[#222222] py-3 text-[14px] font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors"
              >
                Show all {property.features.length} amenities
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(property.id)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DDDDDD] px-4 py-3 text-[14px] font-semibold text-[#222222] hover:border-[#222222] transition-colors"
              >
                <Scale className="h-4 w-4" />
                {isCompared ? 'Comparing' : 'Compare'}
              </button>
            </div>
          </div>
        )}

        <hr className="border-[#EBEBEB]" />

        {/* Reviews Section (Airbnb 5.0 + Horizontal Cards) */}
        <div className="space-y-4">
          <div className="flex flex-col items-center text-center py-2">
            <p className="text-[40px] font-bold text-[#222222] leading-none">
              {property.rating || '5.0'}
            </p>
            <p className="mt-1 text-[15px] font-semibold text-[#222222]">
              Guest favourite
            </p>
            <p className="text-[12px] text-[#717171] max-w-[240px]">
              One of the most loved homes based on ratings, tours, and reviews
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveModal('reviews')}
            className="w-full rounded-xl border border-[#222222] py-3 text-[15px] font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors"
          >
            Show all reviews
          </button>
        </div>

        <hr className="border-[#EBEBEB]" />

        {/* Agent Card */}
        <div className="space-y-3">
          <h2 className="text-[19px] font-semibold text-[#222222]">
            Meet your agent
          </h2>
          <AgentCard propertyId={property.id} />
        </div>

        {/* Similar Listings */}
        {similar.length > 0 && (
          <div className="space-y-3 pt-2">
            <h2 className="text-[19px] font-semibold text-[#222222]">
              Similar homes nearby
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Booking / Tour Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 flex items-center justify-between bg-white border-t border-[#EBEBEB] px-5 py-3.5 pb-safe">
        <div>
          <p className="text-[17px] font-bold text-[#222222]">
            {formatCurrency(property.price)}
            <span className="text-[13px] font-normal text-[#717171]">
              {isRent ? ' /month' : ' total'}
            </span>
          </p>
          <p className="text-[12px] text-[#717171] underline">
            {property.city}, {property.state}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/schedule-tour/${property.id}`)}
          className="rounded-xl bg-[#FF385C] hover:bg-[#E31C5F] px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors"
        >
          Schedule Tour
        </button>
      </div>

      {/* Smooth Slide-Up Modals (About, Amenities, Reviews) */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-center"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6 pb-10 shadow-elevated"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#EBEBEB]">
                <h3 className="text-[18px] font-bold text-[#222222]">
                  {activeModal === 'about' && 'About this space'}
                  {activeModal === 'amenities' && 'What this home offers'}
                  {activeModal === 'reviews' && `${property.rating || '5.0'} · Reviews`}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F7F7]"
                >
                  <X className="h-5 w-5 text-[#222222]" />
                </button>
              </div>

              {activeModal === 'about' && (
                <p className="pt-4 text-[15px] leading-relaxed text-[#222222]">
                  {property.description}
                </p>
              )}

              {activeModal === 'amenities' && (
                <div className="pt-4 space-y-3">
                  {property.features?.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-3 py-2 border-b border-[#EBEBEB] last:border-0 text-[15px] text-[#222222]"
                    >
                      <Check className="h-5 w-5 text-[#222222] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeModal === 'reviews' && (
                <div className="pt-4 space-y-5">
                  {/* Overall Rating Breakdown */}
                  <div className="grid grid-cols-3 gap-4 border-b border-[#EBEBEB] pb-4">
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold text-[#222222]">Overall rating</p>
                      {[5, 4, 3, 2, 1].map((n) => (
                        <div key={n} className="flex items-center gap-1.5 text-[11px] text-[#717171]">
                          <span>{n}</span>
                          <div className="h-1 flex-1 rounded-full bg-[#EBEBEB] overflow-hidden">
                            <div
                              className="h-full bg-[#222222] rounded-full"
                              style={{ width: n === 5 ? '92%' : n === 4 ? '8%' : '0%' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-l border-[#EBEBEB] pl-3 flex flex-col justify-between">
                      <p className="text-[12px] font-medium text-[#222222]">Condition</p>
                      <p className="text-[16px] font-bold text-[#222222]">5.0</p>
                    </div>
                    <div className="border-l border-[#EBEBEB] pl-3 flex flex-col justify-between">
                      <p className="text-[12px] font-medium text-[#222222]">Location</p>
                      <p className="text-[16px] font-bold text-[#222222]">5.0</p>
                    </div>
                  </div>

                  {/* Count + Sort By */}
                  <div className="flex items-center justify-between">
                    <p className="text-[16px] font-bold text-[#222222]">42 reviews</p>
                    <select
                      value={reviewSort}
                      onChange={(e) => setReviewSort(e.target.value)}
                      className="rounded-full border border-[#DDDDDD] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#222222] focus:outline-none"
                    >
                      <option value="recent">Most recent</option>
                      <option value="highest">Highest rated</option>
                      <option value="lowest">Lowest rated</option>
                    </select>
                  </div>

                  {/* Search Reviews */}
                  <div className="flex items-center gap-2.5 rounded-full border border-[#DDDDDD] px-4 py-2.5">
                    <Search className="h-4 w-4 text-[#717171]" />
                    <input
                      type="text"
                      value={reviewSearch}
                      onChange={(e) => setReviewSearch(e.target.value)}
                      placeholder="Search reviews"
                      className="w-full bg-transparent text-[14px] text-[#222222] placeholder:text-[#717171] focus:outline-none"
                    />
                  </div>

                  {/* Review List */}
                  {[
                    {
                      name: 'Sarah M.',
                      location: 'Tampa, FL',
                      date: 'October 2026',
                      rating: 5,
                      text: 'Stunning home with natural light throughout. The neighborhood is quiet and close to everything.',
                    },
                    {
                      name: 'David K.',
                      location: 'St. Petersburg, FL',
                      date: 'September 2026',
                      rating: 5,
                      text: 'Touring was seamless and the property exceeded expectations in person.',
                    },
                    {
                      name: 'Elena R.',
                      location: 'Clearwater, FL',
                      date: 'August 2026',
                      rating: 4,
                      text: 'Great layout and modern kitchen finishes. Very responsive agent team.',
                    },
                  ]
                    .filter((r) =>
                      r.text.toLowerCase().includes(reviewSearch.toLowerCase())
                    )
                    .sort((a, b) =>
                      reviewSort === 'highest'
                        ? b.rating - a.rating
                        : reviewSort === 'lowest'
                          ? a.rating - b.rating
                          : 0
                    )
                    .map((r) => (
                      <div key={r.name} className="space-y-2 border-b border-[#EBEBEB] pb-4 last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#222222] text-[14px] font-bold text-white">
                            {r.name[0]}
                          </div>
                          <div>
                            <p className="text-[14px] font-semibold text-[#222222]">{r.name}</p>
                            <p className="text-[12px] text-[#717171]">{r.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[...Array(r.rating)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-[#222222] text-[#222222]" />
                            ))}
                          </div>
                          <span className="text-[12px] text-[#717171]">· {r.date}</span>
                        </div>
                        <p className="text-[14px] text-[#222222] leading-relaxed">{r.text}</p>
                      </div>
                    ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
