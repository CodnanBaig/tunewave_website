import Image from "next/image";
import { SiteCtaButton } from "@/components/site/site-cta-button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-16 pt-16 md:px-8 md:pb-24 md:pt-20"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src="/figma/exported/blur.webp"
          alt=""
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center gap-8 text-center md:gap-10">
        <h1 className="figma-display max-w-4xl text-[3.8rem] leading-[0.9] text-white drop-shadow-sm md:text-[92px] md:leading-[82px]">
          Fueling Independent Music , Globally
        </h1>

        <div className="relative flex w-full max-w-[720px] items-end justify-center gap-2 md:gap-6" aria-hidden>
          <Image
            className="relative z-[1] w-[22%] max-w-[147px] object-contain"
            src="/figma/hero-artist-left.webp"
            alt=""
            width={147}
            height={220}
            priority
          />
          <Image
            className="relative z-[2] w-[26%] max-w-[164px] object-contain"
            src="/figma/hero-artist-center.webp"
            alt=""
            width={164}
            height={246}
            priority
          />
          <Image
            className="relative z-[1] w-[22%] max-w-[158px] object-contain"
            src="/figma/hero-artist-right.webp"
            alt=""
            width={158}
            height={238}
            priority
          />
        </div>

        <div className="flex max-w-xl flex-col items-center gap-4">
          <h2 className="text-[24px] font-normal leading-[1.2] text-white md:text-[30px] md:leading-[40px]">
            Label &amp; Artist Services Provider
          </h2>
          <p className="text-[17px] font-normal leading-[25px] text-white">
            Simplify every step after media production.
            <br />
            Spread TuneWave to more and more labels &amp; artists.
          </p>
          <SiteCtaButton
            href="/apply-now"
            label="Apply Now!"
            variant="hero"
            className="mt-2"
            fillColor="#ffffff"
            borderColor="#1379bb"
            textColor="#13a89e"
          />
        </div>
      </div>
    </section>
  );
}
