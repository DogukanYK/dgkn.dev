"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "./DictProvider";
import { locales, type Locale } from "@/lib/dictionary";

export default function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname() || "/";

  return (
    <div className="inline-flex items-center gap-1 font-mono text-[0.7rem] tracking-[0.18em] uppercase text-muted">
      {locales.map((l, i) => {
        const isActive = l === current;
        const next = pathname.replace(/^\/(en|tr)/, `/${l}`);
        return (
          <span key={l} className="inline-flex items-center">
            {i > 0 && <span className="px-1.5 opacity-50">/</span>}
            {isActive ? (
              <span className="text-fg">{l}</span>
            ) : (
              <Link
                href={next as never}
                className="hover:text-fg transition-colors"
                aria-label={`Switch language to ${labelFor(l)}`}
              >
                {l}
              </Link>
            )}
          </span>
        );
      })}
    </div>
  );
}

function labelFor(l: Locale): string {
  return l === "en" ? "English" : "Türkçe";
}
