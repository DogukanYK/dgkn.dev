"use client";

import { useEffect, useState } from "react";
import { useDict, useLocale, useUpper } from "./DictProvider";

export default function Footer() {
  const dict = useDict();
  const locale = useLocale();
  const upper = useUpper();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const fmt = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
        timeZone: "Europe/Istanbul",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setTime(fmt.format(new Date()) + " IST");
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [locale]);

  return (
    <footer className="relative section-divider px-6 lg:px-10 pt-20 md:pt-28 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 mb-16 md:mb-24">
          <div className="md:col-span-7">
            <div className="text-eyebrow mb-4">{upper(dict.footer.indexHeading)}</div>
            <ul className="grid grid-cols-2 gap-y-2 max-w-md">
              {dict.footer.indexLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-underline text-fg-soft hover:text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
            <div className="text-eyebrow mb-4">
              {upper(dict.footer.elsewhereHeading)}
            </div>
            <ul className="grid grid-cols-2 gap-y-2">
              {dict.footer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-fg-soft hover:text-fg flex items-center gap-2"
                  >
                    {s.label}
                    <span aria-hidden className="text-muted">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

<div className="mt-16 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4 text-eyebrow">
          <div>
            © {new Date().getFullYear()} — {upper(dict.footer.copyright)}
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block w-1.5 h-1.5 rounded-full bg-accent"
              />
              {time || "—— IST"}
            </span>
            <span className="hidden sm:inline">{upper(dict.footer.builtWith)}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
