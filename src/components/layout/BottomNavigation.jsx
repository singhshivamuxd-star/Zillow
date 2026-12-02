import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, MessageSquare, User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useApp } from '../../context/AppContext';

export function BottomNavigation() {
  const { savedIds, conversations } = useApp();
  const unreadMsgs = conversations.filter((c) => c.unread).length;

  const tabs = [
    { label: 'Explore', to: '/explore', icon: Search },
    { label: 'Wishlists', to: '/saved', icon: Heart, badge: savedIds.length },
    { label: 'Inbox', to: '/messages', icon: MessageSquare, badge: unreadMsgs },
    { label: 'Profile', to: '/profile', icon: User },
  ];

  return (
    <nav
      aria-label="App Bottom Navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#EBEBEB] px-2 pt-1.5 pb-2 pb-safe"
    >
      <div className="grid grid-cols-4 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-center gap-1 py-1 transition-colors',
                  isActive ? 'text-[#FF385C]' : 'text-[#717171] hover:text-[#222222]'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative flex items-center justify-center">
                    <Icon
                      className={cn(
                        'h-[22px] w-[22px]',
                        isActive ? 'stroke-[2.2]' : 'stroke-[1.7]'
                      )}
                    />
                    <AnimatePresence mode="popLayout">
                      {tab.badge > 0 && (
                        <motion.span
                          key={tab.badge}
                          initial={{ scale: 0.4, opacity: 0 }}
                          animate={{ scale: [1.35, 1], opacity: 1 }}
                          exit={{ scale: 0.4, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                          className="absolute -top-1 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF385C] px-1 text-[9px] font-bold text-white"
                        >
                          {tab.badge}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <span
                    className={cn(
                      'text-[10px] tracking-tight',
                      isActive ? 'font-semibold' : 'font-medium'
                    )}
                  >
                    {tab.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
