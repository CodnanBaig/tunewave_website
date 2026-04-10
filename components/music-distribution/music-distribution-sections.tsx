import Image from "next/image";

import {
  musicDistributionIntro,
  musicDistributionRelease,
  musicDistributionUnlimited,
  musicDistributionWorldwide,
} from "@/lib/music-distribution-content";
import { cn } from "@/lib/utils";

/** Figma `0:24579` — Poppins heading 30 semibold / 40, body 17 / 25, fill `#3165d6` */
const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_INTRO = "/figma/music-distribution/section-intro-dashboard.webp";
const IMG_RELEASE = "/figma/music-distribution/section-release-schedule.webp";
const IMG_WORLDWIDE = "/figma/music-distribution/section-worldwide.webp";
const IMG_UNLIMITED = "/figma/music-distribution/section-visual-unlimited.webp";

/** Intro — image left, copy right; max width 1000px. */
export function MusicDistributionIntro() {
  return (
    <section className="px-5 pb-10 md:pb-14">
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2 md:items-center">
        <div className="flex justify-center md:justify-start">
          <div className="w-full max-w-[483px] px-2.5">
            <Image
              src={IMG_INTRO}
              alt=""
              width={460}
              height={460}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 483px"
            />
          </div>
        </div>
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicDistributionIntro.kicker}</h2>
          <div className="space-y-4">
            {musicDistributionIntro.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Release — copy left, image right. */
export function MusicDistributionReleaseSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:order-1 md:text-left", body)}>
          <h2 className={heading}>{musicDistributionRelease.title}</h2>
          <p>{musicDistributionRelease.subtitle}</p>
          <p className="font-normal">{musicDistributionRelease.speedTitle}</p>
          <div className="space-y-4">
            {musicDistributionRelease.speedLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:order-2 md:justify-end">
          <div className="w-full max-w-[480px] px-2.5">
            <Image
              src={IMG_RELEASE}
              alt=""
              width={460}
              height={437}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 460px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Worldwide — image left, copy right. */
export function MusicDistributionWorldwideSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2 md:items-start md:gap-10">
        <div className="flex justify-center md:justify-start">
          <div className="w-full max-w-[480px] px-2.5">
            <Image
              src={IMG_WORLDWIDE}
              alt=""
              width={460}
              height={460}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 460px"
            />
          </div>
        </div>
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicDistributionWorldwide.title}</h2>
          <div className="space-y-6">
            {musicDistributionWorldwide.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Unlimited — copy left, image right. Figma `0:24658` (`Margin`); in file order this sits first below hero (`0:24579`). */
export function MusicDistributionUnlimitedSection({
  placement = "default",
}: {
  placement?: "below-hero" | "default";
}) {
  return (
    <section
      className={cn(
        "px-5 pb-12 md:pb-20",
        placement === "below-hero" ? "pt-6 md:pt-8" : "pt-2 md:pt-4"
      )}
    >
      <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicDistributionUnlimited.title}</h2>
          <div className="space-y-4">
            {musicDistributionUnlimited.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[480px] px-2.5">
            <Image
              src={IMG_UNLIMITED}
              alt=""
              width={460}
              height={496}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 460px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
