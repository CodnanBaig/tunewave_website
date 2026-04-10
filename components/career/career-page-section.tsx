import Image from "next/image";

import { CareerJobCard } from "@/components/career/career-job-card";
import { careerHero, careerJobs } from "@/lib/career-content";

const HERO_BACKDROP = "/figma/career/hero-backdrop.webp";
const HERO_GRADIENT = "/figma/career/hero-gradient.webp";

/**
 * Figma `0:24066` — layered hero imagery (exports from nodes `0:24068`, `0:24071`) + centered title,
 * subtitle, and stacked job cards (`Background+Shadow` 25px radius).
 */
export function CareerPageSection() {
  return (
    <section className="relative isolate overflow-hidden pb-16 md:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-0 min-h-[520px]">
        <Image
          src={HERO_BACKDROP}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <Image
          src={HERO_GRADIENT}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-95 mix-blend-soft-light"
        />
      </div>

      <div className="relative z-[1] mx-auto w-full max-w-[900px] px-5 pt-8 md:pt-12">
        <header className="text-center">
          <h1 className="figma-display text-[56px] leading-[50px] text-white md:text-[92px] md:leading-[82px]">
            {careerHero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[52rem] text-base font-normal leading-[25px] text-white md:mt-8">
            {careerHero.subtitle}
          </p>
        </header>

        <div className="mt-10 space-y-8 md:mt-12 md:space-y-[30px]">
          {careerJobs.map((job) => (
            <CareerJobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}
