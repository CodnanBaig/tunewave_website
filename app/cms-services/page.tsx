import type { Metadata } from "next";

import { CmsServicesHero } from "@/components/cms-services/cms-services-hero";
import {
  CmsServicesAudioSection,
  CmsServicesProtectedSection,
  CmsServicesTogetherSection,
} from "@/components/cms-services/cms-services-sections";
import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { RelatedFaqSection } from "@/components/site/related-faq-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { cmsServicesFaqs } from "@/lib/cms-services-content";

export const metadata: Metadata = {
  title: "CMS Services",
  description:
    "Content protection, copyright-safe audio, and creator collaboration — Tunewave CMS services.",
};

export default function CmsServicesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <RevealSection delay={0.02}><CmsServicesHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          <RevealSection delay={0.04}><CmsServicesProtectedSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><CmsServicesAudioSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><CmsServicesTogetherSection /></RevealSection>
          {/* Figma `0:26628` — Related FAQ (4 items) */}
          <RevealSection delay={0.1}><RelatedFaqSection items={cmsServicesFaqs} /></RevealSection>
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
