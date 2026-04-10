import { AboutIndiaMap } from "@/components/about/about-india-map";
import { SectionWave } from "@/components/home/section-wave";
import { aboutLocations } from "@/lib/about-content";

/**
 * Figma node `0:1869` — locations left, map right. Map: `india-map.webp` + pin overlay `Frame 1000006593.webp`.
 */

export function AboutLocationsSection() {
  return (
    <section id="locations" className="scroll-mt-24 px-5 pb-16 pt-4 md:pb-24">
      <SectionWave />
      <div className="mx-auto mt-8 grid max-w-[1100px] grid-cols-1 items-start gap-10 md:mt-10 lg:grid-cols-[minmax(0,397px)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-16">
        <div className="min-w-0 lg:max-w-[397px]">
          <h2 className="figma-display text-left text-[56px] leading-none text-white md:text-[80px] md:leading-[80px]">
            Locations
          </h2>
          <div className="mt-8 space-y-10 md:mt-10">
            {aboutLocations.map((loc) => (
              <div key={`${loc.title}-${loc.lines[0]}`}>
                <p className="text-base font-semibold uppercase tracking-wide text-white">{loc.title}</p>
                <div className="mt-2 space-y-1 text-base leading-relaxed text-white/95">
                  {loc.lines.map((line) => (
                    <p key={line} className="whitespace-pre-line">
                      {line}
                    </p>
                  ))}
                </div>
                <p className="mt-3 text-base font-medium text-white">
                  Email:{" "}
                  <a href={`mailto:${loc.email}`} className="text-tw-teal underline-offset-2 hover:underline">
                    {loc.email}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full min-w-0 justify-center lg:justify-end">
          <div className="w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px]">
            <AboutIndiaMap />
          </div>
        </div>
      </div>
    </section>
  );
}
