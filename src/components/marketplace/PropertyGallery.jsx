import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function PropertyGallery({ images = [], title, onOpenFullscreen }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  if (!images.length) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl bg-navy/10 border border-line">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`${title} - photo ${index + 1}`}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenFullscreen?.(index)}
            className="h-full w-full object-cover cursor-pointer"
          />
        </AnimatePresence>

        {/* Controls */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-card hover:bg-surface transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-card hover:bg-surface transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Counter & Fullscreen */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <span className="rounded-xl bg-navy/85 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white">
            {index + 1} / {images.length}
          </span>
          {onOpenFullscreen && (
            <button
              type="button"
              onClick={() => onOpenFullscreen(index)}
              aria-label="Open fullscreen gallery"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-navy/85 text-white hover:bg-navy transition-colors"
            >
              <Maximize className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setIndex(i)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === index ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-90'
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
