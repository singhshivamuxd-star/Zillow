import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Calculator, MessageSquare } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

const BUYING_STEPS = [
  {
    step: '01',
    title: 'Define Your Budget & Pre-Approval',
    desc: 'Review your down payment, monthly comfort zone, and secure a lender pre-approval letter before touring.',
  },
  {
    step: '02',
    title: 'Explore Neighborhoods & Tour Homes',
    desc: 'Compare walk scores, transit access, and school zones, then schedule in-person or virtual walkthroughs.',
  },
  {
    step: '03',
    title: 'Craft a Competitive Offer',
    desc: 'Partner with your advisor to structure price, earnest money, inspection contingencies, and closing timeline.',
  },
  {
    step: '04',
    title: 'Inspection, Appraisal & Closing',
    desc: 'Complete due diligence, finalize underwriting, conduct your final walkthrough, and receive the keys.',
  },
];

export function BuyGuideScreen() {
  const navigate = useNavigate();
  const [homePrice, setHomePrice] = useState(950000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.25);

  const loanAmount = homePrice * (1 - downPct / 100);
  const monthlyRate = rate / 100 / 12;
  const n = 360;
  const monthlyPI =
    monthlyRate > 0
      ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
        (Math.pow(1 + monthlyRate, n) - 1)
      : loanAmount / n;

  return (
    <div className="px-4 py-4 space-y-6">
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
          <h1 className="font-editorial text-3xl text-navy">Home Buying Guide</h1>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Step-by-step roadmap, viewing tips &amp; financing estimator
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 gap-3.5">
        {BUYING_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-2"
          >
            <span className="text-xs font-bold text-primary">STEP {item.step}</span>
            <h2 className="text-base font-semibold text-ink">{item.title}</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Mortgage Estimator UI */}
      <div className="rounded-2xl bg-surface border border-line p-6 shadow-card space-y-5">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          <h2 className="font-editorial text-2xl text-navy">Monthly Mortgage Estimator</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Home Price ($)
            </label>
            <input
              type="number"
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-semibold text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Down Payment (%)
            </label>
            <input
              type="number"
              value={downPct}
              onChange={(e) => setDownPct(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-semibold text-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-secondary mb-1">
              Interest Rate (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-semibold text-ink"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-primary-light/60 p-4 border border-primary/20">
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-wider">
              Estimated Principal &amp; Interest
            </p>
            <p className="font-editorial text-3xl text-navy mt-0.5">
              {formatCurrency(Math.round(monthlyPI))}
              <span className="font-sans text-sm font-normal text-ink-secondary"> / mo</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/contact-agent/prop-101')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            <MessageSquare className="h-4 w-4" />
            Contact a Buyer Advisor
          </button>
        </div>
      </div>

      {/* Viewing Checklist */}
      <div className="rounded-2xl bg-surface border border-line p-5 shadow-card space-y-3">
        <h3 className="text-base font-semibold text-ink">Property Viewing Tips</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink-secondary">
          {[
            'Check natural light orientation at different times of day',
            'Inspect roof age, HVAC service dates, and window seals',
            'Test water pressure and check under-sink plumbing',
            'Walk the block at rush hour to gauge noise & parking',
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
