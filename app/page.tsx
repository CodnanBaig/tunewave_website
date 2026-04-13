import { CtaSection } from "@/components/home/cta-section";
import { FaqSection } from "@/components/home/faq-section";
import { HeroSection } from "@/components/home/hero-section";
import { PartnersSection } from "@/components/home/partners-section";
import { PlatformsSection } from "@/components/home/platforms-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhySection } from "@/components/home/why-section";
import { RevealSection } from "@/components/site/motion-effects";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <RevealSection delay={0.02}><HeroSection /></RevealSection>
        <RevealSection delay={0.04}><ServicesSection /></RevealSection>
        <RevealSection delay={0.06}><WhySection /></RevealSection>
        <RevealSection delay={0.08}><PlatformsSection /></RevealSection>
        <RevealSection delay={0.1}><PartnersSection /></RevealSection>
        <RevealSection delay={0.12}><FaqSection /></RevealSection>
        <RevealSection delay={0.14}><CtaSection /></RevealSection>
      </main>
      <SiteFooter />
    </div>
  );
}
