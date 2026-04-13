import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import {
  RightsManagementClaimSection,
  RightsManagementCopyrightSection,
  RightsManagementExpertsSection,
} from "@/components/rights-management/rights-management-sections";
import { RightsManagementHero } from "@/components/rights-management/rights-management-hero";
import { RelatedFaqSection } from "@/components/site/related-faq-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { rightsManagementFaqs } from "@/lib/rights-management-content";

export const metadata: Metadata = {
  title: "Rights Management",
  description:
    "Claim royalties, protect your catalog, and work with dedicated rights experts — Tunewave rights management for digital assets.",
};

export default function RightsManagementPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <RevealSection delay={0.02}><RightsManagementHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          <RevealSection delay={0.04}><RightsManagementClaimSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><RightsManagementCopyrightSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><RightsManagementExpertsSection /></RevealSection>
          <RevealSection delay={0.1}><RelatedFaqSection items={rightsManagementFaqs} /></RevealSection>
          <RevealSection delay={0.12}><PlatformsSection leadIn="figma-bridge" /></RevealSection>
          <RevealSection delay={0.14}><CtaSection /></RevealSection>
        </div>
      </main>
      <div className="bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] text-white">
        <SiteFooter />
      </div>
    </div>
  );
}
