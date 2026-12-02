import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ConfirmationModal } from '../components/marketplace/ConfirmationModal';
import { formatCurrency } from '../utils/formatters';

export function ContactAgentScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, user } = useApp();

  const property = properties.find((p) => p.id === id) || properties[0];
  const agent = property.agent;

  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    message: `Hi ${agent.name.split(' ')[0]}, I'm interested in ${property.address} (${formatCurrency(property.price)}). Could you share more details?`,
  });
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setConfirmed(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 space-y-6">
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
          <h1 className="font-editorial text-2xl sm:text-3xl text-navy">Contact Agent</h1>
          <p className="text-xs text-ink-secondary">Direct inquiry for {property.address}</p>
        </div>
      </div>

      {/* Agent & Property Reference Card */}
      <div className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-4">
        <div className="flex items-center gap-3.5">
          <img
            src={agent.avatar}
            alt={agent.name}
            className="h-14 w-14 rounded-2xl object-cover border border-line"
          />
          <div className="flex-1 min-w-0">
            <p className="text-base font-semibold text-ink">{agent.name}</p>
            <p className="text-xs text-ink-secondary">{agent.brokerage}</p>
            <p className="text-xs text-primary font-medium mt-0.5">{agent.phone}</p>
          </div>
          <div className="flex gap-2">
            <a
              href={`tel:${agent.phone.replace(/\D/g, '')}`}
              aria-label="Call agent"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas border border-line text-primary hover:border-primary"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${agent.email}`}
              aria-label="Email agent"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-canvas border border-line text-primary hover:border-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-canvas p-3 border border-line">
          <img
            src={property.images[0]}
            alt={property.title}
            className="h-14 w-20 rounded-lg object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink truncate">{property.address}</p>
            <p className="text-xs text-ink-secondary">
              {formatCurrency(property.price)} &bull; {property.beds} bd &bull; {property.baths} ba
            </p>
          </div>
        </div>
      </div>

      {/* Inquiry Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-surface border border-line p-5 sm:p-6 shadow-card space-y-4"
      >
        <div>
          <label className="block text-xs font-semibold text-ink-secondary mb-1">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-ink-secondary mb-1">
            Message
          </label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          <Send className="h-4 w-4" />
          Send Inquiry
        </button>
      </form>

      <ConfirmationModal
        open={confirmed}
        onClose={() => {
          setConfirmed(false);
          navigate(`/property/${property.id}`);
        }}
        title="Inquiry Sent"
        message={`Your inquiry regarding ${property.address} has been logged for ${agent.name} (local UI preview).`}
        confirmLabel="Back to Property"
      />
    </div>
  );
}
