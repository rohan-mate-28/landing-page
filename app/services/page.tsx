import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import WhatsIncluded from "@/components/services/WhatsIncluded"
import ServicesProcess from "@/components/services/ServicesProcess";
import PricingTeaser from "@/components/services/PricingTeaser";
import ServicesFAQ from "@/components/services/ServicesFAQ";
import ServicesCTA from "@/components/services/ServicesCTA";
export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid/>
      <WhatsIncluded/>
      <ServicesProcess/>
      <PricingTeaser/>
      <ServicesFAQ/>
      <ServicesCTA/>
      {/* Next sections will come here */}
    </>
  );
}
