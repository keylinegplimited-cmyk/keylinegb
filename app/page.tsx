import { HeroSection } from '@/components/HeroSection';
import { ClientsMarquee } from '@/components/ClientsMarquee';
import { AboutAndValuesSection } from '@/components/AboutAndValuesSection';
import { ServicesSection } from '@/components/ServicesSection';
import { OperationsAndExpansionSection } from '@/components/OperationsAndExpansionSection';
import { LeadershipAndCtaSection } from '@/components/LeadershipAndCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsMarquee />
      <AboutAndValuesSection />
      <ServicesSection />
      <OperationsAndExpansionSection />
      <LeadershipAndCtaSection />
    </>
  );
}
