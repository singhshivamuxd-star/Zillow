import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function TopHeader() {
  const { notifications } = useApp();
  const navigate = useNavigate();

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  return (
    <header className="shrink-0 z-30 px-4 pt-3 pb-2.5 flex items-center justify-between gap-2.5 bg-white">
      {/* Extreme Left: Zillow Logo */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        className="shrink-0"
      >
        <Link
          to="/explore"
          aria-label="Stellar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#DDDDDD] shadow-sm hover:border-[#222222] transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <g fill="none" stroke="#FF385C" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="2.5" x2="12" y2="6.5" />
              <line x1="12" y1="17.5" x2="12" y2="21.5" />
              <line x1="2.5" y1="12" x2="6.5" y2="12" />
              <line x1="17.5" y1="12" x2="21.5" y2="12" />
              <line x1="5.3" y1="5.3" x2="8.1" y2="8.1" />
              <line x1="15.9" y1="15.9" x2="18.7" y2="18.7" />
              <line x1="18.7" y1="5.3" x2="15.9" y2="8.1" />
              <line x1="8.1" y1="15.9" x2="5.3" y2="18.7" />
            </g>
            <circle cx="12" cy="12" r="2.2" fill="#FF385C" />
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

      {/* Right: Notifications */}
      <div className="flex items-center justify-end gap-1.5">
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
