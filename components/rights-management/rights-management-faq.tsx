"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { rightsManagementFaqs } from "@/lib/rights-management-content";

/** Figma `0:25216` — same accordion pattern as Music Distribution FAQ (`0:24678`). */
export function RightsManagementFaq() {
  return (
    <section id="faq" className="relative px-[10px] pb-10 pt-0 md:pb-16">
      <MusicDistributionSectionDivider density="compact" />

      <div className="mx-auto max-w-[795px] px-2">
        <h2 className="py-[19px] text-center text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px] md:leading-10">
          Related FAQ
        </h2>

        <Accordion multiple={false} className="flex flex-col gap-[34px] pb-[34px]">
          {rightsManagementFaqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-0 p-0">
              <div className="border border-[#d5d8dc] bg-white">
                <AccordionTrigger className="**:data-[slot=accordion-trigger-icon]:text-tw-copy-blue px-[15px] py-[11px] text-[20px] font-semibold leading-5 text-tw-copy-blue hover:no-underline [&_svg]:size-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-[15px] pb-4 pt-0 text-[17px] font-normal leading-[25px] text-tw-copy-blue">
                  {faq.answer}
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
