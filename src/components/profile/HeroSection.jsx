import { motion } from 'framer-motion';
import {
  MapPin,
  Building2,
  Award,
  ArrowRight,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { Button } from '../common/Button';
import { RatingStars } from '../common/RatingStars';
import { Eyebrow, Heading, Text } from '../common/Typography';
import { agentProfile } from '../../data/agentProfile';
import { scrollToSection } from '../../utils/scroll';
import agentPortrait from '../../assets/agent-portrait.jpg';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-bg-warm pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-border-subtle"
    >
      {/* Subtle ambient background accent */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[32rem] w-[32rem] rounded-full bg-bronze-100/50 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Profile Identity, Credentials & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Portrait + Identity Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative shrink-0">
                <img
                  src={agentPortrait}
                  alt={agentProfile.name}
                  className="h-20 w-20 sm:h-24 sm:w-24 rounded-full object-cover object-top border-2 border-bg-primary shadow-card ring-1 ring-bronze/30"
                />
                <span
                  className="absolute bottom-0.5 right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-bronze text-white shadow-subtle ring-2 ring-bg-warm"
                  title="Verified Advisor"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="space-y-1.5">
                <Eyebrow>{agentProfile.designation}</Eyebrow>
                <Heading as="h1" className="text-4xl sm:text-5xl lg:text-[3.5rem]">
                  {agentProfile.name}
                </Heading>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-charcoal-secondary">
                  <span className="inline-flex items-center gap-1.5 font-medium text-charcoal">
                    <Building2 className="h-4 w-4 text-bronze shrink-0" />
                    {agentProfile.brokerage}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-bronze shrink-0" />
                    {agentProfile.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Rating & Experience Indicators */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="inline-flex items-center rounded-card bg-bg-primary px-4 py-2 border border-border-subtle shadow-subtle">
                <RatingStars
                  rating={agentProfile.rating}
                  reviewCount={agentProfile.reviewCount}
                  size="md"
                  onClick={() => scrollToSection('reviews')}
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-card bg-bronze-50 px-4 py-2 border border-bronze/25 text-sm font-medium text-charcoal">
                <Award className="h-4 w-4 text-bronze shrink-0" />
                <span>{agentProfile.yearsExperience}+ Years Experience</span>
              </div>
            </div>

            {/* Short Professional Introduction */}
            <Text variant="lead" className="max-w-2xl text-balance">
              {agentProfile.intro}
            </Text>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                leftIcon={Mail}
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </Button>
              <Button
                variant="outline"
                size="lg"
                rightIcon={ArrowRight}
                onClick={() => scrollToSection('properties')}
              >
                View Properties
              </Button>
            </div>

            {/* Subtle Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border-subtle max-w-xl">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {agentProfile.homesSold}+
                </p>
                <p className="font-sans text-xs uppercase tracking-wider text-charcoal-muted mt-0.5">
                  Homes Sold
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {agentProfile.avgDaysOnMarket} Days
                </p>
                <p className="font-sans text-xs uppercase tracking-wider text-charcoal-muted mt-0.5">
                  Avg. Market Time
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                  {agentProfile.yearsExperience}+ Yrs
                </p>
                <p className="font-sans text-xs uppercase tracking-wider text-charcoal-muted mt-0.5">
                  DMV Experience
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait & Architectural Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Stone Offset Backdrop */}
              <div
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 inset-0 rounded-card bg-bg-stone border border-bronze/25"
                aria-hidden="true"
              />

              {/* Main Portrait Container */}
              <div className="relative overflow-hidden rounded-card bg-bg-primary shadow-elevated border border-border-subtle aspect-[4/5]">
                <img
                  src={agentPortrait}
                  alt={`${agentProfile.name} - ${agentProfile.brokerage}`}
                  className="h-full w-full object-cover object-top"
                />

                {/* Subtle bottom gradient for legibility */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/55 via-charcoal/15 to-transparent"
                  aria-hidden="true"
                />

                {/* Editorial Floating Caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-card bg-bg-primary/95 backdrop-blur-md p-4 border border-border-subtle shadow-card flex items-center justify-between gap-3">
                  <div>
                    <p className="font-serif text-lg font-semibold text-charcoal leading-tight">
                      {agentProfile.name}
                    </p>
                    <p className="font-sans text-xs text-charcoal-muted mt-0.5">
                      {agentProfile.licenseInfo}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-button bg-bronze-100 px-2.5 py-1 font-sans text-xs font-semibold text-bronze-700">
                    Premier Advisor
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
