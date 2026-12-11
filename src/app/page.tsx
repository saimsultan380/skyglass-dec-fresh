import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ChannelsSection } from "@/sections/ChannelsSection";
import { ComparePackagesSection } from "@/sections/ComparePackagesSection";
import { FaqSection } from "@/sections/FaqSection";
import { FinalCtaSection } from "@/sections/FinalCtaSection";
import { HeroSection } from "@/sections/HeroSection";
import { HowToBuySection } from "@/sections/HowToBuySection";
import { MarqueeSection } from "@/sections/MarqueeSection";
import { OverviewSection } from "@/sections/OverviewSection";
import { PricingSection } from "@/sections/PricingSection";
import { ResellerSection } from "@/sections/ResellerSection";
import { SetupGuidesSection } from "@/sections/SetupGuidesSection";
import { TrialSection } from "@/sections/TrialSection";
import { WhyChooseSection } from "@/sections/WhyChooseSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <MarqueeSection />
        <OverviewSection />
        <ChannelsSection />
        <PricingSection />
        <ComparePackagesSection />
        <HowToBuySection />
        <WhyChooseSection />
        <SetupGuidesSection />
        <TrialSection />
        <ResellerSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
