import { Container } from './Container';
import { BrandLogo } from '../common/BrandLogo';
import { Text } from '../common/Typography';
import { agentProfile } from '../../data/agentProfile';
import { scrollToSection } from '../../utils/scroll';

const FOOTER_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Properties', id: 'properties' },
  { label: 'Sold Homes', id: 'sold-homes' },
  { label: 'About', id: 'about' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Service Areas', id: 'areas' },
  { label: 'Contact', id: 'contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-primary border-t border-border-subtle pt-14 pb-10">
      <Container className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Brokerage */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <Text variant="muted" className="max-w-sm">
              {agentProfile.brokerage}. Serving buyers, sellers, and relocating families across
              Maryland, Washington, D.C., and Northern Virginia.
            </Text>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-charcoal-secondary hover:text-charcoal transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Direct Contact
            </p>
            <div className="space-y-1.5 text-sm text-charcoal-secondary">
              <p>
                <a
                  href={`mailto:${agentProfile.email}`}
                  className="hover:text-charcoal transition-colors"
                >
                  {agentProfile.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${agentProfile.phone.replace(/\D/g, '')}`}
                  className="hover:text-charcoal transition-colors"
                >
                  {agentProfile.phone}
                </a>
              </p>
              <p className="text-xs text-charcoal-muted pt-1">{agentProfile.licenseInfo}</p>
            </div>
          </div>
        </div>

        {/* Equal Housing & Copyright Bar */}
        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-charcoal-muted">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-charcoal shrink-0"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 3L2 10h2v10h16V10h2L12 3zm0 2.5L18 10v8H6v-8l6-4.5zM8 12v2h8v-2H8zm0 3v2h8v-2H8z" />
            </svg>
            <span>
              Equal Housing Opportunity. All information is deemed reliable but not guaranteed and
              should be independently verified.
            </span>
          </div>

          <Text variant="caption" className="shrink-0">
            &copy; {year} {agentProfile.name}. All rights reserved.
          </Text>
        </div>
      </Container>
    </footer>
  );
}
