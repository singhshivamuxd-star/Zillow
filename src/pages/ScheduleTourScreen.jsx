import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, CalendarClock, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BookingCalendar } from '../components/marketplace/BookingCalendar';
import { TimeSlotSelector } from '../components/marketplace/TimeSlotSelector';
import { formatCurrency } from '../utils/formatters';
import { cn } from '../utils/cn';

export function ScheduleTourScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, user, addTour } = useApp();

  const property = properties.find((p) => p.id === id) || properties[0];

  const [tourType, setTourType] = useState('In-Person');
  const [date, setDate] = useState('2026-12-06');
  const [time, setTime] = useState('10:30 AM');
  const [visitors, setVisitors] = useState(2);
  const [message, setMessage] = useState('');
  const [editingDate, setEditingDate] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = (e) => {
    e.preventDefault();
    addTour({
      propertyId: property.id,
      date,
      time,
      type: tourType,
      notes: message || `Booked by ${user.name} (${visitors} visitors)`,
    });
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-lg px-5 py-12">
        <div className="rounded-3xl bg-white border border-[#EBEBEB] p-8 text-center shadow-elevated space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0F3] text-[#FF385C]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-[22px] font-bold text-[#222222]">
              Tour request sent
            </h1>
            <p className="text-[14px] text-[#717171]">
              {property.title} · {date} at {time} ({tourType})
            </p>
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => navigate('/tours')}
              className="w-full rounded-xl bg-[#FF385C] hover:bg-[#E31C5F] py-3 text-[15px] font-semibold text-white transition-colors"
            >
              View my trips &amp; tours
            </button>
            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="w-full rounded-xl border border-[#222222] py-3 text-[15px] font-semibold text-[#222222] hover:bg-[#F7F7F7] transition-colors"
            >
              Back to Explore
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleConfirm} className="bg-white pb-28">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between bg-white border-b border-[#EBEBEB] px-4 py-3.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F7F7F7]"
        >
          <ArrowLeft className="h-5 w-5 text-[#222222]" />
        </button>
        <h1 className="text-[16px] font-bold text-[#222222]">Request a tour</h1>
        <div className="w-8" />
      </div>

      <div className="px-5 pt-5 space-y-6">
        {/* Property Summary Card */}
        <div className="flex items-center gap-3.5 pb-5 border-b border-[#EBEBEB]">
          <img
            src={property.images[0]}
            alt={property.title}
            className="h-24 w-24 rounded-xl object-cover shrink-0 bg-[#F7F7F7]"
          />
          <div className="min-w-0 space-y-1">
            <p className="text-[12px] text-[#717171]">{property.propertyType}</p>
            <p className="text-[15px] font-semibold text-[#222222] line-clamp-2">
              {property.title}
            </p>
            <div className="flex items-center gap-1 text-[12px] font-medium text-[#222222]">
              <Star className="h-3 w-3 fill-[#222222] text-[#222222]" />
              <span>{property.rating || '4.9'} (42)</span>
              <span className="text-[#717171]">· Verified</span>
            </div>
          </div>
        </div>

        {/* Your Tour */}
        <div className="space-y-4 pb-5 border-b border-[#EBEBEB]">
          <h2 className="text-[19px] font-semibold text-[#222222]">Your tour</h2>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[15px] font-semibold text-[#222222]">Date &amp; time</p>
              <p className="text-[14px] text-[#717171]">
                {date} · {time}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditingDate(!editingDate)}
              className="text-[15px] font-semibold text-[#222222] underline"
            >
              {editingDate ? 'Done' : 'Edit'}
            </button>
          </div>

          {editingDate && (
            <div className="space-y-3 pt-2">
              <BookingCalendar selectedDate={date} onSelect={setDate} />
              <TimeSlotSelector selectedTime={time} onSelect={setTime} />
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[15px] font-semibold text-[#222222]">Tour type</p>
              <p className="text-[14px] text-[#717171]">{tourType} · {visitors} visitors</p>
            </div>
            <div className="flex items-center gap-1.5">
              {['In-Person', 'Virtual'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTourType(t)}
                  className={cn(
                    'rounded-full px-3 py-1 text-[12px] font-semibold border transition-colors',
                    tourType === t
                      ? 'bg-[#222222] text-white border-[#222222]'
                      : 'bg-white text-[#222222] border-[#DDDDDD]'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div className="space-y-3 pb-5 border-b border-[#EBEBEB]">
          <h2 className="text-[19px] font-semibold text-[#222222]">Listing price</h2>
          <div className="flex items-center justify-between text-[15px] text-[#222222]">
            <span>{property.listingType === 'rent' ? 'Monthly rent' : 'Asking price'}</span>
            <span className="font-semibold">{formatCurrency(property.price)}</span>
          </div>
          <div className="flex items-center justify-between text-[15px] font-bold text-[#222222] pt-2 border-t border-[#EBEBEB]">
            <span>Tour fee</span>
            <span>Free</span>
          </div>
        </div>

        {/* Message the Agent */}
        <div className="space-y-3 pb-5 border-b border-[#EBEBEB]">
          <h2 className="text-[19px] font-semibold text-[#222222]">Message the agent</h2>
          <p className="text-[13px] text-[#717171]">
            Share what you&apos;re looking for in this home and any questions.
          </p>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hi! I'd love to tour this property..."
            className="w-full rounded-xl border border-[#DDDDDD] p-3.5 text-[14px] text-[#222222] placeholder:text-[#717171] focus:border-[#222222] focus:outline-none"
          />
        </div>

        {/* Cancellation Policy */}
        <div className="space-y-1.5 pb-5 border-b border-[#EBEBEB]">
          <h2 className="text-[19px] font-semibold text-[#222222]">Cancellation policy</h2>
          <p className="text-[14px] text-[#717171]">
            Cancel or reschedule anytime before your scheduled tour at no cost.
          </p>
        </div>

        {/* Info Banner */}
        <div className="flex items-start gap-3 rounded-2xl bg-[#F7F7F7] p-4">
          <CalendarClock className="h-6 w-6 text-[#FF385C] shrink-0 mt-0.5" />
          <p className="text-[13px] text-[#222222] leading-relaxed">
            Your tour won&apos;t be confirmed until the listing agent accepts your request.
          </p>
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#EBEBEB] px-5 py-3.5 pb-safe">
        <button
          type="submit"
          className="w-full rounded-xl bg-[#FF385C] hover:bg-[#E31C5F] py-3.5 text-[16px] font-semibold text-white shadow-sm transition-colors"
        >
          Request a tour
        </button>
      </div>
    </form>
  );
}
