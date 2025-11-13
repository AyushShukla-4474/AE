import { Navbar } from "@/components/Navbar";
import { NewHeroSection } from "@/components/NewHeroSection";
import { TrustBar } from "@/components/TrustBar";
import { ProblemSolution } from "@/components/ProblemSolution";
import { HowItWorksAdvanced } from "@/components/HowItWorksAdvanced";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { SocialProof } from "@/components/SocialProof";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { TechStack } from "@/components/TechStack";
import { PricingSection } from "@/components/PricingSection";
import { FinalCTA } from "@/components/FinalCTA";
import { FooterAdvanced } from "@/components/FooterAdvanced";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    document.title = "AlphaEdge - AI Market Intelligence for Smart Investors";
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <NewHeroSection />
      <TrustBar />
      <ProblemSolution />
      <HowItWorksAdvanced />
      <InteractiveDemo />
      <SocialProof />
      <FeatureShowcase />
      <TechStack />
      <PricingSection />
      <FinalCTA />
      <FooterAdvanced />
    </div>
  );
}
