"use client";

import type { ComponentType, ReactNode } from "react";
import { Fragment } from "react";
import Link from "next/link";
import Reveal from "./ui/Reveal";
import { useDict, useLocale, useUpper } from "./DictProvider";
import type { Dict } from "@/lib/dictionary";

type Project = Dict["work"]["projects"][number];

const mockups: ComponentType[] = [KhasMockup, MinervaMockup, ArikoyMockup];

const wallpapers = [
  // macOS Sonoma — sunset
  "linear-gradient(180deg, #1e2a78 0%, #4d3a8c 28%, #8a4a8e 50%, #d36868 72%, #f5b860 100%)",
  // Windows 11 Bloom
  "radial-gradient(ellipse 80% 75% at 50% 50%, #6ab9e0 0%, #2a7eb3 28%, #1a4470 58%, #0c1f3d 92%)",
  // iOS — warm sunset drop
  "radial-gradient(ellipse at 30% 40%, #f9b248 0%, #e85a4f 28%, #b6376a 58%, #4a1f5e 95%)",
];

const featherMask =
  "radial-gradient(ellipse 95% 90% at center, black 38%, transparent 100%)";

export default function Work() {
  const dict = useDict();
  const upper = useUpper();
  const locale = useLocale();
  const projects = dict.work.projects;

  return (
    <section id="work" className="relative section-divider">
      {/* Section header — shared across breakpoints */}
      <div className="px-6 lg:px-10 pt-24 md:pt-32 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <Reveal>
                <div className="flex items-center gap-3 text-eyebrow mb-6">
                  <span className="inline-block w-8 h-px bg-muted" />
                  {upper(dict.work.eyebrow)}
                </div>
              </Reveal>
              <Reveal>
                <h2 className="font-sans font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[clamp(2.5rem,7vw,5.5rem)]">
                  {upper(dict.work.titleLine1)}
                  <br />
                  <span className="font-serif italic font-normal lowercase text-fg-soft">
                    {dict.work.titleItalic}
                  </span>{" "}
                  {upper(dict.work.titleEnd)}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <a
                href="#contact"
                className="link-underline text-fg-soft text-sm flex items-center gap-2"
              >
                {dict.work.cta} <span aria-hidden>→</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>

      {/* DESKTOP — full-viewport sequential frames, one project per scroll moment */}
      <div className="hidden md:block">
        {projects.map((p, i) => (
          <ProjectFrame
            key={p.title}
            project={p}
            index={i}
            visitLive={dict.work.visitLive}
            caseStudyCta={dict.work.caseStudy.cta}
            locale={locale}
          />
        ))}
      </div>

      {/* MOBILE — compact stack (each card already feels like a frame on phone) */}
      <div className="md:hidden px-6 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 gap-12">
          {projects.map((p, i) => (
            <MobileCard
              key={p.title}
              project={p}
              index={i}
              visitLive={dict.work.visitLive}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────
   DESKTOP — one project, full viewport, alternating layout
   ───────────────────────────────────────────────────────── */
function ProjectFrame({
  project,
  index,
  visitLive,
  caseStudyCta,
  locale,
}: {
  project: Project;
  index: number;
  visitLive: string;
  caseStudyCta: string;
  locale: string;
}) {
  const upper = useUpper();
  const reverse = index % 2 === 1;
  const Mockup = mockups[index % mockups.length];
  const wallpaper = wallpapers[index % wallpapers.length];
  const number = String(index + 1).padStart(2, "0");
  const isExternal = project.href?.startsWith("http");
  const detailHref = `/${locale}/work/${project.slug}`;

  return (
    <article className="min-h-screen flex items-center border-t border-line px-6 lg:px-12 py-20">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Copy column */}
        <div
          className={`lg:col-span-5 space-y-7 ${
            reverse ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8"
          }`}
        >
          <div className="flex items-center gap-4 text-eyebrow">
            <span className="font-display text-fg text-3xl leading-none not-italic">
              {number}
            </span>
            <span className="w-8 h-px bg-muted" />
            <span>{upper(project.client)}</span>
            <span aria-hidden>·</span>
            <span>{upper(project.year)}</span>
          </div>

          <h3 className="font-serif italic font-normal lowercase tracking-[-0.02em] leading-[0.95] text-[clamp(3rem,7vw,6rem)] text-fg">
            {project.title}
          </h3>

          <p className="text-fg-soft text-lg md:text-xl leading-relaxed max-w-md">
            {project.tagline}
          </p>

          <div className="border-t border-line pt-6 grid grid-cols-3 gap-4 max-w-md">
            {project.highlights.map((h) => (
              <div key={h.label}>
                <div className="font-display not-italic text-2xl md:text-3xl text-fg leading-none">
                  {h.value}
                </div>
                <div className="text-eyebrow mt-2">{upper(h.label)}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href={detailHref as never}
              className="inline-flex items-center gap-2 rounded-full bg-fg text-bg px-5 py-2.5 text-sm font-medium hover:bg-accent transition-colors"
            >
              {caseStudyCta} <span aria-hidden>→</span>
            </Link>
            {project.href ? (
              <a
                href={project.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 link-underline text-fg-soft text-sm"
              >
                {visitLive} <span aria-hidden>↗</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Visual column — wallpaper + mockup, clickable to detail */}
        <Link
          href={detailHref as never}
          className={`lg:col-span-7 ${
            reverse ? "lg:order-1" : "lg:order-2"
          } group block`}
          aria-label={`${project.title} — ${caseStudyCta}`}
        >
          <div className="relative aspect-[16/11] rounded-2xl overflow-hidden p-6 lg:p-8 bg-card">
            <div
              aria-hidden
              className="absolute inset-0 transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.04] group-hover:saturate-125"
              style={{
                background: wallpaper,
                maskImage: featherMask,
                WebkitMaskImage: featherMask,
              }}
            />
            <div className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:-translate-y-2">
              <Mockup />
            </div>
          </div>
        </Link>
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────
   MOBILE — current compact card, simplified copy
   ───────────────────────────────────────────────────────── */
function MobileCard({
  project,
  index,
  visitLive,
  locale,
}: {
  project: Project;
  index: number;
  visitLive: string;
  locale: string;
}) {
  const upper = useUpper();
  const Mockup = mockups[index % mockups.length];
  const wallpaper = wallpapers[index % wallpapers.length];
  const detailHref = `/${locale}/work/${project.slug}`;

  return (
    <Link
      href={detailHref as never}
      className="group block surface-card overflow-hidden"
    >
      <div className="relative aspect-[16/11] overflow-hidden p-5 bg-card">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: wallpaper,
            maskImage: featherMask,
            WebkitMaskImage: featherMask,
          }}
        />
        <div className="relative z-10 w-full h-full">
          <Mockup />
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between text-eyebrow mb-3">
          <span>{upper(project.client)}</span>
          <span>{upper(project.year)}</span>
        </div>
        <h3 className="font-serif italic font-normal lowercase text-[clamp(1.75rem,6vw,2.5rem)] leading-[0.95] tracking-[-0.02em] text-fg">
          {project.title}
        </h3>
        <p className="mt-3 text-fg-soft text-sm leading-relaxed">
          {project.tagline}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
          {project.highlights.map((h) => (
            <div key={h.label}>
              <div className="font-display not-italic text-lg text-fg leading-none">
                {h.value}
              </div>
              <div className="text-eyebrow mt-1.5">{upper(h.label)}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-eyebrow flex items-center gap-2 group-hover:text-accent transition-colors">
          {upper(visitLive)} <span aria-hidden>→</span>
        </div>
      </div>
    </Link>
  );
}

/* ─────────────────────────────────────────────────────────
   BrowserFrame + 3 mockup contents (unchanged)
   ───────────────────────────────────────────────────────── */
function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  return (
    <div
      className="mockup-scope relative w-full h-full rounded-xl overflow-hidden flex flex-col"
      style={{
        background:
          "color-mix(in srgb, var(--mockup-bg-soft) 65%, transparent)",
        backdropFilter: "blur(14px) saturate(135%)",
        WebkitBackdropFilter: "blur(14px) saturate(135%)",
        border:
          "1px solid color-mix(in srgb, var(--mockup-fg) 18%, transparent)",
        boxShadow: [
          "inset 0 1px 0 0 rgba(255,255,255,0.25)",
          "inset 0 0 0 1px rgba(255,255,255,0.06)",
          "0 30px 60px -25px var(--shadow-mockup)",
          "0 8px 24px -8px var(--shadow-mockup)",
        ].join(", "),
      }}
    >
      <div
        className="flex items-center gap-3 px-3 py-2 shrink-0"
        style={{
          background:
            "color-mix(in srgb, var(--mockup-bg-soft) 35%, transparent)",
          borderBottom:
            "1px solid color-mix(in srgb, var(--mockup-fg) 12%, transparent)",
        }}
      >
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-line" />
          <span className="w-2.5 h-2.5 rounded-full bg-line" />
          <span className="w-2.5 h-2.5 rounded-full bg-line" />
        </div>
        <div className="flex-1 flex justify-center">
          <div
            className="text-[9px] md:text-[10px] font-mono text-muted px-3 py-0.5 rounded-full truncate max-w-[70%]"
            style={{
              background:
                "color-mix(in srgb, var(--mockup-bg) 50%, transparent)",
              border:
                "1px solid color-mix(in srgb, var(--mockup-fg) 10%, transparent)",
            }}
          >
            {url}
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-hidden p-3 md:p-5 min-h-0">
        {children}
      </div>
    </div>
  );
}

function KhasMockup() {
  const rows = [
    { n: "01", v: 87 },
    { n: "02", v: 64 },
    { n: "03", v: 41 },
  ];
  return (
    <BrowserFrame url="mediaall.khas.edu.tr">
      <div className="flex flex-col h-full">
        <div className="text-[9px] md:text-[10px] font-mono text-accent tracking-[0.2em] mb-2">
          MEDIA ALL · 2025
        </div>
        <h3 className="font-serif italic text-xl md:text-3xl leading-[0.95] text-fg mb-3">
          Best Web Series
        </h3>
        <div className="space-y-1.5 md:space-y-2 flex-1">
          {rows.map((row) => (
            <div
              key={row.n}
              className="flex items-center gap-2 text-[9px] md:text-[10px] font-mono"
            >
              <span className="text-muted w-4">{row.n}</span>
              <div
                className="flex-1 h-1.5 rounded-full overflow-hidden"
                style={{
                  background:
                    "color-mix(in srgb, var(--mockup-fg) 12%, transparent)",
                }}
              >
                <div
                  className="h-full bg-accent"
                  style={{ width: `${row.v}%` }}
                />
              </div>
              <span className="text-fg-soft w-8 text-right">{row.v}%</span>
            </div>
          ))}
        </div>
        <div
          className="flex justify-between text-[8px] md:text-[9px] font-mono text-muted mt-3 pt-2"
          style={{
            borderTop:
              "1px solid color-mix(in srgb, var(--mockup-fg) 10%, transparent)",
          }}
        >
          <span>650K+ VOTES</span>
          <span>20 CATEGORIES</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function MinervaMockup() {
  const rows = [
    { sku: "SRN-014", qty: "248", st: "OK", color: "text-accent" },
    { sku: "EVN-007", qty: "12", st: "LOW", color: "text-warm" },
    { sku: "MNV-021", qty: "0", st: "OUT", color: "text-muted" },
    { sku: "SRN-019", qty: "82", st: "OK", color: "text-accent" },
  ];
  return (
    <BrowserFrame url="minerva108.local / ims">
      <div className="flex h-full gap-3 md:gap-4">
        <div className="w-8 md:w-10 flex flex-col gap-1.5 shrink-0 pt-1">
          <div className="h-1.5 bg-fg/60 rounded-full" />
          <div className="h-1.5 bg-line rounded-full" />
          <div className="h-1.5 bg-line rounded-full" />
          <div className="h-1.5 bg-line rounded-full w-3/4" />
          <div className="h-1.5 bg-line rounded-full w-1/2" />
        </div>
        <div className="flex-1 flex flex-col gap-2 min-w-0">
          <div className="flex items-center justify-between text-[8px] md:text-[9px] font-mono text-muted tracking-[0.2em]">
            <span>INVENTORY · ALL</span>
            <span className="text-accent">● LIVE</span>
          </div>
          <div className="grid grid-cols-[1fr_auto_auto] gap-x-2 md:gap-x-3 gap-y-1.5 text-[9px] md:text-[10px] font-mono">
            {rows.map((r, i) => (
              <Fragment key={i}>
                <div className="text-fg-soft">{r.sku}</div>
                <div className="text-muted text-right">{r.qty}</div>
                <div className={`${r.color} text-right`}>● {r.st}</div>
              </Fragment>
            ))}
          </div>
          <div
            className="mt-auto flex justify-between text-[8px] md:text-[9px] font-mono text-muted pt-2"
            style={{
              borderTop:
                "1px solid color-mix(in srgb, var(--mockup-fg) 10%, transparent)",
            }}
          >
            <span>3 BRANDS</span>
            <span>50+ SKUs</span>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ArikoyMockup() {
  return (
    <BrowserFrame url="arikoy-sitesi.com">
      <div className="flex flex-col h-full">
        <div className="flex justify-between text-[8px] md:text-[9px] font-mono text-muted mb-3 md:mb-4">
          <span className="tracking-[0.18em]">ARIKÖY</span>
          <span>EN · TR</span>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <div className="text-[9px] md:text-[10px] font-mono text-warm tracking-[0.22em] mb-1">
            EST · 1990
          </div>
          <div className="font-serif italic text-2xl md:text-4xl leading-[0.9] text-fg lowercase">
            Arıköy
          </div>
          <div className="font-sans text-[10px] md:text-xs text-fg-soft mt-1 md:mt-1.5">
            Uskumruköy Konutları
          </div>
        </div>
        <div className="flex gap-1.5 md:gap-2 mt-2 md:mt-3 flex-wrap">
          {["DUYURULAR", "SHUTTLE", "YÖNETİM"].map((t) => (
            <span
              key={t}
              className="text-[7px] md:text-[8px] font-mono text-muted rounded-full px-1.5 md:px-2 py-0.5"
              style={{
                border:
                  "1px solid color-mix(in srgb, var(--mockup-fg) 18%, transparent)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}
