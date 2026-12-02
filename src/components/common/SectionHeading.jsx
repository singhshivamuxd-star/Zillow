import { cn } from '../../utils/cn';
import { Eyebrow, Heading, Text } from './Typography';

/**
 * Reusable section heading with optional eyebrow, subtitle, and right-aligned action.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  className,
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-2.5', !isCentered && 'max-w-2xl')}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading as="h2">{title}</Heading>
        {subtitle && (
          <Text variant="lead" className="text-balance">
            {subtitle}
          </Text>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
