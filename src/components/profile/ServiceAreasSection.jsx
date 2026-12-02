import { MapPin, ArrowUpRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';
import { agentProfile } from '../../data/agentProfile';
import { scrollToSection } from '../../utils/scroll';

export function ServiceAreasSection({ onSelectArea }) {
  const handleAreaClick = (areaName) => {
    onSelectArea?.(areaName);
    scrollToSection('properties');
  };

  return (
    <section id="areas" className="py-16 sm:py-20 bg-bg-primary border-b border-border-subtle">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Geographic Footprint"
          title="Service Areas"
          subtitle="Select a neighborhood or submarket below to filter active properties across Maryland, Washington, D.C., and Northern Virginia."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {agentProfile.serviceAreas.map((area) => (
            <Card
              key={area.name}
              variant="warm"
              padding="sm"
              interactive
              onClick={() => handleAreaClick(area.name)}
              className="cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-bronze shrink-0" />
                    <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-bronze transition-colors">
                      {area.name}
                    </h3>
                  </div>
                  <p className="text-xs text-charcoal-secondary leading-relaxed">
                    {area.note}
                  </p>
                </div>
                <div className="flex flex-col items-end shrink-0 gap-1">
                  <ArrowUpRight className="h-4 w-4 text-charcoal-muted group-hover:text-bronze transition-colors" />
                  <span className="text-[11px] font-semibold text-bronze">
                    {area.count} sales
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
