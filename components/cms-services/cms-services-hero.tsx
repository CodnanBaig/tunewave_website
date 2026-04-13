import { ServiceHero } from "@/components/site/service-hero";
import { cmsServicesHero } from "@/lib/cms-services-content";

const ART = "/figma/cms-services/hero-art.webp";

/** Figma `0:26543` — 470px hero. */
export function CmsServicesHero() {
  return (
    <ServiceHero
      title={cmsServicesHero.title}
      subtitle={cmsServicesHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
    />
  );
}
