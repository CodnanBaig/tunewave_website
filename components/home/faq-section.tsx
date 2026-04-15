"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionWave } from "@/components/home/section-wave";
import { faqs } from "@/lib/home-content";

export function FaqSection() {
  const defaultValue =
    faqs.find((f): f is (typeof f) & { defaultOpen: true } => "defaultOpen" in f && f.defaultOpen)
      ?.question ?? faqs[0].question;

  return (
    <section id="faq" className="relative px-4 py-12 md:px-8 md:py-16">
      <SectionWave />
      <div className="mx-auto max-w-[800px]">
        <div className="mb-10 mt-8 text-center md:mb-12 md:mt-12">
          <h2 className="figma-display text-4xl leading-tight text-white sm:text-5xl md:text-6xl md:leading-none lg:text-7xl">
            FAQ
          </h2>
        </div>

        <Accordion
          multiple={false}
          defaultValue={[defaultValue]}
          className="divide-y divide-white/20 rounded-2xl border border-white/20 bg-white/5 px-2 backdrop-blur-sm md:px-4"
        >
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question} className="border-0">
              <AccordionTrigger className="text-left text-base font-semibold text-white **:data-[slot=accordion-trigger-icon]:text-white hover:no-underline md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[rgb(255_255_255/0.85)] pb-4 text-sm leading-relaxed md:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
