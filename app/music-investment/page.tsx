import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { MusicInvestmentHero } from "@/components/music-investment/music-investment-hero";
import {
  MusicInvestmentCreativeSection,
  MusicInvestmentPartnershipsSection,
  MusicInvestmentUnderstandSection,
} from "@/components/music-investment/music-investment-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Music Investment",
  description:
    "Financial and promotional support for artists and labels — Tunewave music investment and long-term partnerships.",
};

export default function MusicInvestmentPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <MusicInvestmentHero />
        <div className="relative bg-white">
          <SectionWave />
          <MusicInvestmentUnderstandSection />
          <MusicDistributionSectionDivider />
          <MusicInvestmentCreativeSection />
          <MusicDistributionSectionDivider />
          <MusicInvestmentPartnershipsSection />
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
