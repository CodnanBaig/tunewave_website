import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { MusicPublishingFaq } from "@/components/music-publishing/music-publishing-faq";
import { MusicPublishingHero } from "@/components/music-publishing/music-publishing-hero";
import {
  MusicPublishingEarningSection,
  MusicPublishingRecoverSection,
  MusicPublishingWorldwideSection,
} from "@/components/music-publishing/music-publishing-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Music Publishing",
  description:
    "Publishing royalties, worldwide rights administration, and back-claims — Tunewave music publishing.",
};

export default function MusicPublishingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <MusicPublishingHero />
        <div className="relative bg-white">
          <SectionWave />
          <MusicPublishingEarningSection />
          <MusicDistributionSectionDivider />
          <MusicPublishingWorldwideSection />
          <MusicDistributionSectionDivider />
          <MusicPublishingRecoverSection />
          <MusicPublishingFaq />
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
