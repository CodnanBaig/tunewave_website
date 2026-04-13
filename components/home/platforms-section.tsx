"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

import { SectionWave } from "@/components/home/section-wave";
import { platformRows } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/** Figma `0:24746` — bridge from white section above into gradient platforms block. */
const FIGMA_CONNECTOR = "/figma/platforms-section-connector.webp";

export type PlatformsSectionLeadIn = "section-wave" | "figma-bridge";

export function PlatformsSection({
  leadIn = "section-wave",
}: {
  leadIn?: PlatformsSectionLeadIn;
}) {
  const isBridge = leadIn === "figma-bridge";

  return (
    <section
      className={cn(
        "relative bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] pb-20 md:pb-24",
        isBridge ? "pt-0" : "px-4 pt-16 md:px-8 md:pt-24"
      )}
    >
      {isBridge ? (
        <div className="pointer-events-none relative z-[1] -mt-px w-full" aria-hidden>
          <Image
            src={FIGMA_CONNECTOR}
            alt=""
            width={1440}
            height={75}
            sizes="100vw"
            className="block h-auto w-full"
          />
        </div>
      ) : (
        <SectionWave />
      )}

      <div
        className={cn(
          "mx-auto max-w-[1400px]",
          isBridge && "px-4 pt-10 md:px-8 md:pt-16"
        )}
      >
        <div className="mb-10 mt-8 text-center md:mb-16 md:mt-12">
          <h2 className="figma-display px-2 text-4xl leading-tight text-white sm:text-5xl sm:leading-none md:text-6xl md:leading-none lg:text-[80px] lg:leading-[80px]">
            Music Distribution Platforms
          </h2>
        </div>
        <div className="mx-auto flex max-w-[1300px] flex-col gap-7 md:gap-[30px]">
          {platformRows.map((row, i) => (
            <div key={i} className="platform-row-fade platform-marquee">
              <Marquee
                autoFill
                speed={30}
                direction={i % 2 === 1 ? "right" : "left"}
                gradient={false}
                className="py-1"
              >
                {row.map((platform) => (
                  <div
                    key={`${platform.name}-${i}`}
                    className="inline-flex w-[230px] shrink-0 items-center justify-center"
                  >
                    <Image
                      src={platform.icon}
                      alt={platform.name}
                      width={136}
                      height={43}
                      className="h-[43px] w-auto object-contain opacity-95"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
