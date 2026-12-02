import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NotificationCard } from '../components/marketplace/NotificationCard';
import { EmptyState } from '../components/marketplace/EmptyState';

export function NotificationsScreen() {
  const navigate = useNavigate();
  const { notifications, markNotificationRead, markAllRead } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="px-4 pt-2 pb-6 space-y-4">
      {/* Clean Mobile Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#EEF2F6] text-slate-800 shadow-sm hover:border-[#FF385C]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-slate-900 leading-tight truncate">
              Notifications
            </h1>
            <p className="text-[11px] text-slate-500">
              {unread} {unread === 1 ? 'unread alert' : 'unread alerts'}
            </p>
          </div>
        </div>

        {unread > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1 rounded-full bg-[#FF385C]/10 px-3 py-1.5 text-[11px] font-semibold text-[#FF385C] hover:bg-[#FF385C] hover:text-white transition-colors shrink-0 whitespace-nowrap"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="You're all caught up"
          description="New listing alerts, price drops, and tour reminders will appear here."
        />
      ) : (
        <div className="space-y-2.5">
          {notifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onClick={() => {
                markNotificationRead(notif.id);
                if (notif.route) navigate(notif.route);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
