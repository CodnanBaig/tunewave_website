"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MusicDistributionSectionDivider } from "@/components/music-distribution/music-distribution-section-divider";
import { cn } from "@/lib/utils";

export type RelatedFaqItem = { question: string; answer: string };

/** Only a bottom rule under each question (no box); 11×15 padding, 20/20, 17px chevron */
const TRIGGER_BASE =
  "w-full items-center rounded-none border-x-0 border-t-0 border-b border-[#d5d8dc] **:data-[slot=accordion-trigger-icon]:size-[17px] **:data-[slot=accordion-trigger-icon]:text-tw-copy-blue px-[15px] py-[11px] text-[20px] font-semibold leading-[20px] text-tw-copy-blue hover:no-underline";

type RelatedFaqSectionProps = {
  items: readonly RelatedFaqItem[];
  /** Most service pages use left-aligned triggers for long questions; Music Distribution does not. */
  triggerTextLeft?: boolean;
  heading?: string;
};

/**
 * Shared “Related FAQ” for white service pages: list style with only `border-b` under
 * each question (no box outline); answers sit below that line when expanded.
 */
export function RelatedFaqSection({
  items,
  triggerTextLeft = true,
  heading = "Related FAQ",
}: RelatedFaqSectionProps) {
  return (
    <section id="faq" className="relative px-[10px] pb-10 pt-0 md:pb-16">
      <MusicDistributionSectionDivider density="compact" />

      <div className="mx-auto max-w-[795px] px-2">
        <h2 className="py-[19px] text-center text-[28px] font-semibold leading-10 text-tw-copy-blue md:text-[30px] md:leading-10">
          {heading}
        </h2>

        <Accordion multiple={false} className="flex flex-col gap-8 pb-[34px]">
          {items.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-0 p-0">
              <AccordionTrigger
                className={cn(TRIGGER_BASE, triggerTextLeft && "text-left")}
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-[15px] pb-4 pt-3 text-[17px] font-normal leading-[25px] text-tw-copy-blue">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
