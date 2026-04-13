import { ServiceHero } from "@/components/site/service-hero";
import { musicInvestmentHero } from "@/lib/music-investment-content";

const ART = "/figma/music-investment/hero-art.webp";

/** Figma `0:26276` — 470px hero. */
export function MusicInvestmentHero() {
  return (
    <ServiceHero
      title={musicInvestmentHero.title}
      subtitle={musicInvestmentHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
    />
  );
}
