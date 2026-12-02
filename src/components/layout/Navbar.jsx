import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Mail, Phone } from 'lucide-react';
import { Container } from './Container';
import { Button } from '../common/Button';
import { BrandLogo } from '../common/BrandLogo';
import { agentProfile } from '../../data/agentProfile';
import { scrollToSection } from '../../utils/scroll';
import { cn } from '../../utils/cn';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'Properties', id: 'properties' },
  { label: 'Sold Homes', id: 'sold-homes' },
  { label: 'About', id: 'about' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      // Determine active section based on scroll position
      const scrollPos = window.scrollY + 120;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        if (item.id === 'home') continue;
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'bg-bg-primary/95 backdrop-blur-md border-b border-border-subtle shadow-subtle'
          : 'bg-bg-warm/90 backdrop-blur-sm border-b border-border-subtle/50'
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="focus-visible:outline-none"
            aria-label={`${agentProfile.name} - Back to top`}
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    'relative py-1 text-sm font-medium tracking-wide transition-colors duration-200',
                    isActive
                      ? 'text-charcoal'
                      : 'text-charcoal-secondary hover:text-charcoal'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-bronze rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${agentProfile.phone.replace(/\D/g, '')}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-secondary hover:text-charcoal transition-colors px-2 py-1"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" />
              <span>{agentProfile.phone}</span>
            </a>
            <Button
              variant="primary"
              size="sm"
              leftIcon={Mail}
              onClick={() => handleNavClick('contact')}
            >
              Contact Agent
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-button text-charcoal hover:bg-bg-stone transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-bg-primary border-b border-border-subtle shadow-card"
          >
            <Container className="py-5 space-y-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={cn(
                        'py-2.5 px-3 rounded-button text-base font-medium transition-colors',
                        isActive
                          ? 'bg-bronze-50 text-bronze font-semibold'
                          : 'text-charcoal-secondary hover:text-charcoal hover:bg-bg-warm'
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-border-subtle flex flex-col gap-3">
                <a
                  href={`tel:${agentProfile.phone.replace(/\D/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 py-2 text-sm font-medium text-charcoal"
                >
                  <Phone className="h-4 w-4 text-bronze" />
                  <span>{agentProfile.phone}</span>
                </a>
                <Button
                  variant="primary"
                  size="md"
                  leftIcon={Mail}
                  className="w-full"
                  onClick={() => handleNavClick('contact')}
                >
                  Contact Agent
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
