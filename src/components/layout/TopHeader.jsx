import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, MessageSquare, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function TopHeader() {
  const { notifications, conversations } = useApp();
  const navigate = useNavigate();

  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const unreadMsgs = conversations.filter((c) => c.unread).length;

  return (
    <header className="shrink-0 z-30 px-4 pt-3 pb-2.5 flex items-center justify-between gap-2.5 bg-white">
      {/* Extreme Left: Zillow Logo */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        className="shrink-0"
      >
        <Link
          to="/home"
          aria-label="Home"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#DDDDDD] shadow-sm hover:border-[#222222] transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-[#FF385C]"
            aria-hidden="true"
          >
            <path d="M12.02 2L2 9.2v2.45l3.08-1.9c1.9-1.15 4.2-1.85 6.92-1.85 2.75 0 5.05.7 6.92 1.85L22 11.65V9.2L12.02 2zm0 7.65c-2.6 0-4.95.65-6.92 1.75v9.6h13.84v-9.6c-1.97-1.1-4.32-1.75-6.92-1.75z" />
          </svg>
        </Link>
      </motion.div>

      {/* Center: "Start your search" Pill */}
      <button
        type="button"
        onClick={() => navigate('/explore')}
        className="flex-1 min-w-0 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#EBEBEB] px-4 py-2 shadow-pill hover:border-[#DDDDDD] transition-colors"
      >
        <Search className="h-4 w-4 text-[#222222] stroke-[2.2] shrink-0" />
        <span className="text-[13px] font-semibold text-[#222222] truncate">
          Start your search
        </span>
      </button>

      {/* Right: Messages & Notifications */}
      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => navigate('/messages')}
          aria-label="Messages"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#DDDDDD] text-[#222222] shadow-sm hover:border-[#222222] transition-colors"
        >
          <MessageSquare className="h-4 w-4" />
          {unreadMsgs > 0 && (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#FF385C]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/95 border border-slate-200/80 text-slate-700 shadow-sm hover:text-[#FF385C] transition-colors"
        >
          <Bell className="h-4 w-4" />
          {unreadNotifs > 0 && (
            <span className="absolute top-1 right-1 flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-[#FF385C] px-1 text-[9px] font-bold text-white">
              {unreadNotifs}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
