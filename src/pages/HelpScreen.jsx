import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Flag, Send } from 'lucide-react';
import { helpFaqs } from '../data/marketplaceData';
import { useApp } from '../context/AppContext';
import { ConfirmationModal } from '../components/marketplace/ConfirmationModal';
import { cn } from '../utils/cn';

export function HelpScreen() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [openIdx, setOpenIdx] = useState(0);
  const [supportMsg, setSupportMsg] = useState('');
  const [reportModal, setReportModal] = useState(false);

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportMsg.trim()) return;
    setSupportMsg('');
    showToast('Support request logged locally');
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
          <h1 className="font-editorial text-2xl sm:text-3xl text-navy">Help &amp; Support</h1>
          <p className="text-xs text-ink-secondary">FAQs, support &amp; listing reports</p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="rounded-2xl bg-surface border border-line shadow-card divide-y divide-line overflow-hidden">
        {helpFaqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left hover:bg-canvas transition-colors"
              >
                <span className="text-sm font-semibold text-ink">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-ink-secondary shrink-0 transition-transform',
                    isOpen && 'rotate-180 text-primary'
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 text-sm text-ink-secondary leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Support */}
      <form
        onSubmit={handleSupportSubmit}
        className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-3"
      >
        <h2 className="text-sm font-semibold text-ink">Contact Support</h2>
        <textarea
          rows={3}
          value={supportMsg}
          onChange={(e) => setSupportMsg(e.target.value)}
          placeholder="Describe your question or issue..."
          className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setReportModal(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:underline"
          >
            <Flag className="h-3.5 w-3.5" />
            Report a Listing Issue
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary-hover"
          >
            <Send className="h-3.5 w-3.5" />
            Submit Ticket
          </button>
        </div>
      </form>

      {/* Terms & Privacy Links */}
      <div className="flex items-center justify-center gap-6 text-xs text-ink-secondary pt-2">
        <button
          type="button"
          onClick={() => showToast('Terms of Service (Demo UI)')}
          className="hover:text-primary underline"
        >
          Terms of Service
        </button>
        <button
          type="button"
          onClick={() => showToast('Privacy Policy (Demo UI)')}
          className="hover:text-primary underline"
        >
          Privacy Policy
        </button>
      </div>

      <ConfirmationModal
        open={reportModal}
        onClose={() => setReportModal(false)}
        title="Listing Report Submitted"
        message="Thank you for flagging an inaccurate listing detail. Our moderation team reviews all local UI reports."
      />
    </div>
  );
}
