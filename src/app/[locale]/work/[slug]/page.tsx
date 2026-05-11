import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import Footer from "@/components/Footer";
import { getDict, isLocale, locales } from "@/lib/dictionary";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  // Build slug list from EN dict — slugs are stable across locales.
  const slugs = getDict("en").work.projects.map((p) => p.slug);
  return locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDict(locale);
  const project = dict.work.projects.find((p) => p.slug === slug);
  if (!project) return {};

  const title = `${project.title} — ${project.client}`;
  const url = `${SITE_URL}/${locale}/work/${slug}`;
  const languages = Object.fromEntries(
    locales.map((l) => [l, `${SITE_URL}/${l}/work/${slug}`]),
  );

  return {
    title: { absolute: title },
    description: project.summary,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": `${SITE_URL}/en/work/${slug}` },
    },
    openGraph: {
      title,
      description: project.summary,
      url,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDict(locale);
  const projectIndex = dict.work.projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  return (
    <>
      <main className="relative">
        <CaseStudy slug={slug} />
      </main>
      <Footer />
    </>
  );
}
