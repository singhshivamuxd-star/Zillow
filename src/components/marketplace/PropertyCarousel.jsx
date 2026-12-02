import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PropertyCard } from './PropertyCard';

export function PropertyCarousel({ title, subtitle, properties, action }) {
  const scrollRef = useRef(null);

  const slide = (dir) => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  if (!properties?.length) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl text-navy">{title}</h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-ink-secondary mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {action}
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => slide('left')}
              aria-label="Previous"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-primary transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slide('right')}
              aria-label="Next"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-ink hover:border-primary transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {properties.map((prop) => (
          <div
            key={prop.id}
            className="snap-start shrink-0 w-[84%] sm:w-[48%] lg:w-[32%]"
          >
            <PropertyCard property={prop} />
          </div>
        ))}
      </div>
    </section>
  );
}
