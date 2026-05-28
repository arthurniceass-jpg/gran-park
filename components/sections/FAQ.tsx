"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq";
import { useInView } from "@/lib/useInView";

export default function FAQ() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-[800px] px-4 sm:px-6">
        <div
          className={`flex flex-col items-center text-center ${
            inView ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="section-tag">Dúvidas frequentes</span>
          <h2 className="font-heading text-3xl tracking-wider text-white sm:text-4xl md:text-5xl">
            PERGUNTAS FREQUENTES
          </h2>
        </div>

        <div
          className={`mt-8 sm:mt-12 ${inView ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "150ms" }}
        >
          <Accordion defaultValue={[]} className="space-y-3 sm:space-y-4">
            {faqItems.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="card-premium border border-brand/10 bg-[#161b22] px-4 sm:px-7"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-white hover:text-brand">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-[1.7] text-[#8b9ea0]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
