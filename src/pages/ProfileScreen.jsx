import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Star,
  Globe,
  Check,
  ShieldCheck,
  Settings,
  HelpCircle,
  Heart,
  CalendarClock,
  ChevronRight,
  Edit3,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ProfileScreen() {
  const navigate = useNavigate();
  const { user, setUser, savedIds, tours, showToast } = useApp();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [draftLocation, setDraftLocation] = useState(user.location);

  const handleSave = (e) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: draftName.trim() || prev.name,
      location: draftLocation.trim() || prev.location,
    }));
    setEditing(false);
    showToast('Profile updated');
  };

  return (
    <div className="bg-white px-5 pt-4 pb-10 space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <h1 className="text-[26px] font-bold text-[#222222]">Profile</h1>
        <button
          type="button"
          onClick={() => setEditing(!editing)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DDDDDD] px-3.5 py-1.5 text-[13px] font-semibold text-[#222222] hover:border-[#222222] transition-colors"
        >
          <Edit3 className="h-3.5 w-3.5" />
          {editing ? 'Cancel' : 'Edit'}
        </button>
      </div>

      {/* Edit Form */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#EBEBEB] bg-[#F7F7F7] p-4 space-y-3"
        >
          <input
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-[14px] text-[#222222] focus:border-[#222222] focus:outline-none"
          />
          <input
            type="text"
            value={draftLocation}
            onChange={(e) => setDraftLocation(e.target.value)}
            placeholder="Location"
            className="w-full rounded-xl border border-[#DDDDDD] bg-white px-3.5 py-2.5 text-[14px] text-[#222222] focus:border-[#222222] focus:outline-none"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-[#FF385C] py-2.5 text-[14px] font-semibold text-white"
          >
            Save changes
          </button>
        </form>
      )}

      {/* Airbnb Elevated Profile Card */}
      <div className="grid grid-cols-5 items-center rounded-3xl bg-white border border-[#EBEBEB] p-5 shadow-elevated">
        <div className="col-span-3 flex flex-col items-center text-center pr-3">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="h-20 w-20 rounded-full object-cover bg-[#F7F7F7]"
            />
            <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#FF385C] text-white shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
          </div>
          <h2 className="mt-2.5 text-[22px] font-bold text-[#222222] leading-tight">
            {user.name}
          </h2>
          <p className="text-[12px] font-semibold text-[#717171]">
            Verified Buyer
          </p>
        </div>

        <div className="col-span-2 border-l border-[#EBEBEB] pl-4 space-y-2.5">
          <div>
            <p className="text-[18px] font-bold text-[#222222] leading-none">
              {tours.length}
            </p>
            <p className="text-[11px] text-[#717171]">Tours</p>
          </div>
          <div className="border-t border-[#EBEBEB] pt-2">
            <p className="inline-flex items-center gap-1 text-[18px] font-bold text-[#222222] leading-none">
              5.0 <Star className="h-3.5 w-3.5 fill-[#222222] text-[#222222]" />
            </p>
            <p className="text-[11px] text-[#717171]">Rating</p>
          </div>
          <div className="border-t border-[#EBEBEB] pt-2">
            <p className="text-[18px] font-bold text-[#222222] leading-none">
              {savedIds.length}
            </p>
            <p className="text-[11px] text-[#717171]">Saved</p>
          </div>
        </div>
      </div>

      {/* Location Row */}
      <div className="flex items-center gap-3 text-[15px] text-[#222222]">
        <Globe className="h-5 w-5 text-[#222222] shrink-0" />
        <span>Lives in {user.location}</span>
      </div>

      <hr className="border-[#EBEBEB]" />

      {/* Reviews Carousel */}
      <div className="space-y-3">
        <h3 className="text-[19px] font-semibold text-[#222222]">
          {user.name.split(' ')[0]}&apos;s reviews
        </h3>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {[
            {
              author: 'Kathleen M.',
              date: '1 month ago',
              quote:
                '"Great communication and punctual for every property walkthrough. Pleasure working together!"',
            },
            {
              author: 'Marcus T.',
              date: '2 months ago',
              quote:
                '"Very clear on neighborhood requirements and quick to follow up after tours."',
            },
          ].map((rev) => (
            <div
              key={rev.author}
              className="shrink-0 w-64 rounded-2xl border border-[#DDDDDD] p-4 space-y-3 bg-white"
            >
              <p className="text-[14px] text-[#222222] leading-relaxed line-clamp-3">
                {rev.quote}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#222222] text-[13px] font-bold text-white">
                  {rev.author[0]}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#222222]">
                    {rev.author}
                  </p>
                  <p className="text-[11px] text-[#717171]">{rev.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-[#EBEBEB]" />

      {/* Confirmed Information */}
      <div className="space-y-3">
        <h3 className="text-[19px] font-semibold text-[#222222]">
          {user.name.split(' ')[0]}&apos;s confirmed information
        </h3>
        <div className="space-y-2.5">
          {['Identity', 'Email address', 'Phone number'].map((item) => (
            <div key={item} className="flex items-center gap-3 text-[15px] text-[#222222]">
              <Check className="h-5 w-5 text-[#222222] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-[#EBEBEB]" />

      {/* Account & Quick Links */}
      <div className="space-y-1">
        {[
          { label: 'Wishlists', to: '/saved', icon: Heart },
          { label: 'Scheduled tours', to: '/tours', icon: CalendarClock },
          { label: 'Settings', to: '/settings', icon: Settings },
          { label: 'Get help', to: '/help', icon: HelpCircle },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className="flex w-full items-center justify-between py-3.5 text-left border-b border-[#EBEBEB] last:border-0"
            >
              <div className="flex items-center gap-3.5">
                <Icon className="h-5 w-5 text-[#222222]" />
                <span className="text-[15px] font-medium text-[#222222]">
                  {item.label}
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-[#717171]" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
