import type { Metadata } from "next";

import { AboutBrandSection } from "@/components/about/about-brand-section";
import { AboutCulturesSection } from "@/components/about/about-cultures-section";
import { AboutPageBackground } from "@/components/about/about-page-background";
import { AboutHero } from "@/components/about/about-hero";
import { AboutLocationsSection } from "@/components/about/about-locations-section";
import { AboutProfileSection } from "@/components/about/about-profile-section";
import { CtaSection } from "@/components/home/cta-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Company",
  description:
    "Tunewave company profile — mission, skills, cultures, brand assets, and office locations across India.",
};

export default function AboutUsPage() {
  return (
    <div className="relative min-h-screen">
      <AboutPageBackground />
      <SiteHeader />
      <main>
        <RevealSection delay={0.02}><AboutHero /></RevealSection>
        <RevealSection delay={0.04}><AboutProfileSection /></RevealSection>
        <RevealSection delay={0.06}><AboutBrandSection /></RevealSection>
        <RevealSection delay={0.08}><AboutCulturesSection /></RevealSection>
        <RevealSection delay={0.1}><AboutLocationsSection /></RevealSection>
        <RevealSection delay={0.12}><CtaSection /></RevealSection>
      </main>
      <SiteFooter />
    </div>
  );
}
