import Image from "next/image";

import { SiteCtaButton } from "@/components/site/site-cta-button";

export function CtaSection() {
  return (
    <section
      id="apply"
      className="bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] px-4 pb-10 pt-8 md:px-8 md:pb-16 md:pt-10"
    >
      <div className="mx-auto max-w-[1300px]">
        <div className="relative mx-auto flex min-h-[127px] w-full max-w-[1100px] flex-col items-center justify-between gap-5 rounded-[25px] bg-white px-5 py-5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.12)] md:flex-row md:gap-4 md:px-[18px] md:py-[10px] md:text-left">
          <Image
            src="/figma/cta-left.webp"
            alt=""
            width={111}
            height={117}
            className="hidden shrink-0 md:block"
          />
          <p className="max-w-[483px] flex-1 text-[17px] font-normal leading-[25px] text-[#13a89e]">
            &ldquo;Hey! Thanks for vibing with TuneWave. Now that you know what we&apos;re about, we&apos;d love
            to hear what you&apos;re creating.&rdquo;
          </p>
          <SiteCtaButton
            href="/apply-now"
            label="Contact US"
            variant="contact"
            fillColor="#13a89e"
            borderColor="#1379bb"
            textColor="#ffffff"
            className="shrink-0"
          />
          <Image
            src="/figma/cta-right.webp"
            alt=""
            width={83}
            height={124}
            className="hidden shrink-0 md:block"
          />
        </div>
      </div>
    </section>
  );
}
