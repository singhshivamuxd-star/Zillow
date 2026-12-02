import { useState } from 'react';
import { Check, Award, Globe, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { Container } from '../layout/Container';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';
import { Text } from '../common/Typography';
import { agentProfile } from '../../data/agentProfile';

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  const visibleParagraphs = expanded
    ? agentProfile.bioParagraphs
    : agentProfile.bioParagraphs.slice(0, 2);

  return (
    <section id="about" className="py-16 sm:py-20 bg-bg-primary border-b border-border-subtle">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Get to Know"
          title={`About ${agentProfile.name}`}
          subtitle="Experienced representation backed by the Speicher Group of Real Broker, LLC."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Narrative Bio & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              {visibleParagraphs.map((para, idx) => (
                <Text key={idx} variant="lead" className="text-base sm:text-[17px]">
                  {para}
                </Text>
              ))}
            </div>

            {agentProfile.bioParagraphs.length > 2 && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-bronze hover:text-bronze-hover transition-colors"
              >
                <span>{expanded ? 'Read less' : 'Read full biography'}</span>
                {expanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
            )}

            {/* At-a-Glance Highlights */}
            <div className="pt-4 border-t border-border-subtle space-y-3">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                At a Glance
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {agentProfile.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-charcoal-secondary"
                  >
                    <Check className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Credentials & Memberships Card */}
          <div className="lg:col-span-5">
            <Card variant="warm" padding="lg" className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Credentials &amp; Affiliations</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal">
                  Professional Standing
                </h3>
              </div>

              <div className="space-y-3 pt-2 border-t border-border-subtle">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Memberships
                </p>
                <ul className="space-y-2">
                  {agentProfile.memberships.map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2.5 text-sm font-medium text-charcoal"
                    >
                      <Award className="h-4 w-4 text-bronze shrink-0" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border-subtle">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Brokerage
                  </p>
                  <p className="text-sm font-medium text-charcoal mt-1">
                    {agentProfile.brokerage}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Languages
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal mt-1">
                    <Globe className="h-3.5 w-3.5 text-bronze" />
                    {agentProfile.languages.join(', ')}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
