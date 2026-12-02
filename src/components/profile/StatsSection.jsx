import { TrendingUp, Home, Clock, DollarSign } from 'lucide-react';
import { Container } from '../layout/Container';
import { Card } from '../common/Card';
import { SectionHeading } from '../common/SectionHeading';
import { agentProfile } from '../../data/agentProfile';

const KPI_CARDS = [
  {
    icon: Home,
    value: `${agentProfile.homesSold}+`,
    label: 'Career Closed Sales',
    detail: 'Across MD, DC & Northern VA',
  },
  {
    icon: TrendingUp,
    value: `${agentProfile.recentSales12Mo}`,
    label: 'Sales Last 12 Months',
    detail: 'Consistent year-round volume',
  },
  {
    icon: DollarSign,
    value: agentProfile.avgPriceRange,
    label: 'Typical Price Range',
    detail: 'Condos, townhomes & estates',
  },
  {
    icon: Clock,
    value: `${agentProfile.avgDaysOnMarket} Days`,
    label: 'Average Days on Market',
    detail: 'Strategic pricing & staging',
  },
];

export function StatsSection() {
  const { propertyTypes, representation } = agentProfile.statsBreakdown;

  return (
    <section className="py-16 sm:py-20 bg-bg-warm border-b border-border-subtle">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Performance & Track Record"
          title="Agent Statistics"
          subtitle="Verified transaction history reflecting over two decades of buyer and seller representation in the Capital Region."
        />

        {/* 4-Card KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {KPI_CARDS.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label} variant="default" padding="md">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                      {kpi.label}
                    </p>
                    <p className="font-serif text-3xl font-semibold text-charcoal">
                      {kpi.value}
                    </p>
                    <p className="font-sans text-xs text-charcoal-secondary">
                      {kpi.detail}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-button bg-bronze-100 text-bronze">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Breakdown Bars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="default" padding="md" className="space-y-5">
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Sales by Property Type
            </h3>
            <div className="space-y-4">
              {propertyTypes.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-charcoal">{item.label}</span>
                    <span className="font-semibold text-bronze">{item.percentage}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-bg-stone">
                    <div
                      className="h-full rounded-full bg-bronze"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card variant="default" padding="md" className="space-y-5">
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Client Representation Split
            </h3>
            <div className="space-y-4">
              {representation.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-charcoal">{item.label}</span>
                    <span className="font-semibold text-charcoal">{item.percentage}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-bg-stone">
                    <div
                      className="h-full rounded-full bg-charcoal"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
