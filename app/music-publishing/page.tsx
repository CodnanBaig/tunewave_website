import type { Metadata } from "next";

import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { MusicPublishingHero } from "@/components/music-publishing/music-publishing-hero";
import {
  MusicPublishingEarningSection,
  MusicPublishingRecoverSection,
  MusicPublishingWorldwideSection,
} from "@/components/music-publishing/music-publishing-sections";
import { RelatedFaqSection } from "@/components/site/related-faq-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { musicPublishingFaqs } from "@/lib/music-publishing-content";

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
        <RevealSection delay={0.02}><MusicPublishingHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          <RevealSection delay={0.04}><MusicPublishingEarningSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><MusicPublishingWorldwideSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><MusicPublishingRecoverSection /></RevealSection>
          {/* Figma `0:26059` — Related FAQ (6 items) */}
          <RevealSection delay={0.1}><RelatedFaqSection items={musicPublishingFaqs} /></RevealSection>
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
