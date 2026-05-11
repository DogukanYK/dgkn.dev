"use client";

import { Shield } from "lucide-react";
import Reveal from "./ui/Reveal";
import { useDict, useUpper } from "./DictProvider";

export default function Security() {
  const dict = useDict();
  const upper = useUpper();
  const t = dict.security;

  return (
    <section className="relative section-divider px-6 lg:px-10 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Icon column — sturdy, calm */}
          <Reveal className="lg:col-span-3">
            <div className="flex lg:justify-start">
              <div
                className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-line flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%)",
                }}
              >
                <Shield
                  className="w-10 h-10 md:w-12 md:h-12 text-accent"
                  strokeWidth={1.4}
                />
              </div>
            </div>
          </Reveal>

          {/* Content column */}
          <div className="lg:col-span-9 space-y-6">
            <Reveal>
              <div className="flex items-center gap-3 text-eyebrow">
                <span className="inline-block w-8 h-px bg-muted" />
                {upper(t.eyebrow)}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="font-sans font-bold uppercase leading-[0.95] md:leading-[0.92] tracking-[-0.03em] text-[clamp(2.25rem,5vw,4rem)]">
                {upper(t.titleLine1)}{" "}
                <span className="font-serif italic font-normal lowercase text-fg-soft">
                  {t.titleItalic}
                </span>{" "}
                {upper(t.titleEnd)}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-fg-soft text-base md:text-lg leading-relaxed max-w-3xl">
                {t.body}
              </p>
            </Reveal>

            {/* Trust badges */}
            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {t.badges.map((badge) => (
                  <span
                    key={badge}
                    className="font-mono text-[10px] md:text-[11px] tracking-[0.12em] uppercase border border-line rounded-full px-3 py-1.5 text-fg-soft"
                  >
                    {upper(badge)}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
