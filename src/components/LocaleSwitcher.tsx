"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "./DictProvider";
import { locales, type Locale } from "@/lib/dictionary";

/**
 * Segmented pill toggle — same visual language as ThemeToggle.
 * Active segment fills with --fg, inverted text. CSS-only state swap
 * (no framer-motion) so it ships with no layout-shift on hydration.
 */
export default function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname() || "/";

  return (
    <div
      role="tablist"
      aria-label="Language"
      className="inline-flex p-[3px] border border-line rounded-full"
      style={{
        background: "color-mix(in srgb, var(--bg-soft) 80%, transparent)",
      }}
    >
      {locales.map((l) => {
        const isActive = l === current;
        const next = pathname.replace(/^\/(en|tr)/, `/${l}`);
        return (
          <Link
            key={l}
            href={next as never}
            role="tab"
            aria-pressed={isActive}
            aria-selected={isActive}
            aria-label={`Switch language to ${labelFor(l)}`}
            className={`
              font-mono text-[0.62rem] tracking-[0.14em] uppercase
              px-2.5 py-1.5 rounded-full
              transition-[background-color,color,transform] duration-[250ms]
              active:scale-[0.94]
              ${
                isActive
                  ? "bg-fg text-bg"
                  : "text-muted hover:text-fg"
              }
            `}
          >
            {l}
          </Link>
        );
      })}
    </div>
  );
}

function labelFor(l: Locale): string {
  return l === "en" ? "English" : "Türkçe";
}
