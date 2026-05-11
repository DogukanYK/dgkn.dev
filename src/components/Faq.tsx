"use client";

import Reveal from "./ui/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { useDict, useUpper } from "./DictProvider";

export default function Faq() {
  const dict = useDict();
  const upper = useUpper();
  const t = dict.faq;

  return (
    <section
      id="faq"
      className="relative section-divider px-6 lg:px-10 py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header — same rhythm as other sections */}
        <Reveal>
          <div className="flex items-center gap-3 text-eyebrow mb-6">
            <span className="inline-block w-8 h-px bg-muted" />
            {upper(t.eyebrow)}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 md:mb-20">
          <Reveal className="lg:col-span-7">
            <h2 className="font-sans font-bold uppercase leading-[0.95] md:leading-[0.92] tracking-[-0.03em] text-[clamp(2.5rem,7vw,5.5rem)]">
              {upper(t.titleLine1)}{" "}
              <span className="font-serif italic font-normal lowercase text-fg-soft">
                {t.titleItalic}
              </span>{" "}
              {upper(t.titleEnd)}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-fg-soft text-base md:text-lg leading-relaxed max-w-md lg:justify-self-end">
              {t.sub}
            </p>
          </Reveal>
        </div>

        {/* Accordion list — themed to match site */}
        <Reveal delay={0.05}>
          <Accordion
            type="single"
            collapsible
            className="border-t border-line max-w-4xl"
          >
            {t.items.map((item, i) => (
              <AccordionItem
                key={i}
                value={`q-${i}`}
                className="border-line"
              >
                <AccordionTrigger
                  className="
                    text-left py-6 md:py-7
                    text-lg md:text-xl font-medium tracking-[-0.01em]
                    text-fg hover:no-underline hover:text-accent
                    transition-colors
                  "
                >
                  {item.q}
                </AccordionTrigger>
                <AccordionContent
                  className="
                    text-fg-soft text-base md:text-[1.0625rem]
                    leading-relaxed pb-7 max-w-3xl
                  "
                >
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
