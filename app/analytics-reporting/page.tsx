import type { Metadata } from "next";

import { AnalyticsReportingFaq } from "@/components/analytics-reporting/analytics-reporting-faq";
import { AnalyticsReportingHero } from "@/components/analytics-reporting/analytics-reporting-hero";
import {
  AnalyticsReportingRoyaltiesSection,
  AnalyticsReportingSplitSection,
  AnalyticsReportingTrackSection,
} from "@/components/analytics-reporting/analytics-reporting-sections";
import { CtaSection } from "@/components/home/cta-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { SectionWave } from "@/components/home/section-wave";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Analytics & Reporting",
  description:
    "Track performance, royalty reporting, and splits — Tunewave analytics and reporting for artists and labels.",
};

export default function AnalyticsReportingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <AnalyticsReportingHero />
        <div className="relative bg-white">
          <SectionWave />
          <AnalyticsReportingTrackSection />
          <MusicDistributionSectionDivider />
          <AnalyticsReportingRoyaltiesSection />
          <MusicDistributionSectionDivider />
          <AnalyticsReportingSplitSection />
          <AnalyticsReportingFaq />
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
