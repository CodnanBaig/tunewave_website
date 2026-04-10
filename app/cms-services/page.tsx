import type { Metadata } from "next";

import { CmsServicesFaq } from "@/components/cms-services/cms-services-faq";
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
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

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
        <CmsServicesHero />
        <div className="relative bg-white">
          <SectionWave />
          <CmsServicesProtectedSection />
          <MusicDistributionSectionDivider />
          <CmsServicesAudioSection />
          <MusicDistributionSectionDivider />
          <CmsServicesTogetherSection />
          <CmsServicesFaq />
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
