import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Default — overridden per-locale by [locale]/layout.tsx
  title: {
    default: "Doğukan Yalçınkaya — Software Developer & Web Design",
    template: "%s · Doğukan Yalçınkaya",
  },
  description:
    "Independent software developer based in Istanbul. End-to-end full-stack development, e-commerce, internal tools, and AI / automation. 650K+ votes processed for Kadir Has University Media ALL Awards.",
  applicationName: "Doğukan Yalçınkaya",
  authors: [{ name: "Doğukan Yalçınkaya", url: SITE_URL }],
  creator: "Doğukan Yalçınkaya",
  keywords: [
    "Doğukan Yalçınkaya",
    "software developer Istanbul",
    "full-stack developer",
    "Next.js developer",
    "web design Istanbul",
    "freelance developer Turkey",
    "e-commerce developer",
    "AI integration",
  ],
  openGraph: {
    type: "website",
    siteName: "Doğukan Yalçınkaya",
    title: "Doğukan Yalçınkaya — Software Developer & Web Design",
    description:
      "Independent software developer in Istanbul. Web, e-commerce, internal tools & AI — production-grade work, end-to-end.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Doğukan Yalçınkaya — Software Developer & Web Design",
    description:
      "Independent software developer in Istanbul. Web, e-commerce, internal tools & AI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "k-2nCadOyWF8kvLs-9tQtNTt_0fw77HN2LKBZq17qMw",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0e10" },
    { media: "(prefers-color-scheme: light)", color: "#f1e8d2" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="relative min-h-screen bg-bg text-fg">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
