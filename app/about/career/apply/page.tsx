import type { Metadata } from "next";
import { Suspense } from "react";

import { AboutPageBackground } from "@/components/about/about-page-background";
import { CareerApplyForm } from "@/components/career/career-apply-form";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Apply Now",
  description:
    "Apply to join Tunewave — tell us about your role, catalog, and how we can work together.",
};

export default function CareerApplyPage() {
  return (
    <div className="relative min-h-screen">
      <AboutPageBackground />
      <SiteHeader />
      <main>
        <Suspense fallback={<div className="min-h-[50vh]" aria-hidden />}>
          <RevealSection delay={0.04}><CareerApplyForm /></RevealSection>
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
