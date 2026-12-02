import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, BedDouble, Bath, Maximize2, MapPin, Calendar, Check, Mail } from 'lucide-react';
import { Button } from '../common/Button';
import { formatCurrency, formatNumber, formatDate } from '../../utils/formatters';
import { scrollToSection } from '../../utils/scroll';

export function PropertyDetailModal({ property, onClose }) {
  useEffect(() => {
    if (!property) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [property, onClose]);

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={property.address}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-card bg-bg-primary border border-border-subtle shadow-elevated"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg-primary/90 text-charcoal shadow-card hover:bg-bg-stone transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Hero Image */}
            <div className="relative aspect-[16/9] w-full bg-bg-stone">
              <img
                src={property.image}
                alt={property.address}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="rounded-button bg-charcoal/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  {property.status}
                </span>
                {property.propertyType && (
                  <span className="rounded-button bg-bg-primary/95 px-3 py-1 text-xs font-medium text-charcoal">
                    {property.propertyType}
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <p className="font-serif text-3xl font-semibold text-charcoal">
                    {formatCurrency(property.price)}
                    {property.listingType === 'For Rent' && (
                      <span className="font-sans text-sm font-normal text-charcoal-muted">
                        /mo
                      </span>
                    )}
                  </p>
                  <h3 className="font-sans text-lg font-semibold text-charcoal mt-1">
                    {property.address}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-sm text-charcoal-muted mt-0.5">
                    <MapPin className="h-4 w-4 text-bronze" />
                    {property.city}, {property.state} {property.zip}
                  </p>
                </div>

                {property.soldDate && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-secondary bg-bg-warm px-3 py-1.5 rounded-button border border-border-subtle">
                    <Calendar className="h-3.5 w-3.5 text-bronze" />
                    Closed {formatDate(property.soldDate)}
                  </div>
                )}
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-border-subtle text-center">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-serif text-2xl font-semibold text-charcoal">
                    <BedDouble className="h-4 w-4 text-bronze" />
                    {property.beds}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-charcoal-muted">Bedrooms</p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 font-serif text-2xl font-semibold text-charcoal">
                    <Bath className="h-4 w-4 text-bronze" />
                    {property.baths}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-charcoal-muted">Bathrooms</p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 font-serif text-2xl font-semibold text-charcoal">
                    <Maximize2 className="h-4 w-4 text-bronze" />
                    {formatNumber(property.sqft)}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-charcoal-muted">Sq Ft</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-charcoal-secondary leading-relaxed">
                {property.description}
              </p>

              {/* Features */}
              {property.features?.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5">
                  {property.features.map((feat) => (
                    <div
                      key={feat}
                      className="inline-flex items-center gap-2 text-sm text-charcoal"
                    >
                      <Check className="h-4 w-4 text-bronze shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* CTA */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-border-subtle">
                <Button variant="ghost" onClick={onClose}>
                  Close
                </Button>
                <Button
                  variant="primary"
                  leftIcon={Mail}
                  onClick={() => {
                    onClose();
                    scrollToSection('contact');
                  }}
                >
                  Inquire About This Property
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
