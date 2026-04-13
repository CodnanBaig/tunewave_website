import type { Metadata } from "next";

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
import { RelatedFaqSection } from "@/components/site/related-faq-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { analyticsReportingFaqs } from "@/lib/analytics-reporting-content";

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
        <RevealSection delay={0.02}><AnalyticsReportingHero /></RevealSection>
        <div className="relative bg-white">
          <SectionWave />
          <RevealSection delay={0.04}><AnalyticsReportingTrackSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.06}><AnalyticsReportingRoyaltiesSection /></RevealSection>
          <MusicDistributionSectionDivider />
          <RevealSection delay={0.08}><AnalyticsReportingSplitSection /></RevealSection>
          {/* Figma `0:25773` — Related FAQ */}
          <RevealSection delay={0.1}><RelatedFaqSection items={analyticsReportingFaqs} /></RevealSection>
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
