import Image from "next/image";

import { cn } from "@/lib/utils";
import { ParallaxY, RevealSection } from "@/components/site/motion-effects";

export type ServiceHeroTitleVariant = "default" | "longTitle";

export type ServiceHeroProps = {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  /**
   * `default` — 56→92 Square Peg (most service heroes).
   * `longTitle` — responsive 48→84 (Analytics & Reporting).
   */
  titleVariant?: ServiceHeroTitleVariant;
};

const TITLE_DEFAULT =
  "figma-display text-[56px] leading-[50px] text-white drop-shadow-sm md:text-[92px] md:leading-[82px]";

const TITLE_LONG =
  "figma-display text-[48px] leading-[1.05] text-white drop-shadow-sm sm:text-[56px] md:text-[84px] md:leading-[82px]";

const SUBTITLE =
  "figma-display mt-3 text-[32px] leading-[1.15] text-white md:mt-2 md:text-[50px] md:leading-[82px]";

/**
 * 470px marketing hero: brand gradient + art left + Square Peg title/subtitle right.
 * Used across service pages; Figma-specific notes stay on thin route wrappers.
 */
export function ServiceHero({
  title,
  subtitle,
  imageSrc,
  imageWidth,
  imageHeight,
  titleVariant = "default",
}: ServiceHeroProps) {
  return (
    <section className="relative isolate min-h-[470px] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-0 bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))]"
        aria-hidden
      />

      <div className="relative z-[1] mx-auto flex min-h-[470px] w-full max-w-[1000px] flex-col items-center justify-center gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:gap-6 md:py-0">
        <ParallaxY
          className="order-2 flex w-full shrink-0 justify-center md:order-1 md:w-[400px] md:justify-start"
          offset={22}
        >
          <div className="p-2.5 will-change-transform">
            <Image
              src={imageSrc}
              alt=""
              width={imageWidth}
              height={imageHeight}
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-lg"
              priority
              sizes="(max-width:768px) 90vw, 380px"
            />
          </div>
        </ParallaxY>

        <RevealSection
          className="order-1 min-w-0 flex-1 text-center md:order-2 md:max-w-[600px] md:text-left"
          delay={0.05}
        >
          <h1 className={cn(titleVariant === "longTitle" ? TITLE_LONG : TITLE_DEFAULT)}>{title}</h1>
          <p className={SUBTITLE}>{subtitle}</p>
        </RevealSection>
      </div>
    </section>
  );
}
