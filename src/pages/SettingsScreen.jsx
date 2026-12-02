import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, HelpCircle, Info, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ConfirmationModal } from '../components/marketplace/ConfirmationModal';

export function SettingsScreen() {
  const navigate = useNavigate();
  const { settings, setSettings, showToast } = useApp();
  const [logoutModal, setLogoutModal] = useState(false);

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
    showToast('Preference updated');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-6 space-y-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-line text-ink"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-editorial text-2xl sm:text-3xl text-navy">Settings</h1>
          <p className="text-xs text-ink-secondary">App preferences &amp; privacy</p>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-4">
        <h2 className="text-sm font-semibold text-ink">Notification Preferences</h2>
        {[
          { key: 'pushAlerts', label: 'New Property Alerts' },
          { key: 'priceDrops', label: 'Price Reduction Alerts' },
          { key: 'tourReminders', label: 'Tour Reminders' },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-center justify-between py-1 cursor-pointer"
          >
            <span className="text-sm text-ink-secondary">{item.label}</span>
            <input
              type="checkbox"
              checked={settings[item.key]}
              onChange={() => toggle(item.key)}
              className="h-4 w-4 accent-primary rounded"
            />
          </label>
        ))}
      </div>

      {/* Location & Privacy */}
      <div className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-4">
        <h2 className="text-sm font-semibold text-ink">Location &amp; Privacy</h2>
        <label className="flex items-center justify-between py-1 cursor-pointer">
          <span className="text-sm text-ink-secondary">Use Current Location for Map</span>
          <input
            type="checkbox"
            checked={settings.locationAccess}
            onChange={() => toggle('locationAccess')}
            className="h-4 w-4 accent-primary rounded"
          />
        </label>
        <label className="flex items-center justify-between py-1 cursor-pointer">
          <span className="text-sm text-ink-secondary">Share Viewing Activity with Agents</span>
          <input
            type="checkbox"
            checked={settings.shareActivity}
            onChange={() => toggle('shareActivity')}
            className="h-4 w-4 accent-primary rounded"
          />
        </label>
      </div>

      {/* Theme & Support */}
      <div className="rounded-2xl bg-surface border border-line shadow-card divide-y divide-line overflow-hidden">
        <div className="flex items-center justify-between p-4">
          <span className="text-sm font-medium text-ink">Appearance</span>
          <select
            value={settings.theme}
            onChange={(e) => {
              setSettings((p) => ({ ...p, theme: e.target.value }));
              showToast(`Theme set to ${e.target.value}`);
            }}
            className="rounded-xl border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink"
          >
            <option value="Light">Light</option>
            <option value="System">System</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => navigate('/help')}
          className="w-full flex items-center justify-between p-4 hover:bg-canvas text-left"
        >
          <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ink">
            <HelpCircle className="h-4 w-4 text-primary" />
            Help &amp; Support
          </span>
          <ChevronRight className="h-4 w-4 text-ink-secondary" />
        </button>

        <div className="flex items-center justify-between p-4">
          <span className="inline-flex items-center gap-2.5 text-sm font-medium text-ink">
            <Info className="h-4 w-4 text-primary" />
            About Keystone Marketplace
          </span>
          <span className="text-xs text-ink-secondary">v1.0.0 (UI Demo)</span>
        </div>
      </div>

      {/* Logout UI Placeholder */}
      <button
        type="button"
        onClick={() => setLogoutModal(true)}
        className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-3.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
      >
        <LogOut className="h-4 w-4" />
        Sign Out (Reset Onboarding)
      </button>

      <ConfirmationModal
        open={logoutModal}
        onClose={() => setLogoutModal(false)}
        title="Sign Out Placeholder"
        message="This UI-only app has no authentication. Confirming will return you to the Onboarding experience."
        confirmLabel="Replay Onboarding"
        onConfirm={() => {
          localStorage.removeItem('keystone_onboarded');
          setLogoutModal(false);
          navigate('/onboarding');
        }}
      />
    </div>
  );
}
