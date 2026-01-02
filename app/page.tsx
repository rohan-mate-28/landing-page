import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import Capabilities from "@/components/Capabilities";
import Image from "next/image";
import FeaturedPlans from "@/components/FeaturedPlans";
import WhyChooseUs from "@/components/WhyChooseUs";
import PortfolioPreview from "@/components/PortfolioPreview";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <Capabilities/>
      <FeaturedPlans/>
      <WhyChooseUs/>
      <PortfolioPreview/>
      <ProcessSection/>
      <TestimonialsSection/>
      <CTABanner/>
    </>
  );
}
