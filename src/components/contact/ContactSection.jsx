import { useState } from 'react';
import { Mail, Phone, MapPin, Building2, CheckCircle2, Send } from 'lucide-react';
import { Container } from '../layout/Container';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';
import { agentProfile } from '../../data/agentProfile';

const INTENTS = ['Buying a Home', 'Selling a Home', 'Buying & Selling', 'Home Valuation'];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    intent: 'Buying a Home',
    message: `Hi Kathleen, I would like to schedule a consultation regarding real estate in the DMV area.`,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-bg-warm">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              eyebrow="Private Consultation"
              title={`Connect with ${agentProfile.name}`}
              subtitle="Whether you are preparing to list your residence or searching for your next home in MD, DC, or Northern Virginia, reach out for a confidential conversation."
            />

            <Card variant="default" padding="md" className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${agentProfile.email}`}
                    className="text-sm font-medium text-charcoal hover:text-bronze transition-colors"
                  >
                    {agentProfile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border-subtle">
                <Phone className="h-5 w-5 text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${agentProfile.phone.replace(/\D/g, '')}`}
                    className="text-sm font-medium text-charcoal hover:text-bronze transition-colors"
                  >
                    {agentProfile.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border-subtle">
                <Building2 className="h-5 w-5 text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Brokerage &amp; Team
                  </p>
                  <p className="text-sm font-medium text-charcoal">{agentProfile.brokerage}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-border-subtle">
                <MapPin className="h-5 w-5 text-bronze shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Primary Markets
                  </p>
                  <p className="text-sm text-charcoal-secondary">{agentProfile.location}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <Card variant="elevated" padding="lg">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-800">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-charcoal-secondary max-w-md mx-auto">
                    Thank you, {formData.name}. Your message has been prepared for{' '}
                    <strong>{agentProfile.name}</strong> ({agentProfile.email}). Expect a prompt
                    response.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-charcoal">
                      Send a Message
                    </h3>
                    <p className="text-sm text-charcoal-muted mt-1">
                      Tell us about your timeline and goals.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-button border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-button border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(301) 555-0100"
                        className="w-full rounded-button border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-intent"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5"
                      >
                        I Am Interested In
                      </label>
                      <select
                        id="contact-intent"
                        value={formData.intent}
                        onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                        className="w-full rounded-button border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                      >
                        {INTENTS.map((intent) => (
                          <option key={intent} value={intent}>
                            {intent}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-button border border-border-strong bg-bg-primary px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-[11px] text-charcoal-muted leading-snug max-w-sm">
                      By submitting, you agree to receive a response from {agentProfile.name} at{' '}
                      {agentProfile.brokerage}. Your information is kept strictly confidential.
                    </p>
                    <Button type="submit" variant="primary" size="lg" leftIcon={Send}>
                      Send Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
