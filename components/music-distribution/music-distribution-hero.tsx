import { ServiceHero } from "@/components/site/service-hero";
import { musicDistributionHero } from "@/lib/music-distribution-content";

const ART = "/figma/music-distribution/hero-art.webp";

/**
 * Figma `0:24563` — 470px hero (`Background`): full-bleed rect + art + white Square Peg copy.
 * MCP `get_node` / structure: `RECTANGLE` "Image" fills the frame; text `#ffffff` (92/50).
 * Background is the site brand gradient (same as `body` in `globals.css`) — do **not** rely on
 * SVG `<mask>` + external PNG for the gradient; that pattern often fails cross-browser and can
 * render as all-white. `hero-backdrop` (Figma wave/mask export); the live wave into white
 * is `SectionWave` on the page.
 */
export function MusicDistributionHero() {
  return (
    <ServiceHero
      title={musicDistributionHero.title}
      subtitle={musicDistributionHero.subtitle}
      imageSrc={ART}
      imageWidth={380}
      imageHeight={414}
    />
  );
}
