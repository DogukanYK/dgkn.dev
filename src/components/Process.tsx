"use client";

import Reveal from "./ui/Reveal";
import { useDict, useUpper } from "./DictProvider";

/**
 * Process — vertical timeline of the four delivery stages (Discovery →
 * Design → Build → Launch). Steps alternate left/right of a center line
 * on desktop; on mobile they collapse to a single right-of-line column.
 */
export default function Process() {
  const dict = useDict();
  const upper = useUpper();
  const t = dict.process;

  return (
    <section
      id="process"
      className="relative section-divider px-6 lg:px-10 py-24 md:py-36"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header — title left, intro right */}
        <Reveal>
          <div className="flex items-center gap-3 text-eyebrow mb-6">
            <span className="inline-block w-8 h-px bg-muted" />
            {upper(t.eyebrow)}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-end mb-20 md:mb-28">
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
              {t.intro}
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical center line — md+ centered, mobile aligned left */}
          <div
            aria-hidden
            className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-px w-px bg-line"
          />

          <ol className="space-y-14 md:space-y-20">
            {t.steps.map((s, i) => {
              const isRight = i % 2 === 1; // alternating side on md+
              return (
                <li key={i} className="relative">
                  {/* Node on the line */}
                  <span
                    aria-hidden
                    className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-1.5 w-3 h-3 -ml-[5px] md:ml-0 rounded-full border-2 border-warm bg-bg shadow-[0_0_0_4px_color-mix(in_srgb,var(--warm)_15%,transparent)]"
                  />

                  {/* Content cell */}
                  <Reveal delay={i * 0.05}>
                    <div
                      className={`pl-12 md:pl-0 ${
                        isRight
                          ? "md:pl-[calc(50%+2.5rem)]"
                          : "md:pr-[calc(50%+2.5rem)] md:text-right"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 mb-3 ${
                          isRight ? "md:justify-start" : "md:justify-end"
                        }`}
                      >
                        <span className="font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-warm">
                          {upper(s.day)}
                        </span>
                        <span aria-hidden className="text-warm/60">·</span>
                        <span className="font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-warm">
                          {upper(s.phase)}
                        </span>
                      </div>
                      <h3 className="font-sans font-semibold text-fg text-xl md:text-2xl tracking-[-0.01em] mb-3">
                        {s.title}
                      </h3>
                      <p
                        className={`text-fg-soft text-sm md:text-base leading-relaxed max-w-md ${
                          isRight ? "" : "md:ml-auto"
                        }`}
                      >
                        {s.body}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
