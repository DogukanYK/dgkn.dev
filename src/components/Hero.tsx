"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import MagneticButton from "./ui/MagneticButton";
import NowPanel from "./NowPanel";
import { useDict, useUpper } from "./DictProvider";

const word = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: {
      duration: 1.0,
      delay: 0.08 + i * 0.07,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  }),
};

/**
 * Wrapper that masks slide-up entrance with overflow-hidden,
 * then opens to overflow:visible AFTER the animation finishes —
 * so descenders (g, y, j) and Turkish diacritics (İ, Ş, ÜçÖ) aren't clipped.
 *
 * Padding stays constant across both states so the wrapper height never
 * changes — otherwise the whole page would shift up when the animation
 * completes and the padding was removed.
 */
function HeroLine({
  custom,
  className = "",
  children,
}: {
  custom: number;
  className?: string;
  children: ReactNode;
}) {
  const [revealed, setRevealed] = useState(false);
  return (
    <span
      className={`block pt-[0.18em] pb-[0.18em] ${
        revealed ? "" : "overflow-hidden"
      }`}
    >
      <motion.span
        variants={word}
        custom={custom}
        initial="hidden"
        animate="show"
        onAnimationComplete={() => setRevealed(true)}
        className={className}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const dict = useDict();
  const upper = useUpper();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 200]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.7],
    [1, reduced ? 1 : 0],
  );

  return (
    <section
      id="top"
      ref={ref}
      className="relative md:min-h-[100svh] flex flex-col overflow-hidden"
    >

      <div className="relative z-10 pt-28 md:pt-36 px-6 lg:px-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center gap-3 text-eyebrow"
        >
          <span className="inline-block w-8 h-px bg-muted" />
          {upper(dict.hero.eyebrow)} {new Date().getFullYear()}
        </motion.div>
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 px-6 lg:px-10 max-w-7xl mx-auto w-full mt-10 md:mt-16"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* LEFT — headline + sub + CTAs + trust */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10">
            <h1 className="font-sans font-bold uppercase leading-[0.98] md:leading-[0.95] tracking-[-0.04em] text-[clamp(2.25rem,7.5vw,6rem)]">
              <HeroLine custom={0} className="inline-block">
                {upper(dict.hero.line1)}
              </HeroLine>
              <HeroLine
                custom={1}
                className="inline-block font-serif italic font-normal lowercase tracking-normal text-fg-soft"
              >
                {dict.hero.line2}
              </HeroLine>
              <HeroLine custom={2} className="inline-flex items-baseline">
                {upper(dict.hero.line3End)}
                <span className="text-accent">.</span>
              </HeroLine>
            </h1>

            <p className="text-fg-soft text-base md:text-lg leading-relaxed max-w-md">
              {dict.hero.sub}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="space-y-5"
            >
              {/* CTAs */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                <MagneticButton
                  href="#work"
                  className="group inline-flex items-center justify-center sm:justify-start gap-3 rounded-full bg-fg text-bg px-6 py-4 text-sm font-medium hover:bg-accent transition-colors"
                >
                  {dict.hero.ctaPrimary}
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </MagneticButton>
                <MagneticButton
                  href="#contact"
                  className="inline-flex items-center justify-center sm:justify-start gap-3 rounded-full border border-line text-fg px-6 py-4 text-sm font-medium hover:border-fg transition-colors"
                >
                  {dict.hero.ctaSecondary}
                </MagneticButton>
              </div>

              {/* Trust line */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1.5 sm:gap-x-4 text-eyebrow max-w-full sm:max-w-md">
                {dict.about.stats.slice(0, 3).map((s, i, arr) => (
                  <span
                    key={s.label}
                    className={`flex items-center gap-1.5 ${
                      i === 2 ? "hidden md:flex" : "flex"
                    }`}
                  >
                    <span className="text-fg font-medium normal-case tracking-normal">
                      {s.n}
                    </span>
                    <span>{upper(s.label)}</span>
                    {i < arr.length - 1 && (
                      <span aria-hidden className="hidden sm:inline ml-3 text-muted">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — live activity panel (Claude Design integration) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-md lg:ml-auto lg:max-w-[440px]">
              <NowPanel />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="relative z-10 mt-10 md:mt-auto pt-6 md:pt-16 pb-6 px-6 lg:px-10 w-full border-t border-line md:border-t-0"
      >
        <div className="max-w-7xl mx-auto flex items-center md:items-end justify-between gap-6 text-eyebrow">
          <div className="flex items-center gap-3">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 live-beacon" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {upper(dict.hero.availability)}
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-muted">{upper(dict.hero.scroll)}</span>
            <span aria-hidden>↓</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
