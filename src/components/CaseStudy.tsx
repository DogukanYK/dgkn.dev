"use client";

import Link from "next/link";
import Reveal from "./ui/Reveal";
import { useDict, useLocale, useUpper } from "./DictProvider";

export default function CaseStudy({ slug }: { slug: string }) {
  const dict = useDict();
  const locale = useLocale();
  const upper = useUpper();
  const labels = dict.work.caseStudy;

  const projects = dict.work.projects;
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const isExternal = p.href?.startsWith("http");

  return (
    <article className="relative">
      {/* Top bar — back link */}
      <div className="px-6 lg:px-10 pt-28 md:pt-32 pb-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href={`/${locale}#work` as never}
            className="text-eyebrow link-underline text-fg-soft hover:text-fg"
          >
            {labels.back}
          </Link>
        </div>
      </div>

      {/* Hero strip */}
      <header className="px-6 lg:px-10 pt-6 md:pt-12 pb-16 md:pb-24 border-b border-line">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="flex items-center gap-3 text-eyebrow mb-8">
              <span className="inline-block w-8 h-px bg-muted" />
              {upper(p.client)}
              <span aria-hidden>·</span>
              {upper(p.year)}
            </div>
          </Reveal>

          <Reveal>
            <h1 className="font-sans font-bold uppercase leading-[0.95] md:leading-[0.92] tracking-[-0.04em] text-[clamp(2.5rem,9vw,7rem)] mb-10 md:mb-14">
              {upper(p.title)}
            </h1>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="font-serif italic text-fg-soft text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.01em] max-w-4xl mb-8 md:mb-10">
              {p.summary}
            </p>
          </Reveal>

          {p.href && (
            <Reveal delay={0.1}>
              <a
                href={p.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-3 rounded-full bg-fg text-bg px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
              >
                {dict.work.visitLive} <span aria-hidden>↗</span>
              </a>
            </Reveal>
          )}
        </div>
      </header>

      {/* Sections */}
      <div className="px-6 lg:px-10 py-20 md:py-32">
        <div className="max-w-7xl mx-auto space-y-24 md:space-y-36">
          <Section
            label={upper(labels.sectionProblem)}
            number="01"
            body={p.problem}
          />
          <Section
            label={upper(labels.sectionApproach)}
            number="02"
            body={p.approach}
          />

          {/* Outcome — body + metrics grid */}
          <section className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-3">
              <div className="text-eyebrow flex items-center gap-3">
                <span className="font-display not-italic text-fg text-3xl leading-none">
                  03
                </span>
                <span className="w-8 h-px bg-muted" />
                <span>{upper(labels.sectionOutcome)}</span>
              </div>
            </Reveal>
            <div className="lg:col-span-9 space-y-12">
              <Reveal delay={0.05}>
                <p className="text-fg text-lg md:text-xl leading-relaxed max-w-3xl">
                  {p.outcome}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 border-y border-line py-10 md:py-12">
                  {p.outcomeMetrics.map((m) => (
                    <div key={m.label} className="min-w-0">
                      <div className="font-display text-fg leading-[0.95] text-[clamp(2rem,5vw,4rem)] tracking-[-0.03em]">
                        {m.value}
                      </div>
                      <div className="mt-2 text-eyebrow">{upper(m.label)}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </section>

          {/* Tech stack */}
          <section className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-3">
              <div className="text-eyebrow flex items-center gap-3">
                <span className="font-display not-italic text-fg text-3xl leading-none">
                  04
                </span>
                <span className="w-8 h-px bg-muted" />
                <span>{upper(labels.sectionStack)}</span>
              </div>
            </Reveal>
            <Reveal delay={0.05} className="lg:col-span-9">
              <div className="flex flex-wrap gap-2.5">
                {p.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs md:text-sm tracking-[0.04em] border border-line rounded-full px-4 py-2 text-fg-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </section>
        </div>
      </div>

      {/* Next project + back to all */}
      <nav
        aria-label="case-study-nav"
        className="border-t border-line px-6 lg:px-10 py-16 md:py-20"
      >
        <div className="max-w-7xl mx-auto flex items-end justify-between gap-6 flex-wrap">
          <Link
            href={`/${locale}#work` as never}
            className="text-eyebrow link-underline text-fg-soft hover:text-fg"
          >
            {labels.back}
          </Link>
          <Link
            href={`/${locale}/work/${next.slug}` as never}
            className="group flex items-baseline gap-3"
          >
            <span className="text-eyebrow text-muted">{upper(labels.nextLabel)}</span>
            <span className="font-serif italic text-fg text-[clamp(1.5rem,3vw,2.5rem)] leading-[1] group-hover:text-accent transition-colors">
              {next.title}
            </span>
            <span aria-hidden className="text-fg group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>
      </nav>
    </article>
  );
}

function Section({
  label,
  number,
  body,
}: {
  label: string;
  number: string;
  body: string;
}) {
  return (
    <section className="grid lg:grid-cols-12 gap-10 lg:gap-16">
      <Reveal className="lg:col-span-3">
        <div className="text-eyebrow flex items-center gap-3">
          <span className="font-display not-italic text-fg text-3xl leading-none">
            {number}
          </span>
          <span className="w-8 h-px bg-muted" />
          <span>{label}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05} className="lg:col-span-9">
        <p className="text-fg text-lg md:text-xl leading-relaxed max-w-3xl">
          {body}
        </p>
      </Reveal>
    </section>
  );
}
