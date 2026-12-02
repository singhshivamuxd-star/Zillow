import { AnimatePresence, motion } from 'framer-motion';
import { TopHeader } from './TopHeader';
import { BottomNavigation } from './BottomNavigation';
import { useApp } from '../../context/AppContext';

export function AppLayout({ children, hideNav = false }) {
  const { toast } = useApp();

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center md:p-6"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, #F1F5F9 0%, #E2E8F0 55%, #CBD5E1 100%)',
      }}
    >
      {/* Subtle soft blue ambient glow behind desktop phone mockup */}
      <div
        className="hidden md:block pointer-events-none fixed h-[700px] w-[540px] rounded-full bg-[#FF385C]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Mobile Phone Mockup Chassis on Desktop, Fullscreen on Mobile */}
      <div className="relative w-full min-h-screen md:min-h-0 md:w-[376px] md:h-[780px] md:rounded-[48px] md:p-[8px] md:shadow-[0_28px_70px_-15px_rgba(15,23,42,0.45)] md:bg-gradient-to-b md:from-[#48484A] md:to-[#111111] flex flex-col">
        {/* Hardware Side Buttons (Desktop Mockup Only) */}
        <div
          className="hidden md:block absolute -left-[3px] top-28 h-8 w-[3px] rounded-l bg-[#3A3A3C]"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -left-[3px] top-40 h-12 w-[3px] rounded-l bg-[#3A3A3C]"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -left-[3px] top-56 h-12 w-[3px] rounded-l bg-[#3A3A3C]"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-[3px] top-44 h-16 w-[3px] rounded-r bg-[#3A3A3C]"
          aria-hidden="true"
        />

        {/* Inner App Viewport (transform traps fixed modals inside phone frame on desktop) */}
        <div
          className="relative flex-1 flex flex-col overflow-hidden md:rounded-[40px] md:[transform:translateZ(0)]"
          style={{
            background:
              'linear-gradient(180deg, #F8FAFC 0%, #EFF6FC 50%, #E2EEF9 100%)',
          }}
        >
          {/* Subtle Top Notch / Dynamic Island on Desktop */}
          <div className="hidden md:flex justify-center pt-2 pb-0.5 shrink-0">
            <div className="h-5 w-24 rounded-full bg-slate-900" />
          </div>

          {!hideNav && <TopHeader />}

          <main className="flex-1 overflow-y-auto no-scrollbar">
            {children}
          </main>

          {!hideNav && <BottomNavigation />}

          {/* Toast Notification inside Phone Viewport */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg whitespace-nowrap"
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
