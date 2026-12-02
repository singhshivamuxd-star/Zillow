import { useMemo, useState } from 'react';
import { LayoutGrid, Table as TableIcon } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { PropertyCard } from './PropertyCard';
import { soldListings } from '../../data/listings';
import { formatCurrency, formatNumber, formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const REP_FILTERS = ['All', 'Buyer Represented', 'Seller Represented'];

export function SoldListingsSection({ onSelectProperty }) {
  const [repFilter, setRepFilter] = useState('All');
  const [viewMode, setViewMode] = useState('cards');
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    if (repFilter === 'All') return soldListings;
    return soldListings.filter((item) => item.representation === repFilter);
  }, [repFilter]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section id="sold-homes" className="py-16 sm:py-20 bg-bg-primary border-b border-border-subtle">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Past Transactions"
          title="Sold Property Portfolio"
          subtitle="Verified closed sales demonstrating buyer and seller representation across the Washington D.C. metropolitan area."
          action={
            <div className="inline-flex rounded-button border border-border-strong bg-bg-warm p-1">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-button px-3 py-1.5 text-xs font-medium transition-colors',
                  viewMode === 'cards'
                    ? 'bg-bg-primary text-charcoal shadow-subtle'
                    : 'text-charcoal-muted hover:text-charcoal'
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Cards
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-button px-3 py-1.5 text-xs font-medium transition-colors',
                  viewMode === 'table'
                    ? 'bg-bg-primary text-charcoal shadow-subtle'
                    : 'text-charcoal-muted hover:text-charcoal'
                )}
              >
                <TableIcon className="h-3.5 w-3.5" />
                Table
              </button>
            </div>
          }
        />

        {/* Representation Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {REP_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setRepFilter(filter)}
              className={cn(
                'rounded-button px-4 py-2 text-sm font-medium transition-colors',
                repFilter === filter
                  ? 'bg-charcoal text-white'
                  : 'bg-bg-warm text-charcoal-secondary border border-border-subtle hover:border-border-strong'
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Cards View or Table View */}
        {viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((item) => (
              <PropertyCard key={item.id} property={item} onSelect={onSelectProperty} />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-card border border-border-subtle shadow-subtle">
            <table className="w-full text-left border-collapse bg-bg-primary">
              <thead>
                <tr className="border-b border-border-subtle bg-bg-warm text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  <th className="py-3.5 px-4">Address</th>
                  <th className="py-3.5 px-4">Sold Price</th>
                  <th className="py-3.5 px-4">Closing Date</th>
                  <th className="py-3.5 px-4">Specs</th>
                  <th className="py-3.5 px-4">Representation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle text-sm">
                {displayed.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onSelectProperty?.(item)}
                    className="hover:bg-bg-warm/60 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-charcoal">{item.address}</p>
                      <p className="text-xs text-charcoal-muted">
                        {item.city}, {item.state} {item.zip}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-serif text-lg font-semibold text-charcoal">
                      {formatCurrency(item.price)}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">
                      {formatDate(item.soldDate)}
                    </td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">
                      {item.beds} bd &bull; {item.baths} ba &bull; {formatNumber(item.sqft)} sqft
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block rounded-button bg-bronze-50 px-2.5 py-1 text-xs font-medium text-bronze-700 border border-bronze/20">
                        {item.representation}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {hasMore && (
          <div className="flex justify-center pt-2">
            <Button
              variant="outline"
              onClick={() => setVisibleCount((prev) => prev + 6)}
            >
              Load More Sold Homes
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
