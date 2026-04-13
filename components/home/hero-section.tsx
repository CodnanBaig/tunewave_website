import Image from "next/image";
import { SiteCtaButton } from "@/components/site/site-cta-button";
import { ParallaxY, RevealSection } from "@/components/site/motion-effects";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-16 pt-16 md:px-8 md:pb-24 md:pt-20"
    >
      <ParallaxY className="pointer-events-none absolute inset-0" offset={18}>
        <Image
          src="/figma/exported/blur.webp"
          alt=""
          fill
          className="object-cover object-top"
          priority
        />
      </ParallaxY>

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center gap-8 text-center md:gap-10">
        <RevealSection delay={0.05}>
          <h1 className="figma-display max-w-4xl px-1 text-[2.65rem] leading-[0.95] text-white drop-shadow-sm sm:text-[3.8rem] sm:leading-[0.9] md:text-[92px] md:leading-[82px]">
            Fueling Independent Music , Globally
          </h1>
        </RevealSection>

        <div className="relative flex w-full max-w-[720px] items-end justify-center gap-2 md:gap-6" aria-hidden>
          <ParallaxY className="relative z-[1] w-[22%] max-w-[147px]" offset={16}>
            <Image
              className="w-full object-contain"
              src="/figma/hero-artist-left.webp"
              alt=""
              width={147}
              height={220}
              priority
            />
          </ParallaxY>
          <ParallaxY className="relative z-[2] w-[26%] max-w-[164px]" offset={28}>
            <Image
              className="w-full object-contain"
              src="/figma/hero-artist-center.webp"
              alt=""
              width={164}
              height={246}
              priority
            />
          </ParallaxY>
          <ParallaxY className="relative z-[1] w-[22%] max-w-[158px]" offset={20}>
            <Image
              className="w-full object-contain"
              src="/figma/hero-artist-right.webp"
              alt=""
              width={158}
              height={238}
              priority
            />
          </ParallaxY>
        </div>

        <RevealSection className="flex max-w-xl flex-col items-center gap-4" delay={0.12}>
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
        </RevealSection>
      </div>
    </section>
  );
}
