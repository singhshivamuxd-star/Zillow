import { useMemo, useState } from 'react';
import { Search, CheckCircle2, MessageSquarePlus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { RatingStars } from '../common/RatingStars';
import { SectionHeading } from '../common/SectionHeading';
import { reviewsSummary, initialReviews } from '../../data/reviews';
import { formatDate } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const TYPE_FILTERS = ['All', 'Buyer', 'Seller'];

export function ReviewsSection() {
  const [reviews, setReviews] = useState(initialReviews);
  const [typeFilter, setTypeFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // New review form state
  const [formState, setFormState] = useState({
    author: '',
    location: '',
    type: 'Buyer',
    rating: 5,
    summary: '',
    comment: '',
  });

  const filteredReviews = useMemo(() => {
    return reviews.filter((rev) => {
      if (typeFilter !== 'All' && rev.type !== typeFilter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${rev.author} ${rev.location} ${rev.summary} ${rev.comment}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reviews, typeFilter, query]);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!formState.author.trim() || !formState.comment.trim()) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      author: formState.author.trim(),
      location: formState.location.trim() || 'DMV Metro',
      type: formState.type,
      rating: Number(formState.rating),
      summary: formState.summary.trim() || 'Verified Client Experience',
      comment: formState.comment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: false,
    };

    setReviews((prev) => [newRev, ...prev]);
    setFormState({
      author: '',
      location: '',
      type: 'Buyer',
      rating: 5,
      summary: '',
      comment: '',
    });
    setModalOpen(false);
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 bg-bg-warm border-b border-border-subtle">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Verified Client Reviews"
          subtitle="Feedback from buyers, sellers, and relocating families across Maryland, Washington, D.C., and Northern Virginia."
          action={
            <Button
              variant="outline"
              size="sm"
              leftIcon={MessageSquarePlus}
              onClick={() => setModalOpen(true)}
            >
              Write a Review
            </Button>
          }
        />

        {/* Rating Summary Dashboard */}
        <Card variant="default" padding="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-start lg:border-r lg:border-border-subtle lg:pr-8 space-y-2">
              <p className="font-serif text-5xl font-semibold text-charcoal">
                {reviewsSummary.overallRating.toFixed(1)}
              </p>
              <RatingStars
                rating={reviewsSummary.overallRating}
                showScore={false}
                size="md"
              />
              <p className="text-sm text-charcoal-secondary">
                Based on <strong className="text-charcoal">{reviews.length + 58}</strong> client reviews
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {reviewsSummary.subRatings.map((sub) => (
                <div key={sub.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-charcoal">{sub.label}</span>
                    <span className="font-semibold text-bronze">{sub.score.toFixed(1)}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-bg-stone">
                    <div
                      className="h-full rounded-full bg-bronze"
                      style={{ width: `${(sub.score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {TYPE_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setTypeFilter(filter)}
                className={cn(
                  'rounded-button px-4 py-2 text-sm font-medium transition-colors',
                  typeFilter === filter
                    ? 'bg-charcoal text-white'
                    : 'bg-bg-primary text-charcoal-secondary border border-border-subtle hover:border-border-strong'
                )}
              >
                {filter === 'All' ? 'All Reviews' : `${filter}s`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search reviews by city or keyword..."
              className="w-full rounded-button border border-border-strong bg-bg-primary pl-9 pr-3 py-2 text-sm text-charcoal placeholder:text-charcoal-muted focus:outline-none focus:border-bronze"
            />
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((rev) => (
            <Card key={rev.id} variant="default" padding="md" className="flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <RatingStars rating={rev.rating} showScore={false} />
                  <span className="rounded-button bg-bronze-50 px-2.5 py-1 text-xs font-medium text-bronze-700 border border-bronze/20">
                    {rev.type}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  &ldquo;{rev.summary}&rdquo;
                </h3>
                <p className="text-sm text-charcoal-secondary leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border-subtle text-xs text-charcoal-muted">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-charcoal">{rev.author}</span>
                  <span>&bull; {rev.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                  <span>{formatDate(rev.date)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-charcoal/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-card bg-bg-primary p-6 sm:p-8 border border-border-subtle shadow-elevated"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="absolute top-4 right-4 p-1.5 rounded-button text-charcoal-muted hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Share Your Experience
              </h3>
              <p className="text-sm text-charcoal-muted mt-1">
                Submit feedback for Kathleen M. Moore.
              </p>

              <form onSubmit={handleSubmitReview} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.author}
                      onChange={(e) => setFormState({ ...formState, author: e.target.value })}
                      placeholder="e.g. Alex P."
                      className="w-full rounded-button border border-border-strong px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                      City / Neighborhood
                    </label>
                    <input
                      type="text"
                      value={formState.location}
                      onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                      placeholder="e.g. Bethesda, MD"
                      className="w-full rounded-button border border-border-strong px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                      Client Type
                    </label>
                    <select
                      value={formState.type}
                      onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                      className="w-full rounded-button border border-border-strong px-3 py-2 text-sm bg-bg-primary focus:outline-none focus:border-bronze"
                    >
                      <option value="Buyer">Buyer</option>
                      <option value="Seller">Seller</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                      Rating
                    </label>
                    <select
                      value={formState.rating}
                      onChange={(e) => setFormState({ ...formState, rating: e.target.value })}
                      className="w-full rounded-button border border-border-strong px-3 py-2 text-sm bg-bg-primary focus:outline-none focus:border-bronze"
                    >
                      <option value={5}>5 Stars — Exceptional</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Good</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Headline
                  </label>
                  <input
                    type="text"
                    value={formState.summary}
                    onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                    placeholder="Brief summary of your experience"
                    className="w-full rounded-button border border-border-strong px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Review *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formState.comment}
                    onChange={(e) => setFormState({ ...formState, comment: e.target.value })}
                    placeholder="Share how Kathleen helped with your purchase or sale..."
                    className="w-full rounded-button border border-border-strong px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="ghost" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Submit Review
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
