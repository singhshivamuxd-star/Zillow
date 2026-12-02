import { Calendar } from 'lucide-react';
import { cn } from '../../utils/cn';

function getUpcomingDays(count = 7) {
  const days = [];
  const base = new Date('2026-12-03T12:00:00');
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    days.push({
      iso,
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    });
  }
  return days;
}

export function BookingCalendar({ selectedDate, onSelectDate }) {
  const days = getUpcomingDays(7);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
          <Calendar className="h-4 w-4 text-primary" />
          Select Date
        </span>
        <span className="text-xs text-ink-secondary">December 2026</span>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {days.map((d) => {
          const active = selectedDate === d.iso;
          return (
            <button
              key={d.iso}
              type="button"
              onClick={() => onSelectDate(d.iso)}
              className={cn(
                'flex flex-col items-center justify-center rounded-xl py-2.5 px-2 border transition-colors',
                active
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-surface text-ink border-line hover:border-primary/50'
              )}
            >
              <span className={cn('text-[11px]', active ? 'text-white/80' : 'text-ink-secondary')}>
                {d.weekday}
              </span>
              <span className="text-base font-bold mt-0.5">{d.dayNum}</span>
              <span className={cn('text-[10px]', active ? 'text-white/80' : 'text-ink-secondary')}>
                {d.month}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
