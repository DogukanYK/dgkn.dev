"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Reveal from "./ui/Reveal";
import SpiderWeb from "./SpiderWeb";
import ContactForm from "./ContactForm";
import { useDict, useUpper } from "./DictProvider";

/**
 * Cycles a word through different font styles when it enters the viewport,
 * decelerating over ~5s and locking on the final (italic serif) style.
 *
 * Layout-shift safe: every variant is rendered (invisible) in the same
 * inline-grid cell, so the wrapper is sized to the WIDEST variant. The
 * visible cycling variant is overlaid on the same cell — switching fonts
 * never reflows the surrounding line.
 */
const FONT_VARIANTS = [
  "font-sans font-bold uppercase tracking-[-0.04em]",
  "font-mono uppercase tracking-[0.04em]",
  "font-serif font-normal",
  "font-sans italic font-light",
  "font-mono italic",
  "font-serif italic font-normal lowercase tracking-[-0.02em]", // FINAL (index 5)
];
const FINAL_INDEX = FONT_VARIANTS.length - 1;

function CyclingWord({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const [idx, setIdx] = useState(FINAL_INDEX);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!inView) return;
    setRunning(true);
    let cancelled = false;
    let count = 0;
    const TOTAL = 18; // total cycles → ~5s with progressive slowdown

    const tick = () => {
      if (cancelled) return;
      count += 1;

      if (count >= TOTAL) {
        setIdx(FINAL_INDEX);
        setRunning(false);
        return;
      }
      // Pick a non-final variant at random
      const next = Math.floor(Math.random() * FINAL_INDEX);
      setIdx(next);

      // Exponential slowdown: 40ms → ~700ms across the run
      const t = count / TOTAL;
      const delay = 40 + Math.pow(t, 1.8) * 700;
      window.setTimeout(tick, delay);
    };

    const start = window.setTimeout(tick, 250);
    return () => {
      cancelled = true;
      window.clearTimeout(start);
    };
  }, [inView]);

  return (
    <span ref={ref} className="inline-grid align-baseline">
      {/* Invisible width references — every variant stacked in the same
          grid cell. The cell auto-sizes to the widest one, locking layout. */}
      {FONT_VARIANTS.map((v, i) => (
        <span
          key={i}
          aria-hidden
          className={`${v} text-fg-soft invisible col-start-1 row-start-1`}
        >
          {children}
        </span>
      ))}
      {/* Visible cycling variant — overlaid on the reserved cell */}
      <span
        className={`${
          running ? "" : "transition-all duration-300"
        } ${FONT_VARIANTS[idx]} text-fg-soft col-start-1 row-start-1`}
      >
        {children}
      </span>
    </span>
  );
}

export default function Contact() {
  const dict = useDict();
  const upper = useUpper();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative section-divider py-24 md:py-40 px-6 lg:px-10 overflow-hidden"
    >
      <SpiderWeb containerRef={sectionRef} />

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 text-eyebrow mb-10 md:mb-14">
            <span className="inline-block w-8 h-px bg-muted" />
            {upper(dict.contact.eyebrow)}
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-sans font-bold uppercase leading-[0.92] tracking-[-0.04em] text-[clamp(2.75rem,10vw,8.5rem)]">
            {upper(dict.contact.titleLine1)}{" "}
            <CyclingWord>{dict.contact.titleItalic}</CyclingWord>
            {dict.contact.titleLine1End && (
              <> {upper(dict.contact.titleLine1End)}</>
            )}
            <br />
            {upper(dict.contact.titleLine2)}{" "}
            <span className="text-accent">{upper(dict.contact.titleAccent)}</span>{" "}
            {upper(dict.contact.titleLine2End)}
          </h2>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <Reveal>
            <p className="text-fg-soft text-base md:text-lg leading-relaxed max-w-2xl">
              {dict.contact.sub}
            </p>
          </Reveal>
        </div>

        {/* Inline contact form — primary CTA */}
        <Reveal delay={0.1} className="mt-14 md:mt-20">
          <div className="border-t border-line pt-10 md:pt-12">
            <h3 className="font-serif italic text-fg text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.1] mb-8 max-w-2xl">
              {dict.contact.form.title}
            </h3>
            <div className="max-w-2xl">
              <ContactForm />
            </div>
          </div>
        </Reveal>

        {/* Email — full-width primary card, oversized type because it's the conversion point */}
        <div className="mt-20 md:mt-28 border-t border-line pt-10">
          {dict.contact.cards[0] && (
            <a
              href={dict.contact.cards[0].href}
              className="group block py-6 md:py-8 border-b border-line"
            >
              <div className="flex items-baseline justify-between gap-6 flex-wrap">
                <div className="flex items-baseline gap-4 md:gap-6 flex-wrap">
                  <span className="text-eyebrow">
                    {upper(dict.contact.cards[0].label)}
                  </span>
                  <span className="font-serif italic text-fg leading-[0.92] text-[clamp(1.75rem,4.5vw,3.5rem)] tracking-[-0.02em] break-all">
                    {dict.contact.cards[0].value}
                  </span>
                </div>
                <span
                  aria-hidden
                  className="font-mono text-xs text-muted group-hover:text-accent transition-colors"
                >
                  ↗
                </span>
              </div>
            </a>
          )}

          {/* WhatsApp + Location — secondary, horizontal */}
          <div className="grid sm:grid-cols-2 gap-6 pt-8">
            {dict.contact.cards.slice(1).map((c) => (
              <ContactCard
                key={c.label}
                label={upper(c.label)}
                value={c.value}
                href={c.href}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-center justify-between gap-6">
      <div>
        <div className="text-eyebrow mb-2">{label}</div>
        <div className="text-xl md:text-2xl font-medium">{value}</div>
      </div>
      {href ? (
        <span
          aria-hidden
          className="font-mono text-xs text-muted group-hover:text-accent transition-colors"
        >
          ↗
        </span>
      ) : null}
    </div>
  );
  if (href) {
    return (
      <a href={href} className="block link-underline">
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}
