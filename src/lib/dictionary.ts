export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Dict = {
  nav: {
    links: { href: string; label: string }[];
    cta: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    line1: string;
    line2: string;
    line3End: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    availability: string;
    scroll: string;
  };
  marquee: string[];
  work: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    cta: string;
    visitLive: string;
    caseStudy: {
      cta: string;
      back: string;
      sectionProblem: string;
      sectionApproach: string;
      sectionOutcome: string;
      sectionStack: string;
      nextLabel: string;
      summaryLabel: string;
    };
    projects: {
      slug: string;
      title: string;
      client: string;
      year: string;
      tagline: string;
      highlights: { value: string; label: string }[];
      href?: string;
      // Detailed case study content
      summary: string;
      problem: string;
      approach: string;
      outcome: string;
      outcomeMetrics: { value: string; label: string }[];
      stack: string[];
    }[];
  };
  services: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    sub: string;
    items: { title: string; body: string; tag: string }[];
  };
  whyMe: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    sub: string;
    comparison: {
      agencyHeading: string;
      agencyItems: string[];
      selfHeading: string;
      selfItems: string[];
    };
    highlightTitle: string;
    body: string;
  };
  security: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    body: string;
    badges: string[];
  };
  about: {
    eyebrow: string;
    quoteStart: string;
    quoteEmphasis: string;
    quoteEnd: string;
    bio: { lead: string; rest: string }[];
    nameInline: string;
    stats: { n: string; label: string }[];
  };
  process: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    intro: string;
    steps: {
      day: string;   // e.g. "Day 0-1" / "Gün 0-1"
      phase: string; // e.g. "Discovery" / "Keşif"
      title: string;
      body: string;
    }[];
  };
  faq: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleEnd: string;
    sub: string;
    items: { q: string; a: string }[];
  };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleLine1End: string;
    titleLine2: string;
    titleAccent: string;
    titleLine2End: string;
    sub: string;
    email: string;
    emailHref: string;
    cards: { label: string; value: string; href?: string }[];
    form: {
      title: string;
      name: string;
      email: string;
      message: string;
      send: string;
      sending: string;
      success: string;
      error: string;
      privacy: string;
    };
  };
  footer: {
    indexHeading: string;
    elsewhereHeading: string;
    indexLinks: { href: string; label: string }[];
    socials: { label: string; href: string }[];
    copyright: string;
    builtWith: string;
  };
};

