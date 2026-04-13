import Image from "next/image";

import { SectionWave } from "@/components/home/section-wave";
import { partners } from "@/lib/home-content";

export function PartnersSection() {
  return (
    <section className="relative px-4 py-12 md:px-8 md:py-16">
      <SectionWave />
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-10 mt-8 text-center md:mb-12 md:mt-12">
          <h2 className="figma-display px-2 text-4xl leading-tight text-white sm:text-5xl md:text-6xl md:leading-none lg:text-7xl">
            Our Partners
          </h2>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {partners.map((partner, index) => (
            <Image
              key={partner.name}
              src={partner.logo}
              alt={partner.name}
              className={
                index === 1
                  ? "h-auto max-w-[240px] object-contain md:max-w-[320px]"
                  : "h-auto max-w-[200px] object-contain md:max-w-[260px]"
              }
              width={index === 1 ? 320 : 260}
              height={index === 1 ? 376 : 306}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
