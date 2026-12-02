import { useState } from 'react';
import { HeroSection } from '../components/profile/HeroSection';
import { RecentSalesCarousel } from '../components/profile/RecentSalesCarousel';
import { StatsSection } from '../components/profile/StatsSection';
import { AboutSection } from '../components/profile/AboutSection';
import { ListingsSection } from '../components/properties/ListingsSection';
import { SoldListingsSection } from '../components/properties/SoldListingsSection';
import { PropertyDetailModal } from '../components/properties/PropertyDetailModal';
import { ReviewsSection } from '../components/reviews/ReviewsSection';
import { ServiceAreasSection } from '../components/profile/ServiceAreasSection';
import { ContactSection } from '../components/contact/ContactSection';

export function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedAreaFilter, setSelectedAreaFilter] = useState(null);

  return (
    <>
      <HeroSection />
      <RecentSalesCarousel onSelectProperty={setSelectedProperty} />
      <StatsSection />
      <AboutSection />
      <ListingsSection
        onSelectProperty={setSelectedProperty}
        selectedAreaFilter={selectedAreaFilter}
        onClearAreaFilter={() => setSelectedAreaFilter(null)}
      />
      <SoldListingsSection onSelectProperty={setSelectedProperty} />
      <ReviewsSection />
      <ServiceAreasSection onSelectArea={setSelectedAreaFilter} />
      <ContactSection />

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}
