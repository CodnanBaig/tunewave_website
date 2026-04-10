import Image from "next/image";

import { analyticsReportingHero } from "@/lib/analytics-reporting-content";

const ART = "/figma/analytics-reporting/hero-art.webp";

/** Figma `0:25681` — 470px hero; title uses 84px in design (long line). */
export function AnalyticsReportingHero() {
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
              height={380}
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-lg"
              priority
              sizes="(max-width:768px) 90vw, 380px"
            />
          </div>
        </div>

        <div className="order-1 min-w-0 flex-1 text-center md:order-2 md:max-w-[600px] md:text-left">
          <h1 className="figma-display text-[48px] leading-[1.05] text-white drop-shadow-sm sm:text-[56px] md:text-[84px] md:leading-[82px]">
            {analyticsReportingHero.title}
          </h1>
          <p className="figma-display mt-3 text-[32px] leading-[1.15] text-white md:mt-2 md:text-[50px] md:leading-[82px]">
            {analyticsReportingHero.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
