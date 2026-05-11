"use client";

import { useDict, useUpper } from "./DictProvider";

function Star({ accent }: { accent?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      className={`shrink-0 rotate-12 ${accent ? "text-bg" : "text-bg/70"}`}
      aria-hidden
    >
      <path
        d="M12 0 L14 9.5 L24 12 L14 14.5 L12 24 L10 14.5 L0 12 L10 9.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Mix display and editorial accents into the ticker so it's not a wall of bold caps.
const editorialBeats = [
  "& brand work",
  "// every brief",
];

export default function Marquee() {
  const dict = useDict();
  const upper = useUpper();
  // Pre-uppercase dict items via locale-aware helper; editorial beats stay
  // mixed-case (italic styling overrides anyway).
  const items = [
    ...dict.marquee.map((s) => ({ text: upper(s), editorial: false })),
    ...editorialBeats.map((s) => ({ text: s, editorial: true })),
  ];
  // Duplicate so the marquee loop has no visible seam
  const row = [...items, ...items];

  return (
    <section
      aria-label="services ticker"
      className="relative bg-accent text-bg py-6 md:py-8 overflow-hidden border-y border-bg/20"
    >
      <div className="marquee-track gap-10 md:gap-14 items-center">
        {row.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-10 md:gap-14 whitespace-nowrap ${
              item.editorial
                ? "font-serif italic text-3xl md:text-5xl tracking-[-0.02em]"
                : "font-sans font-bold uppercase text-3xl md:text-5xl tracking-[-0.02em]"
            }`}
          >
            <span>{item.text}</span>
            <Star accent={i % 4 === 0} />
          </div>
        ))}
      </div>
    </section>
  );
}
