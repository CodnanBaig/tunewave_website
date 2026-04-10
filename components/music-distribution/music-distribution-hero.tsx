import Image from "next/image";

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
    <section className="relative isolate min-h-[470px] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))]"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto flex min-h-[470px] w-full max-w-[1000px] flex-col items-center justify-center gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
        <div className="order-2 flex w-full shrink-0 justify-center md:order-1 md:w-[400px] md:justify-start">
          <div className="p-2.5">
            <Image
              src={ART}
              alt=""
              width={380}
              height={414}
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-lg"
              priority
              sizes="(max-width:768px) 90vw, 380px"
            />
          </div>
        </div>

        <div className="order-1 min-w-0 flex-1 text-center md:order-2 md:max-w-[600px] md:text-left">
          <h1 className="figma-display text-[56px] leading-[50px] text-white drop-shadow-sm md:text-[92px] md:leading-[82px]">
            {musicDistributionHero.title}
          </h1>
          <p className="figma-display mt-3 text-[32px] leading-[1.15] text-white md:mt-2 md:text-[50px] md:leading-[82px]">
            {musicDistributionHero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
