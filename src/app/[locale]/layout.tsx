import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DictProvider } from "@/components/DictProvider";
import Nav from "@/components/Nav";
import { StructuredData } from "@/components/StructuredData";
import { getDict, isLocale, locales, type Locale } from "@/lib/dictionary";
import { SITE_URL } from "@/lib/site";

const META_BY_LOCALE: Record<
  Locale,
  { title: string; description: string; ogTitle: string; ogDesc: string }
> = {
  en: {
    title: "Doğukan Yalçınkaya — Software Developer & Web Design",
    description:
      "Independent software developer based in Istanbul. End-to-end full-stack web, e-commerce (Trendyol/Hepsiburada/Shopify), internal tools, and AI/automation. 650K+ votes processed for Kadir Has Media ALL Awards.",
    ogTitle: "Doğukan Yalçınkaya — Software Developer & Web Design",
    ogDesc:
      "Independent software developer in Istanbul. Web, e-commerce, internal tools & AI — end-to-end, production-grade.",
  },
  tr: {
    title: "Doğukan Yalçınkaya — Yazılım Geliştirici & Web Tasarım",
    description:
      "İstanbul merkezli bağımsız yazılım geliştirici. Uçtan uca tam yığın web geliştirme, e-ticaret (Trendyol/Hepsiburada/Shopify), dahili araçlar ve yapay zeka / otomasyon. Kadir Has Media ALL Ödülleri için 650K+ oy işlendi.",
    ogTitle: "Doğukan Yalçınkaya — Yazılım Geliştirici & Web Tasarım",
    ogDesc:
      "İstanbul merkezli bağımsız yazılım geliştirici. Web, e-ticaret, dahili araçlar ve yapay zeka — uçtan uca, production seviyesinde.",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = META_BY_LOCALE[locale];

  const languages = Object.fromEntries(
    locales.map((l) => [l, `${SITE_URL}/${l}`]),
  );

  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: { ...languages, "x-default": `${SITE_URL}/en` },
    },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDesc,
      url: `${SITE_URL}/${locale}`,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.ogDesc,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDict(locale);

  return (
    <DictProvider dict={dict} locale={locale}>
      <StructuredData locale={locale} />
      <Nav />
      {children}
    </DictProvider>
  );
}
