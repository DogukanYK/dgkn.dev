import { getDict, type Locale } from "@/lib/dictionary";
import { SITE_URL } from "@/lib/site";

export function StructuredData({ locale }: { locale: Locale }) {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const serviceId = `${SITE_URL}/#service`;
  const faqId = `${SITE_URL}/${locale}#faq`;
  const faqItems = getDict(locale).faq.items;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      // ── Person (the brand owner) ───────────────────────────────
      {
        "@type": "Person",
        "@id": personId,
        name: "Doğukan Yalçınkaya",
        alternateName: "Dogukan Yalcinkaya",
        jobTitle: "Software Developer",
        description:
          "Independent software developer based in Istanbul. Full-stack web, e-commerce, internal tools, and AI / automation. Built the Kadir Has Media ALL Awards platform (650K+ votes processed).",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        email: "mailto:dogukan@dgkn.dev",
        telephone: "+905470520047",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Istanbul",
          addressRegion: "Sarıyer",
          addressCountry: "TR",
        },
        nationality: { "@type": "Country", name: "Turkey" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Marmara University",
          sameAs: "https://www.marmara.edu.tr/",
        },
        knowsAbout: [
          "Software Development",
          "Full-Stack Web Development",
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "Tailwind CSS",
          "E-commerce Development",
          "Trendyol",
          "Hepsiburada",
          "Shopify",
          "AI Integration",
          "LLM-powered features",
          "Web Scraping",
          "Inventory Management Systems",
          "Performance Optimization",
        ],
        knowsLanguage: [
          { "@type": "Language", name: "Turkish", alternateName: "tr" },
          { "@type": "Language", name: "English", alternateName: "en" },
          { "@type": "Language", name: "German", alternateName: "de" },
        ],
        sameAs: [
          "https://github.com/DogukanYK",
          "https://www.linkedin.com/in/doğukan-yalçinkaya-2b1708213",
        ],
        worksFor: {
          "@type": "Organization",
          name: "Minerva108 Cosmetics",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Sales",
          email: "dogukan@dgkn.dev",
          telephone: "+905470520047",
          areaServed: ["TR", "Worldwide"],
          availableLanguage: ["English", "Turkish"],
        },
      },

      // ── WebSite ─────────────────────────────────────────────────
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Doğukan Yalçınkaya",
        url: SITE_URL,
        inLanguage: ["en", "tr"],
        author: { "@id": personId },
        publisher: { "@id": personId },
      },

      // ── ProfessionalService (the offering) ──────────────────────
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: "Doğukan Yalçınkaya — Software Development & Web Design",
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        priceRange: "$$",
        provider: { "@id": personId },
        founder: { "@id": personId },
        areaServed: [
          { "@type": "Country", name: "Turkey" },
          { "@type": "Place", name: "Worldwide (remote)" },
        ],
        serviceType: [
          "Web Design",
          "Full-Stack Web Development",
          "E-commerce Development",
          "Internal Tools / Inventory Management",
          "AI Integration & Automation",
          "Performance Optimization",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Istanbul",
          addressCountry: "TR",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Customer Service",
          email: "dogukan@dgkn.dev",
          telephone: "+905470520047",
          availableLanguage: ["English", "Turkish"],
        },
        sameAs: [
          "https://github.com/DogukanYK",
          "https://www.linkedin.com/in/doğukan-yalçinkaya-2b1708213",
        ],
      },

      // ── Featured Projects (CreativeWork) ────────────────────────
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/#project-mediaall`,
        name: "Media ALL Awards — Kadir Has University",
        alternateName: "Kadir Has Media ALL",
        url: "https://www.mediaall.khas.edu.tr",
        description:
          "End-to-end full-stack voting platform built single-handedly for Kadir Has University's New Media Club awards. Processed 650,000+ votes across 20 categories with ~1,000,000 total impressions.",
        creator: { "@id": personId },
        author: { "@id": personId },
        dateCreated: "2025-09",
        datePublished: "2025-12",
        keywords:
          "Next.js, React, Tailwind CSS, Vercel, voting platform, full-stack",
        about: {
          "@type": "Organization",
          name: "Kadir Has University",
          sameAs: "https://www.khas.edu.tr/",
        },
      },
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/#project-minerva108`,
        name: "Minerva108 IMS — Custom Inventory System",
        description:
          "Custom in-house inventory management system covering stock, SKUs, and movements across three cosmetics brands (Serenida Vegan, Evanira Vegan, Minerva108). Replaced spreadsheet-based tracking with a centralized internal tool tied into barcode workflows.",
        creator: { "@id": personId },
        author: { "@id": personId },
        dateCreated: "2026-04",
        datePublished: "2026-05",
        keywords:
          "Full-stack, inventory management, internal tools, barcode integration",
      },
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/#project-arikoy`,
        name: "Arıköy Sitesi — Uskumruköy Residences",
        description:
          "Editorial concept website designed for Arıköy, a residential complex in Uskumruköy, Sarıyer. Includes announcements module and shuttle schedule.",
        creator: { "@id": personId },
        author: { "@id": personId },
        dateCreated: "2026",
        keywords: "Web design, editorial, concept, Next.js",
      },

      // ── FAQPage ─────────────────────────────────────────────────
      // Locale-specific Q&A so Google rich results match the visible page.
      {
        "@type": "FAQPage",
        "@id": faqId,
        inLanguage: locale === "tr" ? "tr" : "en",
        isPartOf: { "@id": websiteId },
        mainEntity: faqItems.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: it.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Schema content is fully developer-controlled; no untrusted input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
