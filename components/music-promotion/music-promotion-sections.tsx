import Image from "next/image";

import {
  musicPromotionAmplify,
  musicPromotionFanlink,
  musicPromotionGlobal,
} from "@/lib/music-promotion-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_AMPLIFY = "/figma/music-promotion/section-amplify.webp";
/** Fanlink band — phone mockup on black (Figma export). */
const IMG_FANLINK = "/figma/music-promotion/Container.png";
const IMG_GLOBAL = "/figma/music-promotion/section-global-expertise.webp";

/** Copy left, image right. */
export function MusicPromotionAmplifySection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicPromotionAmplify.title}</h2>
          <div className="space-y-4">
            {musicPromotionAmplify.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_AMPLIFY}
              alt=""
              width={510}
              height={470}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 520px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** `public/figma/music-promotion/Container.png` — left column on md+, copy right. */
export function MusicPromotionFanlinkSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        {/* First in DOM = grid col 1 = left; order swaps on small screens so copy stacks first */}
        <div className="order-2 flex justify-center md:order-none md:justify-start">
          <div className="w-full max-w-[540px] px-2.5">
            <Image
              src={IMG_FANLINK}
              alt=""
              width={614}
              height={752}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 540px"
            />
          </div>
        </div>
        <div
          className={cn(
            "order-1 min-w-0 space-y-[30px] px-2.5 text-center md:order-none md:text-left",
            body
          )}
        >
          <h2 className={heading}>{musicPromotionFanlink.title}</h2>
          <div className="space-y-4">
            {musicPromotionFanlink.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function MusicPromotionGlobalSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicPromotionGlobal.title}</h2>
          <div className="space-y-4">
            {musicPromotionGlobal.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_GLOBAL}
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
