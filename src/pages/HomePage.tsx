import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { ServicesSection } from '../components/ServicesSection';
import { SelectedWorkSection } from '../components/SelectedWorkSection';
import { WhyBecoraSection } from '../components/WhyBecoraSection';
import { ProcessSection } from '../components/ProcessSection';
import { FounderSection } from '../components/FounderSection';
import { ContactSection } from '../components/ContactSection';

export function HomePage() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  const handleEnquireService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      <Hero />
      <ServicesSection onEnquireService={handleEnquireService} />
      <SelectedWorkSection />
      <WhyBecoraSection />
      <ProcessSection />
      <FounderSection />
      <ContactSection selectedService={selectedService} />
    </main>
  );
}
