import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarClock, MapPin, Video, X, ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/marketplace/EmptyState';
import { BookingCalendar } from '../components/marketplace/BookingCalendar';
import { TimeSlotSelector } from '../components/marketplace/TimeSlotSelector';
import { formatDate } from '../utils/formatters';
import { cn } from '../utils/cn';

const TOUR_TABS = ['Upcoming', 'Pending', 'Completed'];

export function ToursScreen() {
  const navigate = useNavigate();
  const { tours, properties, cancelTour, rescheduleTour } = useApp();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [rescheduleTarget, setRescheduleTarget] = useState(null);
  const [newDate, setNewDate] = useState('2026-12-07');
  const [newTime, setNewTime] = useState('1:30 PM');

  const filteredTours = useMemo(
    () => tours.filter((t) => t.status === activeTab),
    [tours, activeTab]
  );

  return (
    <div className="px-4 pt-2 pb-6 space-y-4">
      {/* Clean Mobile Header */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white border border-[#EEF2F6] text-slate-800 shadow-sm hover:border-[#FF385C]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">My Tours</h1>
          <p className="text-[11px] text-slate-500">
            {tours.length} {tours.length === 1 ? 'tour' : 'tours'} scheduled
          </p>
        </div>
      </div>

      {/* Full-Width Status Tabs */}
      <div className="grid grid-cols-3 rounded-xl bg-white border border-[#EEF2F6] p-1 shadow-sm">
        {TOUR_TABS.map((tab) => {
          const count = tours.filter((t) => t.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                'rounded-lg py-1.5 text-[11px] font-semibold transition-colors',
                activeTab === tab
                  ? 'bg-[#FF385C] text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              )}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Tour Cards or Empty State */}
      {filteredTours.length === 0 ? (
        <EmptyState
          icon={CalendarClock}
          title={`No ${activeTab.toLowerCase()} tours`}
          description="Explore properties and schedule an in-person or virtual tour."
          action={
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="rounded-xl bg-[#FF385C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#093C75]"
            >
              Browse Properties
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredTours.map((tour) => {
            const prop = properties.find((p) => p.id === tour.propertyId) || properties[0];
            return (
              <div
                key={tour.id}
                className="rounded-[18px] bg-white border border-[#EEF2F6] p-3.5 shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    onClick={() => navigate(`/property/${prop.id}`)}
                    className="h-20 w-20 rounded-xl object-cover cursor-pointer shrink-0 bg-slate-100"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-bold',
                          tour.status === 'Upcoming'
                            ? 'bg-emerald-50 text-emerald-700'
                            : tour.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                        )}
                      >
                        {tour.status}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#FF385C]">
                        {tour.type === 'Virtual' ? (
                          <Video className="h-3 w-3" />
                        ) : (
                          <MapPin className="h-3 w-3" />
                        )}
                        {tour.type}
                      </span>
                    </div>

                    <h3
                      onClick={() => navigate(`/property/${prop.id}`)}
                      className="text-xs font-bold text-slate-900 hover:text-[#FF385C] cursor-pointer truncate"
                    >
                      {prop.address}, {prop.city}
                    </h3>
                    <p className="text-[11px] font-medium text-slate-500">
                      {formatDate(tour.date)} &bull; {tour.time}
                    </p>
                  </div>
                </div>

                {tour.status !== 'Completed' && (
                  <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setRescheduleTarget(tour);
                        setNewDate(tour.date);
                        setNewTime(tour.time);
                      }}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] py-2 text-[11px] font-semibold text-slate-800 hover:border-[#FF385C]"
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      onClick={() => cancelTour(tour.id)}
                      className="rounded-xl border border-rose-200 bg-rose-50 py-2 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      Cancel Tour
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Reschedule Modal */}
      <AnimatePresence>
        {rescheduleTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRescheduleTarget(null)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-5 border border-[#EEF2F6] shadow-elevated space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Reschedule Tour</h3>
                <button
                  type="button"
                  onClick={() => setRescheduleTarget(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <BookingCalendar selectedDate={newDate} onSelectDate={setNewDate} />
              <TimeSlotSelector selectedTime={newTime} onSelectTime={setNewTime} />

              <button
                type="button"
                onClick={() => {
                  rescheduleTour(rescheduleTarget.id, newDate, newTime);
                  setRescheduleTarget(null);
                }}
                className="w-full rounded-xl bg-[#FF385C] py-2.5 text-xs font-semibold text-white hover:bg-[#093C75]"
              >
                Confirm New Time
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
