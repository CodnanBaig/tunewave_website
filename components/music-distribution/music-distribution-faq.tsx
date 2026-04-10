"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { musicDistributionFaqs } from "@/lib/music-distribution-content";

/**
 * Figma `0:24678` — white `#ffffff`; `section_break` + `py-[21px]`; “Related FAQ” Poppins 30 semibold /
 * 40, `#3165d6`, centered; accordion ~795px, rows `border` `#d5d8dc`, `gap` 34px; triggers 20 semibold
 * `#3165d6`, padding 11×15.
 */
export function MusicDistributionFaq() {
  return (
    <section id="faq" className="relative px-[10px] pb-10 pt-0 md:pb-16">
      <MusicDistributionSectionDivider density="compact" />

      <div className="mx-auto max-w-[795px] px-2">
        <h2 className="py-[19px] text-center text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px] md:leading-10">
          Related FAQ
        </h2>

        <Accordion
          multiple={false}
          className="flex flex-col gap-[34px] pb-[34px]"
        >
          {musicDistributionFaqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-0 p-0">
              <div className="border border-[#d5d8dc] bg-white">
                <AccordionTrigger
                  className="**:data-[slot=accordion-trigger-icon]:text-tw-copy-blue px-[15px] py-[11px] text-[20px] font-semibold leading-5 text-tw-copy-blue hover:no-underline [&_svg]:size-4"
                >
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
