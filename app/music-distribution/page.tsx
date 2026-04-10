import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionFaq } from "@/components/music-distribution/music-distribution-faq";
import { MusicDistributionHero } from "@/components/music-distribution/music-distribution-hero";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import {
  MusicDistributionIntro,
  MusicDistributionReleaseSection,
  MusicDistributionUnlimitedSection,
  MusicDistributionWorldwideSection,
} from "@/components/music-distribution/music-distribution-sections";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Music Distribution",
  description:
    "Upload, manage, and grow with Tunewave — worldwide music distribution, unlimited releases, and zero distribution fees.",
};

export default function MusicDistributionPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        {/* Same as home: body gradient shows through `nav-shell` curve; hero = brand gradient + SectionWave into white */}
        <MusicDistributionHero />
        <div className="relative bg-white">
          <SectionWave />
          {/* Figma `0:24658` — first block on white, directly under wave */}
          <MusicDistributionUnlimitedSection placement="below-hero" />
          <MusicDistributionSectionDivider />
          <MusicDistributionIntro />
          <MusicDistributionSectionDivider />
          <MusicDistributionReleaseSection />
          <MusicDistributionSectionDivider />
          <MusicDistributionWorldwideSection />
          <MusicDistributionFaq />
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
