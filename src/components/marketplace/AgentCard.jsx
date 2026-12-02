import { Star, Phone, Mail, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AgentCard({ agent, propertyId }) {
  const navigate = useNavigate();

  if (!agent) return null;

  return (
    <div className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-4">
      <div className="flex items-center gap-3.5">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="h-14 w-14 rounded-2xl object-cover border border-line"
        />
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold text-ink truncate">{agent.name}</p>
          <p className="text-xs text-ink-secondary truncate">
            {agent.title} &bull; {agent.brokerage}
          </p>
          <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-ink">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{agent.rating}</span>
            <span className="font-normal text-ink-secondary">({agent.reviews} reviews)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${agent.phone.replace(/\D/g, '')}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas py-2.5 text-xs font-semibold text-ink hover:border-primary transition-colors"
        >
          <Phone className="h-3.5 w-3.5 text-primary" />
          Call
        </a>
        <a
          href={`mailto:${agent.email}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas py-2.5 text-xs font-semibold text-ink hover:border-primary transition-colors"
        >
          <Mail className="h-3.5 w-3.5 text-primary" />
          Email
        </a>
        <button
          type="button"
          onClick={() => navigate(propertyId ? `/contact-agent/${propertyId}` : '/messages')}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-light py-2.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Message
        </button>
      </div>
    </div>
  );
}
