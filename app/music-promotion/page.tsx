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
import { RevealSection } from "@/components/site/motion-effects";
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
        <RevealSection delay={0.02}><MusicPromotionHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          <RevealSection delay={0.04}><MusicPromotionAmplifySection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><MusicPromotionFanlinkSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><MusicPromotionGlobalSection /></RevealSection>
          <RevealSection delay={0.1}><PlatformsSection leadIn="figma-bridge" /></RevealSection>
          <RevealSection delay={0.12}><CtaSection /></RevealSection>
        </div>
      </main>
      <div className="bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] text-white">
        <SiteFooter />
      </div>
    </div>
  );
}
