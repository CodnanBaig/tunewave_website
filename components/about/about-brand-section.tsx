import Image from "next/image";
import Link from "next/link";

import { aboutBrandAssets } from "@/lib/about-content";

/**
 * Figma node `0:1731` — Brand Assets: left legend, fieldset `#1278bb` + 1px white, 20px radius;
 * inner white chip 11px radius with logo; disclaimer 16px/20px, “Click” `#13a89e`.
 */
export function AboutBrandSection() {
  return (
    <section id="brand-assets" className="scroll-mt-24 px-5 pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-[1100px]">
        <h2 className="figma-display text-left text-[56px] leading-none text-white md:text-[70px]">
          Brand Assets
        </h2>

        <div className="mt-4 w-full rounded-[20px] border border-white bg-[#1278bb] px-[33px] py-10">
          <div className="mx-auto flex w-full max-w-[990px] flex-col items-center gap-5 px-2.5 py-2.5">
            <div className="inline-flex rounded-[11px] bg-white px-[18px] py-2">
              <Image
                src="/figma/about/about-logo-footer-exact.webp"
                alt="Tunewave"
                width={400}
                height={120}
                className="h-[45px] w-auto max-w-[265px] object-contain object-left"
                sizes="265px"
              />
            </div>

            <div className="w-full max-w-[524px] text-center">
              <p className="text-base font-normal leading-5 text-white">
                <Link
                  href="mailto:support@tunewave.in?subject=Brand%20assets%20download"
                  className="text-[#13a89e] hover:underline hover:underline-offset-2"
                >
                  {aboutBrandAssets.disclaimerBeforeLink}
                </Link>
                {aboutBrandAssets.disclaimerAfterLink}
              </p>
              <p className="mt-5 text-base font-normal leading-5 text-white">
                {aboutBrandAssets.disclaimerSecondLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
