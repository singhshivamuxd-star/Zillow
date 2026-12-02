import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/marketplace/PropertyCard';

const RENT_TIPS = [
  'Prepare proof of income, photo ID, and references before touring',
  'Confirm pet policies, utility inclusions, and parking fees upfront',
  'Review lease renewal terms and subletting policies carefully',
  'Document existing apartment condition with photos at move-in',
];

export function RentGuideScreen() {
  const navigate = useNavigate();
  const { properties } = useApp();

  const rentals = useMemo(
    () => properties.filter((p) => p.listingType === 'rent').slice(0, 3),
    [properties]
  );

  return (
    <div className="px-4 py-4 space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-line text-ink"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-editorial text-3xl text-navy">Renting Discovery Guide</h1>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Smart tips and curated rental residences
          </p>
        </div>
      </div>

      {/* Renting Tips */}
      <div className="rounded-2xl bg-surface border border-line p-5 sm:p-6 shadow-card space-y-4">
        <h2 className="font-editorial text-2xl text-navy">Renting &amp; Viewing Essentials</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {RENT_TIPS.map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2.5 rounded-xl bg-canvas p-3.5 text-sm text-ink"
            >
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Rental Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-2xl text-navy">Featured Rentals</h2>
          <button
            type="button"
            onClick={() => navigate('/contact-agent/prop-105')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Contact Leasing Advisor
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {rentals.map((prop) => (
            <PropertyCard key={prop.id} property={prop} />
          ))}
        </div>
      </div>
    </div>
  );
}
