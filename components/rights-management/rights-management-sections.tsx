import Image from "next/image";

import {
  rightsManagementClaim,
  rightsManagementCopyright,
  rightsManagementExperts,
} from "@/lib/rights-management-content";
import { cn } from "@/lib/utils";

const heading = "text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px]";
const body = "text-[17px] font-normal leading-[25px] text-tw-copy-blue";

const IMG_CLAIM = "/figma/rights-management/section-claim-royalties.webp";
const IMG_COPYRIGHT = "/figma/rights-management/section-copyright.webp";
const IMG_TEAM = "/figma/rights-management/section-team.webp";

/** Copy left, image right. */
export function RightsManagementClaimSection() {
  return (
    <section className="px-5 pb-2 pt-4 md:pb-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{rightsManagementClaim.title}</h2>
          <div className="space-y-4">
            {rightsManagementClaim.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_CLAIM}
              alt=""
              width={480}
              height={480}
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
export function RightsManagementCopyrightSection() {
  return (
    <section className="px-5 py-2 md:py-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-start md:gap-10">
        <div className="flex justify-center md:justify-start">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_COPYRIGHT}
              alt=""
              width={500}
              height={500}
              className="h-auto w-full object-contain"
              sizes="(max-width:768px) 100vw, 520px"
            />
          </div>
        </div>
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{rightsManagementCopyright.title}</h2>
          <div className="space-y-4">
            {rightsManagementCopyright.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Copy left, image right. */
export function RightsManagementExpertsSection() {
  return (
    <section className="px-5 pb-10 pt-2 md:pb-14 md:pt-4">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center md:gap-10">
        <div className={cn("min-w-0 space-y-[30px] px-2.5 text-center md:text-left", body)}>
          <h2 className={heading}>{rightsManagementExperts.title}</h2>
          <div className="space-y-4">
            {rightsManagementExperts.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[520px] px-2.5">
            <Image
              src={IMG_TEAM}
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
