import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FilterFormContent } from '../components/marketplace/FilterBottomSheet';

export function FiltersScreen() {
  const navigate = useNavigate();
  const { filters, setFilters, resetFilters, listingMode, showToast } = useApp();

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-line text-ink hover:bg-canvas"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl text-navy">Property Filters</h1>
          <p className="text-xs text-ink-secondary">
            Refine your {listingMode === 'rent' ? 'rental' : 'home'} search
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-surface border border-line p-5 sm:p-7 shadow-card">
        <FilterFormContent
          initialFilters={filters}
          listingMode={listingMode}
          onApply={(next) => {
            setFilters(next);
            showToast('Filters applied');
            navigate('/explore');
          }}
          onReset={() => {
            resetFilters();
            showToast('Filters reset');
          }}
        />
      </div>
    </div>
  );
}
