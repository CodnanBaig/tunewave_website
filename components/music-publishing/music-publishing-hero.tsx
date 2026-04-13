import { ServiceHero } from "@/components/site/service-hero";
import { musicPublishingHero } from "@/lib/music-publishing-content";

const ART = "/figma/music-publishing/hero-art.webp";

/** Figma `0:25973` — 470px hero: brand gradient + art + white Square Peg copy. */
export function MusicPublishingHero() {
  return (
    <ServiceHero
      title={musicPublishingHero.title}
      subtitle={musicPublishingHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={380}
    />
  );
}
