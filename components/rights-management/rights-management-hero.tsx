import { ServiceHero } from "@/components/site/service-hero";
import { rightsManagementHero } from "@/lib/rights-management-content";

const ART = "/figma/rights-management/hero-art.webp";

/** Figma `0:25125` — 470px hero: brand gradient + art + white Square Peg copy. */
export function RightsManagementHero() {
  return (
    <ServiceHero
      title={rightsManagementHero.title}
      subtitle={rightsManagementHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
    />
  );
}
