# dgkn.dev

Personal portfolio site for **Doğukan Yalçınkaya** — independent software developer based in Istanbul.

🌐 Live: [dgkn.dev](https://dgkn.dev) · 🇬🇧 [English](https://dgkn.dev/en) · 🇹🇷 [Türkçe](https://dgkn.dev/tr)

---

## Stack

| Layer            | Tool                                    |
| ---------------- | --------------------------------------- |
| Framework        | Next.js 16 (App Router, Turbopack)      |
| Language         | TypeScript                              |
| Styling          | Tailwind CSS v4 (custom `@theme` tokens) |
| UI primitives    | shadcn/ui (Accordion) · Radix           |
| Motion           | Framer Motion                           |
| Email transport  | Resend (serverless route)               |
| Hosting          | Vercel                                  |
| Domain & email   | Cloudflare (DNS + Email Routing forward) |

## Features

- Bilingual (`en` / `tr`) via `[locale]` segment + custom `DictProvider`
- Locale-aware uppercase (correct Turkish dotted-İ vs dotless-I)
- Per-project case study pages at `/[locale]/work/[slug]`
- Inline contact form with anti-bot honeypot + Resend backend
- Live activity panel ("NowPanel") with Core Web Vitals indicators
- FAQ section with `FAQPage` JSON-LD schema (rich results eligible)
- Static SEO: sitemap.xml, robots.txt, hreflang alternates, per-page canonical
- Light/dark theme toggle (autumn warmth ↔ neon-on-charcoal)
- Mobile-first responsive across all sections

## Local development

```bash
npm install
npm run dev
# http://localhost:3000
```

### Environment variables

```bash
# Required for the contact form (Resend)
RESEND_API_KEY=re_xxxxxxxxxx
```

Pull from Vercel:

```bash
vercel env pull .env.local
```

## Project structure

```
src/
├─ app/
│  ├─ [locale]/             ← bilingual routes
│  │  ├─ page.tsx           ← homepage
│  │  └─ work/[slug]/       ← case study pages
│  ├─ api/contact/          ← form submission (Resend)
│  └─ globals.css           ← Tailwind v4 @theme + custom utilities
├─ components/              ← Hero, Work, Services, NowPanel, ContactForm…
└─ lib/
   ├─ dictionary.ts         ← all i18n copy (en + tr)
   └─ site.ts               ← SITE_URL single source of truth
```

## Design system

See `brand.json` for tokens (colors, fonts, type scale, components, voice & tone).

Primary brand fonts (loaded via `next/font/google`):

- **Geist** — sans
- **Geist Mono** — mono
- **Instrument Serif** — editorial italic accents

## License

Source code: personal project, no license granted.
Brand, copy, and project case studies are © Doğukan Yalçınkaya.
