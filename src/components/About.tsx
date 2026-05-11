"use client";

import Reveal from "./ui/Reveal";
import { useDict, useUpper } from "./DictProvider";

export default function About() {
  const dict = useDict();
  const upper = useUpper();
  return (
    <section
      id="about"
      className="relative section-divider py-24 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 text-eyebrow mb-12 md:mb-16">
            <span className="inline-block w-8 h-px bg-muted" />
            {upper(dict.about.eyebrow)}
          </div>
        </Reveal>

        <Reveal>
          <p className="font-serif italic text-[clamp(2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em] max-w-5xl">
            <span className="text-accent">“</span>
            {dict.about.quoteStart}
            <span className="not-italic font-sans font-bold uppercase tracking-[-0.02em]">
              {upper(dict.about.quoteEmphasis)}
            </span>
            {dict.about.quoteEnd}
            <span className="text-accent">”</span>
          </p>
        </Reveal>

        {/* Stats — top horizontal band, biggest numbers on the page */}
        <Reveal className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 border-y border-line py-10 md:py-14">
          {dict.about.stats.map((s) => (
            <Stat key={s.label} n={s.n} label={upper(s.label)} />
          ))}
        </Reveal>

        {/* Bio — single column, calm, supporting */}
        <Reveal className="mt-16 md:mt-20 max-w-2xl space-y-5 text-fg-soft text-base md:text-lg leading-relaxed">
          {dict.about.bio.map((para, i) => (
            <p key={i}>
              {para.lead}
              {i === 0 && (
                <span translate="no" className="text-fg font-medium">
                  {dict.about.nameInline}
                </span>
              )}
              {para.rest}
            </p>
          ))}
        </Reveal>

        <div className="mt-24 md:mt-36">
          <Reveal>
            <h3 className="font-sans font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2rem,5.5vw,4.5rem)] max-w-4xl">
              {upper(dict.about.processTitle1)}{" "}
              <span className="font-serif italic font-normal lowercase text-fg-soft">
                {dict.about.processItalic}
              </span>{" "}
              {upper(dict.about.processEnd)}
            </h3>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dict.about.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="surface-card p-6 md:p-7 h-full flex flex-col">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-muted">{s.n}</span>
                    <span className="text-accent">●</span>
                  </div>
                  <h4 className="mt-12 text-2xl font-semibold tracking-[-0.02em]">
                    {s.title}
                  </h4>
                  <p className="mt-3 text-fg-soft text-sm leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="min-w-0 overflow-hidden">
      <div className="font-display text-fg leading-[0.95] text-[clamp(2.5rem,6vw,5.25rem)] tracking-[-0.03em] pr-2">
        {n}
      </div>
      <div className="mt-2 md:mt-3 text-eyebrow">{label}</div>
    </div>
  );
}
