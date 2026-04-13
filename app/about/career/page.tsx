import type { Metadata } from "next";

import { CareerPageSection } from "@/components/career/career-page-section";
import { AboutPageBackground } from "@/components/about/about-page-background";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Explore career opportunities at Tunewave — join our team in design, product, and more across India.",
};

export default function CareerPage() {
  return (
    <div className="relative min-h-screen">
      <AboutPageBackground />
      <SiteHeader />
      <main>
        <RevealSection delay={0.04}><CareerPageSection /></RevealSection>
      </main>
      <SiteFooter />
    </div>
  );
}
