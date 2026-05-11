/**
 * Single source of truth for the production URL.
 * Update here when the domain changes — all SEO files
 * (robots.ts, sitemap, layout metadata, schema, OG image) read from this.
 *
 * Optional override via env: set NEXT_PUBLIC_SITE_URL in Vercel project
 * to point to a custom domain without code changes.
 */
export const SITE_URL: string =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://dgkn.dev";

/** Bare hostname for display ("dgkn.dev"). */
export const SITE_HOST: string = SITE_URL.replace(/^https?:\/\//, "");
