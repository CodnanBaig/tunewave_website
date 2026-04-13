import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionHero } from "@/components/music-distribution/music-distribution-hero";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import {
  MusicDistributionIntro,
  MusicDistributionReleaseSection,
  MusicDistributionUnlimitedSection,
  MusicDistributionWorldwideSection,
} from "@/components/music-distribution/music-distribution-sections";
import { RelatedFaqSection } from "@/components/site/related-faq-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { musicDistributionFaqs } from "@/lib/music-distribution-content";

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
        <RevealSection delay={0.02}><MusicDistributionHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          {/* Figma `0:24658` — first block on white, directly under wave */}
          <RevealSection delay={0.04}><MusicDistributionUnlimitedSection placement="below-hero" /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><MusicDistributionIntro /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><MusicDistributionReleaseSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.1}><MusicDistributionWorldwideSection /></RevealSection>
          {/* Figma `0:24678` — Related FAQ */}
          <RevealSection delay={0.12}><RelatedFaqSection items={musicDistributionFaqs} triggerTextLeft={false} /></RevealSection>
          <RevealSection delay={0.14}><PlatformsSection leadIn="figma-bridge" /></RevealSection>
          <RevealSection delay={0.16}><CtaSection /></RevealSection>
        </div>
      </main>
      <div className="bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] text-white">
        <SiteFooter />
      </div>
    </div>
  );
}
