import Image from "next/image";
import Link from "next/link";

import { aboutCultureCards, aboutCultureCta, aboutCulturesIntro } from "@/lib/about-content";

/**
 * Figma node `0:1782` — full-bleed decorative raster, 1000px content; 3 + 2 card grid;
 * image above centered title/body; CTA line white, link `#13a89e`.
 * Card photos use a fixed 287×399 frame (same aspect + max width for every card).
 */

const CULTURE_MEDIA_MAX_W_PX = 287;

function CultureCard({ title, body, image }: (typeof aboutCultureCards)[number]) {
  return (
    <article className="flex w-full max-w-[287px] flex-col items-stretch overflow-hidden rounded-[20px]">
      <div className="relative mx-auto aspect-[287/399] w-full max-w-[287px] shrink-0 overflow-hidden rounded-t-[20px]">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover object-center"
          sizes={`(max-width: 640px) 90vw, ${CULTURE_MEDIA_MAX_W_PX}px`}
        />
      </div>
      <div className="flex flex-col items-center px-2 pb-6 pt-4 text-center">
        <h3 className="figma-display text-[45px] leading-[40px] text-white">{title}</h3>
        <p className="mt-2 w-full max-w-[287px] whitespace-pre-line text-[17px] font-normal leading-[25px] text-white">
          {body}
        </p>
      </div>
    </article>
  );
}

export function AboutCulturesSection() {
  const [firstRow, secondRow] = [aboutCultureCards.slice(0, 3), aboutCultureCards.slice(3, 5)];

  return (
    <section id="cultures" className="relative isolate scroll-mt-24 overflow-hidden px-5 pb-16 pt-12 md:pb-24 md:pt-20">
      {/* <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Image
          src="/figma/about/cultures-section-bg.webp"
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
        />
      </div> */}

      <div className="relative z-[1] mx-auto w-full max-w-[1000px]">
        <header className="text-center">
          <h2 className="figma-display text-[56px] leading-none text-white md:text-[80px] md:leading-[80px]">
            {aboutCulturesIntro.title}
          </h2>
          <p className="mt-2 text-xl font-medium leading-6 text-white">{aboutCulturesIntro.subtitle}</p>
        </header>

        <div className="mt-10 grid grid-cols-1 justify-items-center gap-5 md:mt-14 md:grid-cols-3 md:gap-x-[30px] md:gap-y-5">
          {firstRow.map((card) => (
            <CultureCard key={card.title} {...card} />
          ))}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-5 md:mt-5 md:gap-x-[30px] md:gap-y-5">
          {secondRow.map((card) => (
            <CultureCard key={card.title} {...card} />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-[700px] text-center md:mt-14">
          <p className="text-[17px] font-semibold leading-[25px] text-white">{aboutCultureCta.line}</p>
          <p className="mt-1 text-[17px] font-semibold leading-[25px]">
            <span className="text-white">{aboutCultureCta.linkPrefix}</span>
            <Link href={aboutCultureCta.href} className="text-tw-teal hover:underline">
              {aboutCultureCta.linkText}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
