import Image from "next/image";

import {
  musicPublishingEarning,
  musicPublishingRecover,
  musicPublishingWorldwide,
} from "@/lib/music-publishing-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_EARNING = "/figma/music-publishing/section-recording-vs-publishing.webp";
const IMG_WORLDWIDE = "/figma/music-publishing/section-rights-worldwide.webp";
const IMG_RECOVER = "/figma/music-publishing/section-back-claim.webp";

/** Copy left, image right. */
export function MusicPublishingEarningSection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicPublishingEarning.title}</h2>
          <div className="space-y-4">
            {musicPublishingEarning.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_EARNING}
              alt=""
              width={500}
              height={500}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 520px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Image left, copy right. */
export function MusicPublishingWorldwideSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className="order-2 flex justify-center md:order-1 md:justify-start">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_WORLDWIDE}
              alt=""
              width={500}
              height={500}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 520px"
            />
          </div>
        </div>
        <div
          className={cn(
            "order-1 min-w-0 space-y-[30px] px-2.5 text-center md:order-2 md:text-left",
            body
          )}
        >
          <h2 className={heading}>{musicPublishingWorldwide.title}</h2>
          <div className="space-y-4">
            {musicPublishingWorldwide.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function MusicPublishingRecoverSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicPublishingRecover.title}</h2>
          <div className="space-y-4">
            {musicPublishingRecover.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_RECOVER}
              alt=""
              width={500}
              height={500}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 520px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
