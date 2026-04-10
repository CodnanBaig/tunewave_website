import Image from "next/image";

import {
  cmsServicesAudio,
  cmsServicesProtected,
  cmsServicesTogether,
} from "@/lib/cms-services-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_PROTECTED = "/figma/cms-services/section-content-protected.webp";
const IMG_AUDIO = "/figma/cms-services/section-audio-library.webp";
const IMG_TOGETHER = "/figma/cms-services/section-create-together.webp";

/** Copy left, image right. */
export function CmsServicesProtectedSection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{cmsServicesProtected.title}</h2>
          <div className="space-y-4">
            {cmsServicesProtected.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_PROTECTED}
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
export function CmsServicesAudioSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className="order-2 flex justify-center md:order-1 md:justify-start">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_AUDIO}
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
          <h2 className={heading}>{cmsServicesAudio.title}</h2>
          <div className="space-y-4">
            {cmsServicesAudio.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function CmsServicesTogetherSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{cmsServicesTogether.title}</h2>
          <div className="space-y-4">
            {cmsServicesTogether.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_TOGETHER}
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
