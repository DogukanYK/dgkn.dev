"use client";

import Reveal from "./ui/Reveal";
import { useDict, useUpper } from "./DictProvider";

export default function WhyMe() {
  const dict = useDict();
  const upper = useUpper();
  const t = dict.whyMe;

  return (
    <section className="relative section-divider px-6 lg:px-10 py-24 md:py-36">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="flex items-center gap-3 text-eyebrow mb-6">
            <span className="inline-block w-8 h-px bg-muted" />
            {upper(t.eyebrow)}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16 md:mb-24">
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

        {/* Comparison grid */}
        <div className="grid lg:grid-cols-2 gap-x-10 lg:gap-x-20 gap-y-12 border-t border-line pt-12 md:pt-16">
          {/* Agency column — dimmed, struck-through */}
          <Reveal>
            <div>
              <div className="flex items-center gap-3 text-eyebrow mb-8">
                <span className="text-muted">×</span>
                <span>{upper(t.comparison.agencyHeading)}</span>
              </div>
              <ul className="space-y-5">
                {t.comparison.agencyItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 text-fg-soft text-base md:text-lg leading-snug opacity-60"
                  >
                    <span aria-hidden className="text-muted shrink-0 text-xl">
                      ×
                    </span>
                    <span className="line-through decoration-muted/60 decoration-1">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Me column — accent, alive */}
          <Reveal delay={0.1}>
            <div className="lg:border-l lg:border-line lg:pl-10 lg:-ml-10">
              <div className="flex items-center gap-3 text-eyebrow mb-8">
                <span className="text-accent">✓</span>
                <span>{upper(t.comparison.selfHeading)}</span>
              </div>
              <ul className="space-y-5">
                {t.comparison.selfItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 text-fg text-base md:text-lg leading-snug"
                  >
                    <span aria-hidden className="text-accent shrink-0 text-xl">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Highlight block — editorial pull-quote + body */}
        <div className="mt-20 md:mt-28 pt-12 md:pt-16 border-t border-line">
          <Reveal>
            <p className="font-serif italic text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.1] tracking-[-0.02em] max-w-4xl text-fg mb-8 md:mb-10">
              <span className="text-accent">“</span>
              {t.highlightTitle.replace(/^“|”$/g, "")}
              <span className="text-accent">”</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-fg-soft text-base md:text-lg leading-relaxed max-w-2xl">
              {t.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
