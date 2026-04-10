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
import { RightsManagementFaq } from "@/components/rights-management/rights-management-faq";
import { RightsManagementHero } from "@/components/rights-management/rights-management-hero";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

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
        <RightsManagementHero />
        <div className="relative bg-white">
          <SectionWave />
          <RightsManagementClaimSection />
          <MusicDistributionSectionDivider />
          <RightsManagementCopyrightSection />
          <MusicDistributionSectionDivider />
          <RightsManagementExpertsSection />
          <RightsManagementFaq />
          <PlatformsSection leadIn="figma-bridge" />
          <CtaSection />
        </div>
      </main>
      <div className="bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] text-white">
        <SiteFooter />
      </div>
    </div>
  );
}
