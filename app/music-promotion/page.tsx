import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import {
  MusicPromotionAmplifySection,
  MusicPromotionFanlinkSection,
  MusicPromotionGlobalSection,
} from "@/components/music-promotion/music-promotion-sections";
import { MusicPromotionHero } from "@/components/music-promotion/music-promotion-hero";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Music Promotion",
  description:
    "Amplify your reach, fanlinks across platforms, and local-to-global promotion — Tunewave music promotion.",
};

export default function MusicPromotionPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <MusicPromotionHero />
        <div className="relative bg-white">
          <SectionWave />
          <MusicPromotionAmplifySection />
          <MusicDistributionSectionDivider />
          <MusicPromotionFanlinkSection />
          <MusicDistributionSectionDivider />
          <MusicPromotionGlobalSection />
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
