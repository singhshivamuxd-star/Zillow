import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';

const SLIDES = [
  {
    title: 'Discover properties',
    subtitle:
      'Browse curated homes, condominiums, and townhomes for sale or rent with crisp photography and transparent details.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Explore neighborhoods',
    subtitle:
      'Compare walkability, transit scores, nearby parks, and interactive map views before you step inside.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Find your dream home',
    subtitle:
      'Save favorites, compare listings side by side, and schedule in-person or virtual tours in seconds.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
  },
];

export function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const finish = () => {
    localStorage.setItem('keystone_onboarded', '1');
    navigate('/home', { replace: true });
  };

  const slide = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Top Skip */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3 max-w-2xl w-full mx-auto">
        <span className="font-editorial text-xl text-navy">Keystone</span>
        <button
          type="button"
          onClick={finish}
          className="text-sm font-semibold text-ink-secondary hover:text-ink px-2 py-1"
        >
          Skip
        </button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col justify-between max-w-2xl w-full mx-auto px-5 pb-8 pt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            <div className="overflow-hidden rounded-3xl aspect-[4/3] sm:aspect-[16/10] bg-canvas border border-line shadow-card">
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-2.5 text-center sm:text-left">
              <h1 className="font-editorial text-3xl sm:text-4xl text-navy">{slide.title}</h1>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {slide.subtitle}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination & CTA */}
        <div className="pt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setStep(i)}
                aria-label={`Slide ${i + 1}`}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === step ? 'w-7 bg-primary' : 'w-2 bg-line'
                )}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => (isLast ? finish() : setStep((s) => s + 1))}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors shadow-sm"
          >
            <span>{isLast ? 'Get Started' : 'Next'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
