import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import WhyDifferent from "@/components/about/WhyDifferent";
import TechStack from "@/components/about/TechStack";
import TrustSignals from "@/components/about/TrustSignals";
import AboutCTA from "@/components/about/AboutCTA";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
      <WhyDifferent />
      <TechStack />
      <TrustSignals />
      <AboutCTA />
    </>
  );
}
