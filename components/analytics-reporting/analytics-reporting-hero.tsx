import { ServiceHero } from "@/components/site/service-hero";
import { analyticsReportingHero } from "@/lib/analytics-reporting-content";

const ART = "/figma/analytics-reporting/hero-art.webp";

/** Figma `0:25681` — 470px hero; title uses 84px in design (long line). */
export function AnalyticsReportingHero() {
  return (
    <ServiceHero
      title={analyticsReportingHero.title}
      subtitle={analyticsReportingHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
      titleVariant="longTitle"
    />
  );
}
