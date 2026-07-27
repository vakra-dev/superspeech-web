import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Modes from "@/components/Modes";
import EveryApp from "@/components/EveryApp";
import Features from "@/components/Features";
import BuiltForYou from "@/components/BuiltForYou";
import PrivacySection from "@/components/PrivacySection";
import PricingTeaser from "@/components/PricingTeaser";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { SoftwareApplicationSchema } from "@/components/JsonLd";

export default function Home() {
  return (
    <>
      <SoftwareApplicationSchema />
      <Hero />
      <HowItWorks />
      <Modes />
      <EveryApp />
      <Features />
      <BuiltForYou />
      <PrivacySection />
      <PricingTeaser />
      <FAQ />
      <FinalCTA />
    </>
  );
}
