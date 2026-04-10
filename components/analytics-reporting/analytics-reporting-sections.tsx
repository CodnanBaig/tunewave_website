import Image from "next/image";

import {
  analyticsReportingRoyalties,
  analyticsReportingSplit,
  analyticsReportingTrack,
} from "@/lib/analytics-reporting-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_TRACK = "/figma/analytics-reporting/section-track-performance.webp";
const IMG_ROYALTIES = "/figma/analytics-reporting/section-royalties.webp";
const IMG_SPLIT = "/figma/analytics-reporting/section-split-royalties.webp";

/** Copy left, image right. */
export function AnalyticsReportingTrackSection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{analyticsReportingTrack.title}</h2>
          <div className="space-y-4">
            {analyticsReportingTrack.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_TRACK}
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
export function AnalyticsReportingRoyaltiesSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-start md:gap-10">
        <div className="order-2 flex justify-center md:order-1 md:justify-start">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_ROYALTIES}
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
          <h2 className={heading}>{analyticsReportingRoyalties.title}</h2>
          <div className="space-y-4">
            {analyticsReportingRoyalties.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function AnalyticsReportingSplitSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{analyticsReportingSplit.title}</h2>
          <div className="space-y-4">
            {analyticsReportingSplit.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_SPLIT}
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
