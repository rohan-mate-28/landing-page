import Addons from "@/components/pricing/Addons";
import ComboPackages from "@/components/pricing/ComboPackages";
import PricingCTA from "@/components/pricing/PricingCTA";
import PricingFAQ from "@/components/pricing/PricingFAQ";
import PricingHero from "@/components/pricing/PricingHero";
import PricingJustification from "@/components/pricing/PricingJustification";
import WebsitePackages from "@/components/pricing/WebsitePackages";

 
export default function PricingPage() {
  return (
    <>
       <PricingHero/>
       <WebsitePackages/>
       <Addons/>
       <ComboPackages/>
       <PricingJustification/>
       <PricingFAQ/>
       <PricingCTA/>
      {/* Next sections will come here */}
    </>
  );
}