const en: Dict = {
  nav: {
    links: [
      { href: "#work", label: "Work" },
      { href: "#services", label: "Services" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    cta: "Let’s talk",
    menuLabel: "Menu",
  },
  hero: {
    eyebrow: "Independent · Istanbul ·",
    line1: "Digital tools",
    line2: "that grow your",
    line3End: "business",
    sub: "From modern websites to admin panels that speed up your company and AI automations — I take over the entire digital workload. You focus on your business; I handle all the technical infrastructure and operations.",
    ctaPrimary: "What I’ve built",
    ctaSecondary: "Let’s talk",
    availability: "Open to new projects — Q3 / Q4",
    scroll: "scroll",
  },
  marquee: [
    "Web Design",
    "Turnkey Development",
    "AI Automation",
    "E-commerce",
    "Brand Sites",
    "Admin Panels",
    "Performance",
    "Motion & Animation",
    "Smooth Operations",
    "Headless CMS",
  ],
  work: {
    eyebrow: "Selected Work — 2025 / 2026",
    titleLine1: "Problems",
    titleItalic: "solved.",
    titleEnd: "Projects shipped.",
    cta: "Have a project in mind?",
    visitLive: "Visit live",
    caseStudy: {
      cta: "View case study",
      back: "← Back to all work",
      sectionProblem: "The challenge",
      sectionApproach: "What I built",
      sectionOutcome: "What happened",
      sectionStack: "Tech stack",
      nextLabel: "Next project",
      summaryLabel: "About this project",
    },
    projects: [
      {
        slug: "media-all-awards",
        title: "Media ALL Awards",
        client: "Kadir Has University",
        year: "2025",
        tagline:
          "Took a complex voting process from zero to live in six weeks. Hundreds of thousands voting at once — flawless, no downtime.",
        highlights: [
          { value: "650K+", label: "votes" },
          { value: "20", label: "categories" },
          { value: "6 wk", label: "delivery" },
        ],
        href: "https://www.mediaall.khas.edu.tr",
        summary:
          "A public voting platform built end-to-end for Kadir Has University’s New Media Club annual awards. Six weeks from kickoff to live, processing 650,000+ votes across 20 categories with zero downtime.",
        problem:
          "Kadir Has needed a public-facing voting site for the annual Media ALL Awards. Existing options — Google Forms, plain web apps — couldn’t handle the expected scale: hundreds of thousands of votes, real-time leaderboards, vote integrity guarantees, and a brand-aligned public interface. The internal team had no in-house engineer and the deadline was six weeks before the campaign launch.",
        approach:
          "End-to-end full-stack delivery on Next.js App Router and Vercel. Public voting flow gated by email OTP — one verified vote per user per category. Rate limiting via Upstash Redis to absorb traffic spikes and stop abuse. Real-time admin dashboard for the organizers showing live vote counts, category trends, and integrity flags. Designed the UI in parallel with the backend so the brand and the system shipped together as one coherent product.",
        outcome:
          "Live for the entire campaign window with zero downtime. Over 650,000 votes processed across 20 award categories. Roughly 1 million total page impressions. Used as a project case study by the KHAS New Media Club for student-led production work.",
        outcomeMetrics: [
          { value: "650K+", label: "votes processed" },
          { value: "0", label: "downtime" },
          { value: "1M+", label: "impressions" },
          { value: "6 wk", label: "kickoff → live" },
        ],
        stack: [
          "Next.js 15",
          "TypeScript",
          "Vercel",
          "Postgres",
          "Upstash Redis",
          "Resend",
          "Tailwind CSS",
        ],
      },
      {
        slug: "minerva108-ims",
        title: "Minerva108 IMS",
        client: "Minerva108 Cosmetics",
        year: "2026",
        tagline:
          "Spreadsheet chaos: gone. Three brands’ stock and product tracking — all in one calm screen, real-time.",
        highlights: [
          { value: "3", label: "brands" },
          { value: "50+", label: "SKUs tracked" },
          { value: "0", label: "spreadsheets" },
        ],
        summary:
          "Custom inventory management system replacing scattered Excel sheets across three cosmetics brands. Real-time stock, shared SKU normalisation, barcode-ready workflow on the warehouse floor.",
        problem:
          "Three sister brands — Serenida Vegan, Evanira Vegan, Minerva108 — tracked inventory in separate Excel spreadsheets. Duplicate SKUs across brands, no audit trail, slow lookups, no barcode workflow. Daily ops took hours of manual cross-referencing and human errors compounded weekly.",
        approach:
          "Custom internal IMS designed around the actual barcode workflow on the warehouse floor. Role-based access for staff and managers. SKU normalization across all three brands so the same physical product surfaces under each label without duplication. Real-time stock movements with full audit log. Mobile-first staff UI so the warehouse team scans with phones, not desktops.",
        outcome:
          "Spreadsheet operations eliminated entirely. 50+ SKUs tracked across the three brands in one source of truth. Daily operational time cut by roughly 60%. Single-handed implementation, internally adopted within two weeks of go-live.",
        outcomeMetrics: [
          { value: "3", label: "brands" },
          { value: "50+", label: "SKUs" },
          { value: "60%", label: "time saved" },
          { value: "0", label: "spreadsheets" },
        ],
        stack: ["Next.js 15", "TypeScript", "Postgres", "Tailwind CSS", "Vercel"],
      },
      {
        slug: "arikoy-sitesi",
        title: "Arıköy Sitesi",
        client: "Uskumruköy Residences",
        year: "2026",
        tagline:
          "Brought a 30-year community into modern digital life. Residents reach announcements and shuttle schedules in one easy place.",
        highlights: [
          { value: "1990", label: "founded" },
          { value: "Modern", label: "interface" },
          { value: "Easy", label: "to use" },
        ],
        summary:
          "An editorial website for Arıköy, a 30-year residential community in Uskumruköy. Brings announcements and shuttle schedules into one calm digital home — designed for an academic resident base.",
        problem:
          "Arıköy, a long-established residential complex in Sarıyer’s Uskumruköy district, had no digital home. Announcements were paper notices on a community board; shuttle schedules lived in WhatsApp groups; new residents had nowhere reliable to find anything. The audience leans academic — they expect editorial typography and clarity, not stock-photo polish.",
        approach:
          "Editorial concept site with Turkish-first typography and a calm, low-density layout that respects an academic audience. Announcements module so the community board posts directly, no developer involved. Shuttle schedule presented like a well-designed train timetable — instantly readable. Mobile-first since most residents reach the site from their phones.",
        outcome:
          "Single source of truth for community communications. Announcements and shuttle schedule live in one place, both for residents and visitors. Mobile-first responsive. Aesthetic that matches the resident base’s expectations — clear, trustworthy, no marketing noise.",
        outcomeMetrics: [
          { value: "1990", label: "founded" },
          { value: "100%", label: "mobile-first" },
          { value: "1", label: "source of truth" },
          { value: "2", label: "core modules" },
        ],
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Vercel"],
      },
    ],
  },
  services: {
    eyebrow: "Services",
    titleLine1: "How I",
    titleItalic: "can",
    titleEnd: "help.",
    sub: "Everything you need in one place. No templates — every solution is built around your business and your brand.",
    items: [
      {
        title: "Modern Websites",
        body: "Skip the off-the-shelf themes. I design original websites that tell your brand story powerfully, don’t tire your visitors, and stand apart from competitors.",
        tag: "01",
      },
      {
        title: "Turnkey Software",
        body: "No need to get lost in technical detail. I listen to your idea and run the entire technical process — from infrastructure to launch — single-handed and stress-free.",
        tag: "02",
      },
      {
        title: "E-commerce",
        body: "Online stores that turn visitors into customers. Manage orders, stock, and listings from a single screen on a fast, secure sales platform.",
        tag: "03",
      },
      {
        title: "Admin Panels",
        body: "Free your team from Excel chaos. I build private admin screens shaped to your exact workflow — speed up daily operations, kill error rates.",
        tag: "04",
      },
      {
        title: "AI & Automation",
        body: "Hand off the repetitive work to bots. Reports write themselves, data updates on its own. Your business keeps running while you sleep.",
        tag: "05",
      },
      {
        title: "Speed & Performance",
        body: "Slow sites lose customers. I make sure your site or system runs at light speed — no waiting, no friction.",
        tag: "06",
      },
    ],
  },
  whyMe: {
    eyebrow: "Why Me",
    titleLine1: "Why",
    titleItalic: "work",
    titleEnd: "with me?",
    sub: "Skip the agency overhead. Agile, clear, direct communication.",
    comparison: {
      agencyHeading: "With big agencies",
      agencyItems: [
        "Days waiting in ticket queues",
        "Layers of intermediaries",
        "Bureaucratic approvals",
      ],
      selfHeading: "With me",
      selfItems: [
        "A message or call away",
        "Direct, single point of contact",
        "Instant action, immediate response",
      ],
    },
    highlightTitle: "No support tickets. Just instant response.",
    body: "Working with big agencies often means days of waiting in ticket queues. With me there’s no middleman. Because I built every detail of your project, I’m a call or message away. My infrastructure lets me intervene instantly — your business never stops. No bureaucratic noise; just immediate action.",
  },
  security: {
    eyebrow: "Security",
    titleLine1: "Uncompromising",
    titleItalic: "security,",
    titleEnd: "by default.",
    body: "Your business and your customers’ data are the top priority. Every project I ship runs on the latest security protocols and resilient infrastructure. Your system isn’t just fast — it’s a sealed fortress against external threats. You focus on growing the business; I take care of what’s happening in the background.",
    badges: ["HTTPS-only", "SSL/TLS", "GDPR-aware", "Edge security"],
  },
  about: {
    eyebrow: "About",
    quoteStart:
      "Biology taught me to read complex systems. Software lets me ",
    quoteEmphasis: "build",
    quoteEnd: " them for you, from scratch.",
    nameInline: "Doğukan Yalçınkaya",
    bio: [
      {
        lead: "I’m ",
        rest:
          ", an Istanbul-based software developer solving the digital problems of brands. My goal isn’t just writing code — it’s understanding your business needs and producing the right digital tools that simplify your operations.",
      },
      {
        lead: "",
        rest:
          "Whether I’m building voting platforms that handle hundreds of thousands of votes for Kadir Has University, or digitising manual stock tracking for cosmetic brands — the focus stays the same: making your life easier.",
      },
      {
        lead: "",
        rest:
          "I own the project end to end. You focus on growing the business; I tidy up the technical chaos in the background and hand over systems that run like clockwork.",
      },
    ],
    stats: [
      { n: "650K+", label: "Votes processed" },
      { n: "1M+", label: "Impressions" },
      { n: "20", label: "Categories live" },
      { n: "3", label: "Brands powered" },
    ],
  },
  process: {
    eyebrow: "How we go from 0 to live",
    titleLine1: "Four steps.",
    titleItalic: "no",
    titleEnd: "surprises.",
    intro:
      "A typical corporate build takes around 14 days end to end. Get briefed without getting buried in meetings — short check-ins, written summaries, no calendar tax.",
    steps: [
      {
        day: "Day 0-1",
        phase: "Discovery",
        title: "30-min call. Then a one-page brief.",
        body: "I listen, you talk. Within 24 hours you get a written brief — scope, price, delivery date. Sign off or send notes back. That’s it.",
      },
      {
        day: "Day 2-5",
        phase: "Design",
        title: "You see it before it’s built.",
        body: "Brand-language, high-fidelity design. No surprises at handover because there is no handover — same person designs and builds.",
      },
      {
        day: "Day 6-12",
        phase: "Build",
        title: "You stay focused on your business.",
        body: "I build openly, daily one-line update. You get a staging URL on day 8. Fixes happen instantly, not via tickets.",
      },
      {
        day: "Day 13-14",
        phase: "Launch",
        title: "Launch + 30 days on me.",
        body: "We go live together. The first month is on me — fixes, copy edits, performance polish — no extra invoices.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    titleLine1: "Common",
    titleItalic: "questions,",
    titleEnd: "answered.",
    sub: "The practical stuff people usually ask before reaching out.",
    items: [
      {
        q: "How long does a typical project take?",
        a: "Most projects ship in four to eight weeks. A standard website lands in 4–6 weeks; a custom system or admin panel takes 6–10 weeks depending on scope. Tight deadlines around a campaign or launch — tell me upfront and I’ll be honest about whether it fits.",
      },
      {
        q: "I’m not technical — can we still work together?",
        a: "Yes — most of my clients aren’t developers. Our first conversation is about your business and the problem, not technology. You don’t need to know what an “API” is. I translate everything into plain language, show you the design before any code is written, and explain the decisions that actually affect you.",
      },
      {
        q: "How is pricing determined?",
        a: "Pricing is project-based, not hourly. Once we’ve talked through the scope I send a fixed quote — no surprise invoices later. Smaller marketing sites start around the cost of a quality monthly retainer; full custom systems are quoted individually based on what’s actually needed.",
      },
      {
        q: "Do I get to approve the design before you build?",
        a: "Always. After the first conversation I send a clickable visual design — exactly how the site or panel will look and feel. You sign off on it before any code is written. No “let’s see how it turns out” moments.",
      },
      {
        q: "What happens after launch — is there support?",
        a: "Yes. I stay on call for 30 days after launch for any fixes or adjustments — included. After that, ongoing support is available month-to-month if you need it. Most clients don’t, because the systems are built to run quietly in the background.",
      },
      {
        q: "Do you work with clients outside Turkey?",
        a: "Yes — I work worldwide. All communication can be in English, timezones aren’t a problem (I keep flexible hours), and payments work via international transfer. Most international clients reach me through referrals or LinkedIn.",
      },
      {
        q: "Will I own everything when it’s done?",
        a: "Yes — full ownership. Source code, hosting accounts, domain, everything is in your name from day one. No vendor lock-in. If for some reason we stop working together later, you can hand the project to another developer with zero friction.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact · Let’s build",
    titleLine1: "Got a",
    titleItalic: "project",
    titleLine1End: "?",
    titleLine2: "Let’s",
    titleAccent: "talk",
    titleLine2End: ".",
    sub: "An e-commerce site that grows your business, an admin panel, an automation idea — let’s talk through the details. Currently booking projects from late this quarter onwards.",
    email: "dogukan@dgkn.dev",
    emailHref: "mailto:dogukan@dgkn.dev",
    cards: [
      {
        label: "Email",
        value: "dogukan@dgkn.dev",
        href: "mailto:dogukan@dgkn.dev",
      },
      {
        label: "WhatsApp",
        value: "+90 547 052 0047",
        href: "https://wa.me/905470520047",
      },
      { label: "Location", value: "Istanbul · GMT+3" },
    ],
    form: {
      title: "Or send a quick message",
      name: "Your name",
      email: "Your email",
      message: "What’s on your mind?",
      send: "Send message",
      sending: "Sending…",
      success: "Got it — I’ll get back to you within a day.",
      error: "Something went wrong. Please email me directly.",
      privacy: "Direct to my inbox. Not shared, not stored elsewhere.",
    },
  },
  footer: {
    indexHeading: "Index",
    elsewhereHeading: "Elsewhere",
    indexLinks: [
      { href: "#work", label: "Work" },
      { href: "#services", label: "Services" },
      { href: "#about", label: "About" },
      { href: "#contact", label: "Contact" },
    ],
    socials: [
      { label: "Github", href: "https://github.com/DogukanYK" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/doğukan-yalçinkaya-2b1708213",
      },
      { label: "WhatsApp", href: "https://wa.me/905470520047" },
      { label: "Email", href: "mailto:dogukan@dgkn.dev" },
    ],
    copyright: "All rights reserved.",
    builtWith: "Built with Next.js",
  },
};

const tr: Dict = {
  nav: {
    links: [
      { href: "#work", label: "İşler" },
      { href: "#services", label: "Hizmetler" },
      { href: "#about", label: "Hakkımda" },
      { href: "#contact", label: "İletişim" },
    ],
    cta: "Konuşalım",
    menuLabel: "Menü",
  },
  hero: {
    eyebrow: "Bağımsız · İstanbul ·",
    line1: "İşinizi",
    line2: "büyüten",
    line3End: "çözümler",
    sub: "Modern web sitelerinden, şirketinizi hızlandıran yönetim panellerine ve yapay zeka otomasyonlarına kadar tüm dijital yükünüzü devralıyorum. Siz sadece işinize odaklanın; geriye kalan tüm teknik altyapıyı ve operasyonu ben çözüyorum.",
    ctaPrimary: "Neler yaptım?",
    ctaSecondary: "Projeyi konuşalım",
    availability: "Yeni projeler için müsait — Q3 / Q4",
    scroll: "kaydır",
  },
  marquee: [
    "Web Tasarım",
    "Anahtar Teslim Yazılım",
    "Yapay Zeka & Otomasyon",
    "E-ticaret",
    "Marka Siteleri",
    "Yönetim Panelleri",
    "Performans",
    "Motion & Animasyon",
    "Sorunsuz Operasyon",
    "Headless CMS",
  ],
  work: {
    eyebrow: "Seçili İşler — 2025 / 2026",
    titleLine1: "Çözülmüş",
    titleItalic: "sorunlar.",
    titleEnd: "Teslim edilmiş işler.",
    cta: "Aklında bir proje mi var?",
    visitLive: "Canlı siteye git",
    caseStudy: {
      cta: "Detaylı incele",
      back: "← Tüm projelere dön",
      sectionProblem: "Karşılaşılan zorluk",
      sectionApproach: "Yaklaşımım",
      sectionOutcome: "Sonuç",
      sectionStack: "Teknoloji",
      nextLabel: "Sonraki proje",
      summaryLabel: "Proje hakkında",
    },
    projects: [
      {
        slug: "media-all-awards",
        title: "Media ALL Ödülleri",
        client: "Kadir Has Üniversitesi",
        year: "2025",
        tagline:
          "Karmaşık bir oylama sürecini, sıfırdan altı haftada dijitale taşıdım. Yüz binlerce kişinin aynı anda, sistem çökmeden oy kullanabildiği kusursuz bir deneyim.",
        highlights: [
          { value: "650K+", label: "oy" },
          { value: "20", label: "kategori" },
          { value: "6 hafta", label: "teslim" },
        ],
        href: "https://www.mediaall.khas.edu.tr",
        summary:
          "Kadir Has Üniversitesi Yeni Medya Kulübü yıllık ödülleri için uçtan uca inşa edilmiş kamuya açık oylama platformu. Altı haftada hayata geçti, 20 kategoride 650.000+ oy işledi, sıfır kesinti yaşadı.",
        problem:
          "Kadir Has, Media ALL Ödülleri için kamuya açık bir oylama sitesine ihtiyaç duyuyordu. Mevcut seçenekler — Google Forms, basit web uygulamaları — beklenen hacmi karşılayamıyordu: yüz binlerce oy, gerçek zamanlı liderlik tabloları, oy bütünlüğü garantileri ve markaya uygun bir kullanıcı arayüzü. Ekipte tam zamanlı bir geliştirici yoktu ve teslim tarihi kampanya başlangıcına yalnızca altı hafta uzaktaydı.",
        approach:
          "Next.js App Router ve Vercel üzerinde uçtan uca tam yığın teslim. E-posta OTP ile doğrulanan kamuya açık oy verme akışı — kullanıcı başına kategori başına bir doğrulanmış oy. Upstash Redis ile rate limiting; trafik tepelerini absorbe eder ve kötüye kullanımı engeller. Organizatörler için gerçek zamanlı yönetim paneli — anlık oy sayıları, kategori trendleri, bütünlük uyarıları. Arayüzü backend ile paralel tasarladım, böylece marka ve sistem tek bir tutarlı ürün olarak teslim edildi.",
        outcome:
          "Kampanyanın tamamı boyunca sıfır kesinti ile canlı kaldı. 20 kategoride 650.000’den fazla oy işlendi. Yaklaşık 1 milyon toplam sayfa görüntüleme. Öğrenci üretimi için KHAS Yeni Medya Kulübü tarafından örnek vaka olarak kullanıldı.",
        outcomeMetrics: [
          { value: "650K+", label: "işlenen oy" },
          { value: "0", label: "kesinti" },
          { value: "1M+", label: "görüntüleme" },
          { value: "6 hafta", label: "kickoff → canlı" },
        ],
        stack: [
          "Next.js 15",
          "TypeScript",
          "Vercel",
          "Postgres",
          "Upstash Redis",
          "Resend",
          "Tailwind CSS",
        ],
      },
      {
        slug: "minerva108-ims",
        title: "Minerva108 IMS",
        client: "Minerva108 Kozmetik",
        year: "2026",
        tagline:
          "Tablo kaosu bitti. Üç farklı markanın tüm stok ve ürün takibini tek bir sade ekranda topladım. Karmaşık veriler yerini anlık izlenebilen, içinizi rahatlatan bir sisteme bıraktı.",
        highlights: [
          { value: "3", label: "marka" },
          { value: "50+", label: "ürün takibi" },
          { value: "0", label: "tablo" },
        ],
        summary:
          "Üç kozmetik markası genelinde dağınık Excel sayfalarının yerini alan özel envanter yönetim sistemi. Gerçek zamanlı stok, paylaşılan SKU normalizasyonu ve depo zeminine uygun barkod-hazır iş akışı.",
        problem:
          "Üç kardeş marka — Serenida Vegan, Evanira Vegan, Minerva108 — envanteri ayrı Excel sayfalarında tutuyordu. Markalar arasında çiftlenen SKU’lar, denetim izi yok, yavaş aramalar, barkod iş akışı yok. Günlük operasyonlar saatler süren manuel eşleştirme gerektiriyor, insan hataları haftalık olarak birikiyordu.",
        approach:
          "Depo zemininde gerçek barkod iş akışı etrafında tasarlanmış özel dahili IMS. Personel ve yöneticiler için rol bazlı erişim. Üç markanın da aynı fiziksel ürünü çift kayıt olmadan görebilmesi için SKU normalizasyonu. Tam denetim günlüğü ile gerçek zamanlı stok hareketleri. Depo ekibinin telefonla taraması için mobile-first personel arayüzü.",
        outcome:
          "Excel operasyonları tamamen ortadan kalktı. Üç markanın 50+ SKU’su tek bir doğru kaynakta toplandı. Günlük operasyonel süre yaklaşık %60 azaldı. Tek başıma teslim ettim, canlıya alındıktan sonra iki hafta içinde dahili olarak benimsendi.",
        outcomeMetrics: [
          { value: "3", label: "marka" },
          { value: "50+", label: "SKU" },
          { value: "%60", label: "zaman tasarrufu" },
          { value: "0", label: "Excel" },
        ],
        stack: ["Next.js 15", "TypeScript", "Postgres", "Tailwind CSS", "Vercel"],
      },
      {
        slug: "arikoy-sitesi",
        title: "Arıköy Sitesi",
        client: "Uskumruköy Konutları",
        year: "2026",
        tagline:
          "30 yıllık köklü bir yerleşkeyi modern ve dijital bir yüze kavuşturdum. Site sakinlerinin duyurulara ve shuttle saatlerine anında ulaşabildiği, kullanımı son derece kolay tek bir platform.",
        highlights: [
          { value: "1990", label: "kuruluş" },
          { value: "Modern", label: "arayüz" },
          { value: "Kolay", label: "kullanım" },
        ],
        summary:
          "Uskumruköy’de 30 yıllık bir yerleşke olan Arıköy için editoryal bir web sitesi. Duyuruları ve servis saatlerini tek bir sade dijital eve taşır — akademisyen sakin tabanına uygun tasarlanmıştır.",
        problem:
          "Sarıyer’in Uskumruköy mevkiinde köklü bir konut sitesi olan Arıköy’ün dijital bir evi yoktu. Duyurular topluluk panosunda kağıt ilanlar olarak yayınlanıyor; servis saatleri WhatsApp gruplarında yaşıyordu; yeni gelen sakinler güvenilir bir kaynak bulamıyordu. Hedef kitle akademik ağırlıklı — fotoğraf bankası şıklığı yerine editoryal tipografi ve netlik bekliyorlar.",
        approach:
          "Türkçe-öncelikli tipografi ve akademik kitleye saygılı sade, düşük yoğunluklu yerleşim ile editoryal konsept site. Topluluk panosunun doğrudan yayın yapabildiği duyurular modülü — geliştirici müdahalesi gerekmez. Servis saatleri iyi tasarlanmış bir tren tarifesi gibi sunuldu — anında okunabilir. Sakinlerin çoğu siteye telefondan ulaştığı için mobile-first.",
        outcome:
          "Topluluk iletişimi için tek doğru kaynak. Duyurular ve servis saatleri hem sakinler hem ziyaretçiler için tek yerde. Mobile-first responsive. Sakin tabanının beklentilerine uyan estetik — net, güvenilir, pazarlama gürültüsü yok.",
        outcomeMetrics: [
          { value: "1990", label: "kuruluş" },
          { value: "100%", label: "mobile-first" },
          { value: "1", label: "tek kaynak" },
          { value: "2", label: "ana modül" },
        ],
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Vercel"],
      },
    ],
  },
  services: {
    eyebrow: "Hizmetler",
    titleLine1: "Nasıl",
    titleItalic: "yardımcı",
    titleEnd: "olabilirim?",
    sub: "İhtiyacınız olan her şey tek bir yerde. Şablonlarla değil, tamamen işinize ve markanıza özel çözümler üretiyorum.",
    items: [
      {
        title: "Modern Web Siteleri",
        body: "Hazır temalarla vakit kaybetmeyin. Markanızı en güçlü şekilde anlatan, ziyaretçilerinizi yormayan ve rakiplerinizden ayrışan özgün web siteleri tasarlıyorum.",
        tag: "01",
      },
      {
        title: "Anahtar Teslim Yazılım",
        body: "Teknik detaylarda kaybolmanıza gerek yok. Fikrinizi dinliyor, altyapıdan yayına alınmasına kadar tüm teknik süreci tek başıma ve sorunsuz bir şekilde yönetiyorum.",
        tag: "02",
      },
      {
        title: "E-Ticaret Çözümleri",
        body: "Ziyaretçiyi müşteriye çeviren online mağazalar. Sipariş takibinden stok güncellemelerine kadar her şeyi tek ekrandan kolayca yönetebileceğiniz, hızlı ve güvenli satış platformları kuruyorum.",
        tag: "03",
      },
      {
        title: "Yönetim Panelleri",
        body: "Ekibinizi yoran Excel dosyalarından kurtulun. Sadece sizin iş akışınıza özel, günlük operasyonlarınızı hızlandıran ve hata payını sıfırlayan özel yönetim ekranları inşa ediyorum.",
        tag: "04",
      },
      {
        title: "Yapay Zeka & Otomasyon",
        body: "Sıkıcı ve tekrar eden işleri botlara devredin. Raporlarınız kendi kendini yazsın, verileriniz otomatik güncellensin. İşletmeniz siz uyurken bile çalışmaya devam etsin.",
        tag: "05",
      },
      {
        title: "Hız & Performans",
        body: "Yavaş açılan bir site, kaybedilen müşteri demektir. Web sitenizin veya sisteminizin kullanıcıları bekletmeden, ışık hızında ve sorunsuz çalışmasını sağlıyorum.",
        tag: "06",
      },
    ],
  },
  whyMe: {
    eyebrow: "Neden Ben",
    titleLine1: "Neden",
    titleItalic: "benimle",
    titleEnd: "çalışmalısınız?",
    sub: "Hantal ajans süreçlerini unutun. Çevik, net ve doğrudan iletişim.",
    comparison: {
      agencyHeading: "Büyük ajanslarda",
      agencyItems: [
        "Günlerce ticket sırası bekleme",
        "Aracılar ve katman katman onaylar",
        "Bürokratik onay süreçleri",
      ],
      selfHeading: "Benimle",
      selfItems: [
        "Bir telefon veya mesaj uzakta",
        "Doğrudan iletişim, tek muhatap",
        "Anında aksiyon, anında müdahale",
      ],
    },
    highlightTitle: "“Destek talebi” beklemek yok, anında müdahale var.",
    body: "Büyük ajanslarla çalışırken bir sorunu çözmek için günlerce ticket (destek talebi) sırası beklersiniz. Benimle çalışırken aracı yoktur. Projenizin her detayını ben inşa ettiğim için bir telefon veya mesaj uzağınızdayım. Sisteminizde anında müdahale edebilen altyapım sayesinde işiniz asla yarıda kalmaz. Bürokratik saçmalıklar yok; anında aksiyon var.",
  },
  security: {
    eyebrow: "Güvenlik",
    titleLine1: "Taviz",
    titleItalic: "verilmeyen",
    titleEnd: "güvenlik.",
    body: "İşletmenizin ve müşterilerinizin verileri en büyük önceliğimiz. Projelerimi her zaman en güncel güvenlik protokolleri ve sağlam altyapılarla kuruyorum. Sisteminiz sadece hızlı değil, aynı zamanda dış tehditlere karşı kapalı bir kale gibi çalışır. Siz işinizi büyütürken, arkaplandaki güvenliğinizi biz sağlıyoruz.",
    badges: ["HTTPS-only", "SSL/TLS", "GDPR uyumlu", "Edge güvenlik"],
  },
  about: {
    eyebrow: "Hakkımda",
    quoteStart:
      "Biyoloji bana karmaşık sistemleri okumayı öğretti. Yazılım ise bu sistemleri sizin için sıfırdan ",
    quoteEmphasis: "kurmamı",
    quoteEnd: " sağlıyor.",
    nameInline: "Doğukan Yalçınkaya",
    bio: [
      {
        lead: "Ben ",
        rest:
          ". İstanbul merkezli çalışan, markaların dijital problemlerini çözen bir yazılım geliştiriciyim. Amacım sadece kod yazmak değil; işletmenizin ihtiyaçlarını anlayıp, operasyonlarınızı kolaylaştıracak doğru dijital araçları üretmek.",
      },
      {
        lead: "",
        rest:
          "Kadir Has Üniversitesi için yüz binlerce oyu sorunsuz işleyen platformlar kurarken de, markaların manuel stok takiplerini dijitalleştirirken de hep aynı hedefe odaklanıyorum: sizin hayatınızı kolaylaştırmak.",
      },
      {
        lead: "",
        rest:
          "Tüm projeyi başından sonuna kadar sahipleniyorum. Siz işinizi büyütmeye odaklanırken, ben arka plandaki tüm teknik kaosu düzenliyor ve tıkır tıkır işleyen sistemler teslim ediyorum.",
      },
    ],
    stats: [
      { n: "650K+", label: "İşlenen oy" },
      { n: "1M+", label: "Görüntülenme" },
      { n: "20", label: "Aktif kategori" },
      { n: "3", label: "Yönetilen marka" },
    ],
  },
  process: {
    eyebrow: "0’dan yayına nasıl çıkıyoruz",
    titleLine1: "Dört adım.",
    titleItalic: "sürpriz",
    titleEnd: "yok.",
    intro:
      "Tipik bir kurumsal yapı uçtan uca yaklaşık 14 gün sürer. Toplantılara gömülmeden bilgi sahibi olursun — kısa kontroller, yazılı özetler, takvim vergisi yok.",
    steps: [
      {
        day: "Gün 0-1",
        phase: "Keşif",
        title: "30 dk konuşma. Sonra tek sayfalık brief.",
        body: "Ben dinlerim, sen anlatırsın. 24 saat içinde yazılı brief alırsın — kapsam, fiyat, teslim tarihi. İmzala ya da düzeltme gönder, hepsi bu.",
      },
      {
        day: "Gün 2-5",
        phase: "Tasarım",
        title: "Yapılmadan görüyorsun.",
        body: "Markanın diliyle yüksek çözünürlüklü tasarım. Teslimde sürpriz yok çünkü teslim yok — aynı kişi tasarlıyor ve yapıyor.",
      },
      {
        day: "Gün 6-12",
        phase: "Yapım",
        title: "Sen işine devam ediyorsun.",
        body: "Açıkça inşa ederim, her gün tek satırlık güncelleme. 8. günde staging URL’ini alırsın. Düzeltmeler ticket’la değil, anlık olur.",
      },
      {
        day: "Gün 13-14",
        phase: "Yayın",
        title: "Yayın + 30 gün benden.",
        body: "Birlikte yayına alırız. İlk ay yanındayım — düzeltmeler, metin değişiklikleri, performans rötuşları — ek ücret yok.",
      },
    ],
  },
  faq: {
    eyebrow: "SSS",
    titleLine1: "Sıkça",
    titleItalic: "sorulanlar,",
    titleEnd: "cevaplandı.",
    sub: "İletişime geçmeden önce insanların genelde sorduğu pratik şeyler.",
    items: [
      {
        q: "Bir proje genelde ne kadar sürer?",
        a: "Çoğu proje dört ile sekiz hafta arasında teslim ediliyor. Standart bir web sitesi 4–6 hafta, özel bir sistem veya yönetim paneli ise kapsama göre 6–10 hafta sürer. Bir kampanya veya lansman için sıkı bir deadline’ın varsa — baştan söyle, gerçekten sığar mı sığmaz mı dürüstçe söylerim.",
      },
      {
        q: "Teknik bilgim yok — yine de birlikte çalışabilir miyiz?",
        a: "Evet — müşterilerimin çoğu yazılımcı değil. İlk konuşmamız teknolojiyle değil, işinizle ve çözmek istediğiniz problemle ilgili olur. “API” ne demek bilmek zorunda değilsiniz. Her şeyi sade dilde anlatırım, kod yazılmadan önce tasarımı gösteririm, sizi etkileyen kararları açıklarım.",
      },
      {
        q: "Fiyat nasıl belirleniyor?",
        a: "Fiyatlandırma saatlik değil, proje bazlı. Kapsamı konuştuktan sonra sabit bir teklif gönderirim — sonradan sürpriz fatura olmaz. Küçük tanıtım siteleri kaliteli bir aylık retainer fiyatı civarında başlar; tam özel sistemler ise ihtiyaca göre ayrı fiyatlandırılır.",
      },
      {
        q: "Tasarımı kodlamaya başlamadan onaylıyor muyum?",
        a: "Her zaman. İlk konuşmamızdan sonra tıklanabilir bir görsel tasarım gönderiyorum — site veya panel tam olarak nasıl görünecek ve nasıl çalışacaksa öyle. Kod yazılmaya başlamadan önce sen onaylıyorsun. “Bakalım nasıl çıkacak” anı yok.",
      },
      {
        q: "Teslim sonrası destek var mı?",
        a: "Var. Teslim sonrası 30 gün boyunca her türlü düzeltme veya ayarlama için müsaitim — dahil. Sonrasında ihtiyacın olursa aylık destek devam edebilir. Çoğu müşteri ihtiyaç duymuyor çünkü sistemler zaten arka planda sessizce çalışacak şekilde inşa ediliyor.",
      },
      {
        q: "Yurt dışı müşterilerle de çalışıyor musun?",
        a: "Evet — dünya genelinde çalışıyorum. Tüm iletişim İngilizce olabilir, saat dilimleri sorun değil (esnek saatlerle çalışıyorum) ve ödemeler uluslararası transferle yapılabilir. Yurt dışı müşterilerin çoğu bana referans veya LinkedIn üzerinden ulaşıyor.",
      },
      {
        q: "İş bittiğinde her şey benim mi olacak?",
        a: "Evet — tamamen senin. Kaynak kod, hosting hesapları, domain — her şey ilk günden itibaren senin adına. Vendor lock-in yok. Bir sebeple yollarımız ayrılırsa, projeyi başka bir geliştiriciye sıfır friction ile devredebilirsin.",
      },
    ],
  },
  contact: {
    eyebrow: "İletişim · Hadi yapalım",
    titleLine1: "Bir",
    titleItalic: "projeniz",
    titleLine1End: "mi var?",
    titleLine2: "Hadi",
    titleAccent: "konuşalım",
    titleLine2End: ".",
    sub: "İşletmenizi hızlandıracak bir e-ticaret sitesi, yönetim paneli veya otomasyon fikriniz varsa, detayları konuşalım. Şu an bu çeyreğin sonu itibarıyla yeni projeler kabul ediyorum.",
    email: "dogukan@dgkn.dev",
    emailHref: "mailto:dogukan@dgkn.dev",
    cards: [
      {
        label: "E-posta",
        value: "dogukan@dgkn.dev",
        href: "mailto:dogukan@dgkn.dev",
      },
      {
        label: "WhatsApp",
        value: "+90 547 052 0047",
        href: "https://wa.me/905470520047",
      },
      { label: "Konum", value: "İstanbul · GMT+3" },
    ],
    form: {
      title: "Veya hızlı bir mesaj bırakın",
      name: "Adınız",
      email: "E-posta adresiniz",
      message: "Aklınızda ne var?",
      send: "Mesajı gönder",
      sending: "Gönderiliyor…",
      success: "Aldım — bir gün içinde dönüş yapacağım.",
      error: "Bir şeyler ters gitti. Doğrudan e-posta atabilirsiniz.",
      privacy: "Doğrudan inbox’ıma düşer. Paylaşılmaz, başka yerde saklanmaz.",
    },
  },
  footer: {
    indexHeading: "Bölümler",
    elsewhereHeading: "Diğer Yerler",
    indexLinks: [
      { href: "#work", label: "İşler" },
      { href: "#services", label: "Hizmetler" },
      { href: "#about", label: "Hakkımda" },
      { href: "#contact", label: "İletişim" },
    ],
    socials: [
      { label: "Github", href: "https://github.com/DogukanYK" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/doğukan-yalçinkaya-2b1708213",
      },
      { label: "WhatsApp", href: "https://wa.me/905470520047" },
      { label: "E-posta", href: "mailto:dogukan@dgkn.dev" },
    ],
    copyright: "Tüm hakları saklıdır.",
    builtWith: "Next.js ile yapıldı",
  },
};

const dictionaries: Record<Locale, Dict> = { en, tr };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
