"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useDict, useLocale } from "./DictProvider";
import LocaleSwitcher from "./LocaleSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const dict = useDict();
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-[opacity,transform,background-color,border-color] duration-500 ${
        scrolled
          ? "bg-bg/95 border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-16">
        <Link
          href={`/${locale}#top` as never}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]"
        >
          <span
            aria-hidden="true"
            className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"
          />
          <span>Doğukan Y.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {dict.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-fg-soft hover:text-fg transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* top-tools cluster — tight spacing so the three pills read as a unit */}
        <div className="hidden md:inline-flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-[0.45rem] rounded-full bg-fg text-bg text-sm font-medium hover:bg-accent transition-colors active:scale-[0.97]"
          >
            {dict.nav.cta}
            <span aria-hidden>→</span>
          </a>
        </div>

        <button
          aria-label={dict.nav.menuLabel}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`w-6 h-px bg-fg transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`}
          />
          <span
            className={`w-6 h-px bg-fg transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`w-6 h-px bg-fg transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* mobile drawer */}
      <motion.div
        id="mobile-menu"
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="md:hidden overflow-hidden border-t border-line bg-bg"
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {dict.nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-2xl font-display italic"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-line flex items-center justify-between">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
