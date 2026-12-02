import { Clock } from 'lucide-react';
import { cn } from '../../utils/cn';

const SLOTS = [
  '9:30 AM',
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
];

export function TimeSlotSelector({ selectedTime, onSelectTime }) {
  return (
    <div className="space-y-2.5">
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
        <Clock className="h-4 w-4 text-primary" />
        Available Time Slots
      </span>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {SLOTS.map((slot) => {
          const active = selectedTime === slot;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => onSelectTime(slot)}
              className={cn(
                'rounded-xl py-2.5 px-3 text-xs sm:text-sm font-semibold border transition-colors',
                active
                  ? 'bg-navy text-white border-navy'
                  : 'bg-surface text-ink border-line hover:border-primary/50'
              )}
            >
              {slot}
            </button>
          );
        })}
      </div>
    </div>
  );
}
