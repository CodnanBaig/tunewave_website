import Image from "next/image";

import {
  demoEmail,
  musicInvestmentCreative,
  musicInvestmentPartnerships,
  musicInvestmentUnderstand,
} from "@/lib/music-investment-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_UNDERSTAND = "/figma/music-investment/section-understand.webp";
const IMG_CREATIVE = "/figma/music-investment/section-creative-journey.webp";
const IMG_PARTNERSHIPS = "/figma/music-investment/section-partnerships.webp";

function DemoLine({ leadIn }: { leadIn: string }) {
  return (
    <p className={body}>
      {leadIn}
      <a href={`mailto:${demoEmail}`} className="text-primary underline-offset-2 hover:underline">
        {demoEmail}
      </a>
      .
    </p>
  );
}

/** Copy left, image right. */
export function MusicInvestmentUnderstandSection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicInvestmentUnderstand.title}</h2>
          <div className="space-y-4">
            {musicInvestmentUnderstand.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_UNDERSTAND}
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
export function MusicInvestmentCreativeSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className="order-2 flex justify-center md:order-1 md:justify-start">
          <div className="w-full max-w-[540px] px-2.5">
            <Image
              src={IMG_CREATIVE}
              alt=""
              width={520}
              height={520}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 540px"
            />
          </div>
        </div>
        <div
          className={cn(
            "order-1 min-w-0 space-y-[30px] px-2.5 text-center md:order-2 md:text-left",
            body
          )}
        >
          <h2 className={heading}>{musicInvestmentCreative.title}</h2>
          <div className="space-y-4">
            {musicInvestmentCreative.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <DemoLine leadIn={musicInvestmentCreative.demoLeadIn} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function MusicInvestmentPartnershipsSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{musicInvestmentPartnerships.title}</h2>
          <div className="space-y-4">
            {musicInvestmentPartnerships.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <DemoLine leadIn={musicInvestmentPartnerships.demoLeadIn} />
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_PARTNERSHIPS}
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
