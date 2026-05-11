"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useLocale } from "./DictProvider";
import { locales, type Locale } from "@/lib/dictionary";

export default function LocaleSwitcher() {
  const current = useLocale();
  const pathname = usePathname() || "/";

  return (
    <div
      role="group"
      aria-label="Language"
      className="relative inline-flex items-center bg-bg-soft border border-line rounded-full p-1 font-mono text-[0.65rem] tracking-[0.16em] uppercase"
    >
      {locales.map((l) => {
        const isActive = l === current;
        const next = pathname.replace(/^\/(en|tr)/, `/${l}`);
        return (
          <Link
            key={l}
            href={next as never}
            aria-current={isActive ? "true" : undefined}
            aria-label={`Switch language to ${labelFor(l)}`}
            className="relative inline-flex items-center justify-center w-9 h-7 transition-colors"
          >
            {isActive && (
              <motion.span
                layoutId="locale-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-full bg-fg"
              />
            )}
            <span
              className={`relative z-10 ${
                isActive ? "text-bg" : "text-muted hover:text-fg-soft"
              }`}
            >
              {l}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

function labelFor(l: Locale): string {
  return l === "en" ? "English" : "Türkçe";
}
