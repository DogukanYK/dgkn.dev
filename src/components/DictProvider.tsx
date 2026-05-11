"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import type { Dict, Locale } from "@/lib/dictionary";

type Ctx = { dict: Dict; locale: Locale };
const DictContext = createContext<Ctx | null>(null);

export function DictProvider({
  dict,
  locale,
  children,
}: {
  dict: Dict;
  locale: Locale;
  children: ReactNode;
}) {
  // Keep <html lang> in sync with the active locale on the client.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <DictContext.Provider value={{ dict, locale }}>
      {children}
    </DictContext.Provider>
  );
}

export function useDict(): Dict {
  const ctx = useContext(DictContext);
  if (!ctx) throw new Error("useDict must be used inside DictProvider");
  return ctx.dict;
}

export function useLocale(): Locale {
  const ctx = useContext(DictContext);
  if (!ctx) throw new Error("useLocale must be used inside DictProvider");
  return ctx.locale;
}

// Locale-aware uppercase: avoids browser-quirky CSS text-transform
// (which can apply Turkish dotted-I rules to English text on some devices).
// Use this for any visible-uppercase string sourced from the dictionary.
export function useUpper(): (s: string) => string {
  const ctx = useContext(DictContext);
  if (!ctx) throw new Error("useUpper must be used inside DictProvider");
  const tag = ctx.locale === "tr" ? "tr-TR" : "en-US";
  return useMemo(() => (s: string) => s.toLocaleUpperCase(tag), [tag]);
}
