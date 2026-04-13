import { ServiceHero } from "@/components/site/service-hero";
import { musicPromotionHero } from "@/lib/music-promotion-content";

const ART = "/figma/music-promotion/hero-art.webp";

/** Figma `0:25416` — 470px hero: brand gradient + art + white Square Peg copy (`0:25414`). */
export function MusicPromotionHero() {
  return (
    <ServiceHero
      title={musicPromotionHero.title}
      subtitle={musicPromotionHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
    />
  );
}
