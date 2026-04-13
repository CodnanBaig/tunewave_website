import Image from "next/image";
import Link from "next/link";

import { SectionWave } from "@/components/home/section-wave";
import { whyItems } from "@/lib/home-content";

export function WhySection() {
  return (
    <section id="about" className="relative px-4 py-12 md:px-8 md:py-16">
      <SectionWave />
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-14">
        <div className="relative mx-auto w-full max-w-[505px]">
          <Image
            src="/figma/why-tunewave.webp"
            alt=""
            width={505}
            height={583}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="mt-8 md:mt-12">
          <h2 className="figma-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl md:leading-none lg:text-7xl">
            Why TuneWave?
          </h2>
          <p className="mt-3 text-lg font-medium text-white/90">We fulfill your every need.</p>

          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {whyItems.map(([title, body]) => (
              <article key={title}>
                <h3 className="text-base font-bold tracking-wide text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[rgb(255_255_255/0.82)]">{body}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-[rgb(255_255_255/0.9)]">
            Read more{" "}
            <Link href="/about-us" className="font-semibold text-white underline underline-offset-4">
              about us
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
