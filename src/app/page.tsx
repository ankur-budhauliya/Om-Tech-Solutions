import type { Metadata } from "next";

import { HeroSection } from "@/components/home/hero-section";
import { IntroSection } from "@/components/home/intro-section";
import { ServicesCategoriesSection } from "@/components/home/services-categories-section";
import { ExpertiseSection } from "@/components/home/expertise-section";
import { ApproachSection } from "@/components/home/approach-section";
import { DifferentiatorsSection } from "@/components/home/differentiators-section";
import { CtaSection } from "@/components/home/cta-section";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE.name} | Technology Solutions & IT Consulting`,
  description: SITE.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ServicesCategoriesSection />
      <ExpertiseSection />
      <ApproachSection />
      <DifferentiatorsSection />
      <CtaSection />
    </>
  );
}
