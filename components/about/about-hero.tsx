import Image from "next/image";

import { aboutHero } from "@/lib/about-content";

/**
 * Figma: frame `0:1368` — horizontal row: logo chip (`0:1371` export) + titles.
 * Page-level background is `AboutPageBackground` (not `blur.webp`, which is home-only).
 */
export function AboutHero() {
  return (
    <section className="relative isolate min-h-[200px] overflow-hidden px-4 pb-12 pt-10 md:min-h-[220px] md:px-8 md:pb-14 md:pt-12">
      {/* 0:1368 — horizontal row: logo chip (`0:1371` export) + titles, max 1100, ~10px gutter */}
      <div className="relative z-[1] mx-auto flex w-full max-w-[1100px] flex-col items-start gap-5 px-2.5 sm:flex-row sm:items-center sm:gap-5 md:gap-6">
        <div className="shrink-0">
          <Image
            src="/figma/logo-header-chip.webp"
            alt="Tunewave"
            width={130}
            height={118}
            className="h-[100px] w-auto sm:h-[118px]"
            priority
          />
        </div>
        <div className="min-w-0 flex-1 py-2.5">
          <h1 className="text-[35px] font-medium leading-[35px] tracking-tight text-white">
            {aboutHero.title}
          </h1>
          <p className="mt-5 text-2xl font-normal leading-6 text-white">{aboutHero.subtitle}</p>
        </div>
      </div>
    </section>
  );
}
