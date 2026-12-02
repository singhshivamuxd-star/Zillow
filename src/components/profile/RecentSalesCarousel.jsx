import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../common/SectionHeading';
import { PropertyCard } from '../properties/PropertyCard';
import { soldListings } from '../../data/listings';

export function RecentSalesCarousel({ onSelectProperty }) {
  const scrollRef = useRef(null);

  const scrollByCard = (direction) => {
    if (!scrollRef.current) return;
    const distance = scrollRef.current.clientWidth * 0.78;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-16 sm:py-20 bg-bg-primary border-b border-border-subtle">
      <Container className="space-y-8">
        <SectionHeading
          eyebrow="Recent Closings"
          title="Recent Sales Highlights"
          subtitle="A curated snapshot of recent residential closings across Montgomery County, Frederick, McLean, and Washington, D.C."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard('left')}
                aria-label="Scroll recent sales left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border-strong bg-bg-primary text-charcoal hover:border-charcoal hover:bg-bg-warm transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard('right')}
                aria-label="Scroll recent sales right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border-strong bg-bg-primary text-charcoal hover:border-charcoal hover:bg-bg-warm transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          }
        />

        {/* Horizontal Scrollable Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {soldListings.slice(0, 6).map((item) => (
            <div
              key={item.id}
              className="snap-start shrink-0 w-[85%] sm:w-[48%] lg:w-[31.5%]"
            >
              <PropertyCard property={item} onSelect={onSelectProperty} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
