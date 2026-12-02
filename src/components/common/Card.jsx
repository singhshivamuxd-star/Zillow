import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const cardVariants = {
  default: 'bg-bg-primary border border-border-subtle shadow-card',
  warm: 'bg-bg-warm border border-border-subtle shadow-subtle',
  stone: 'bg-bg-stone border border-border-subtle/80',
  elevated: 'bg-bg-primary border border-border-subtle shadow-elevated',
};

const paddings = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-9',
};

/**
 * Restrained, rounded editorial card surface.
 */
export function Card({
  variant = 'default',
  padding = 'md',
  interactive = false,
  className,
  children,
  ...props
}) {
  const Component = interactive ? motion.div : 'div';
  const motionProps = interactive
    ? {
        whileHover: { y: -3 },
        transition: { duration: 0.22, ease: 'easeOut' },
      }
    : {};

  return (
    <Component
      className={cn(
        'rounded-card transition-shadow duration-200',
        cardVariants[variant] || cardVariants.default,
        paddings[padding] || paddings.md,
        interactive && 'hover:shadow-elevated hover:border-border-strong',
        className
      )}
      {...motionProps}
      {...props}
    >
      {children}
    </Component>
  );
}
