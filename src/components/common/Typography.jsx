import { cn } from '../../utils/cn';

const headingVariants = {
  h1: 'font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.08]',
  h2: 'font-serif text-3xl sm:text-4xl font-medium tracking-tight text-charcoal leading-[1.15]',
  h3: 'font-serif text-2xl sm:text-3xl font-medium text-charcoal leading-[1.2]',
  h4: 'font-sans text-lg sm:text-xl font-semibold text-charcoal leading-snug',
};

export function Eyebrow({ className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-block font-sans text-xs font-semibold uppercase tracking-[0.18em] text-bronze',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function Heading({ as = 'h2', variant, className, children, ...props }) {
  const Component = as;
  const styleKey = variant || (headingVariants[as] ? as : 'h2');

  return (
    <Component className={cn(headingVariants[styleKey], className)} {...props}>
      {children}
    </Component>
  );
}

const textVariants = {
  lead: 'text-base sm:text-lg text-charcoal-secondary leading-relaxed',
  body: 'text-sm sm:text-base text-charcoal-secondary leading-relaxed',
  muted: 'text-sm text-charcoal-muted leading-normal',
  caption: 'text-xs text-charcoal-muted tracking-wide',
};

export function Text({
  as: Component = 'p',
  variant = 'body',
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={cn('font-sans', textVariants[variant] || textVariants.body, className)}
      {...props}
    >
      {children}
    </Component>
  );
}
