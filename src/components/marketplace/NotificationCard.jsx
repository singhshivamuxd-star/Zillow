import { Bell, Tag, CalendarClock, MessageSquare, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

const ICONS = {
  'New Listing': Sparkles,
  'Price Drop': Tag,
  'Tour Reminder': CalendarClock,
  Message: MessageSquare,
};

export function NotificationCard({ notification, onClick }) {
  const Icon = ICONS[notification.category] || Bell;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full text-left flex items-start gap-3 rounded-[18px] p-3.5 border transition-colors shadow-[0_2px_8px_rgba(0,0,0,0.03)]',
        notification.read
          ? 'bg-white border-[#EEF2F6]'
          : 'bg-[#FF385C]/5 border-[#FF385C]/25'
      )}
    >
      <div
        className={cn(
          'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
          notification.read ? 'bg-[#F8FAFC] text-slate-500' : 'bg-[#FF385C] text-white'
        )}
      >
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF385C]">
            {notification.category}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10px] text-slate-400">{notification.time}</span>
            {!notification.read && <span className="h-2 w-2 rounded-full bg-[#FF385C]" />}
          </div>
        </div>
        <p className="text-xs font-bold text-slate-900 leading-snug">{notification.title}</p>
        <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-2">
          {notification.body}
        </p>
      </div>
    </button>
  );
}
