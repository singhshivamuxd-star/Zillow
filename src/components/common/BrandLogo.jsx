import { cn } from '../../utils/cn';
import { agentProfile } from '../../data/agentProfile';

/**
 * Architectural monogram & brand wordmark for Kathleen M. Moore.
 */
export function BrandLogo({ className, showTagline = true }) {
  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-button border border-bronze/40 bg-bg-primary shadow-subtle">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6 text-charcoal"
          aria-hidden="true"
        >
          <path
            d="M6 25V12.5L16 5.5L26 12.5V25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 23V14M11 18.5L16.5 14M13.2 16.8L17.2 23"
            stroke="#A6895B"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 23V14.5L22.5 19L25 14.5V23"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-charcoal">
          {agentProfile.name}
        </span>
        {showTagline && (
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-muted mt-1">
            Speicher Group &bull; Real Broker
          </span>
        )}
      </div>
    </div>
  );
}
