import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n";

/**
 * Search engine settings shared by the root layout, robots.txt and sitemap.xml.
 *
 * The site is hidden from search engines unless SITE_INDEXABLE=true. Keep it off on the
 * demo: a public copy of dekimo.com's content would compete with dekimo.com itself.
 * Turn it on, with NEXT_PUBLIC_SERVER_URL set to the real domain, when the site goes live.
 */
export const indexable = process.env.SITE_INDEXABLE === "true";

/** The site's address without a trailing slash, e.g. https://www.dekimo.com. */
export const siteUrl = (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000").replace(/\/+$/, "");

/** "/en/news" → "https://…/en/news". */
export const absoluteUrl = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

/* ---------- Social previews (LinkedIn, Slack, WhatsApp, X…) ---------- */


const OG_LOCALE: Record<Locale, string> = { en: "en_GB", fr: "fr_FR", de: "de_DE", nl: "nl_NL" };

/** Shown when a page has no picture of its own: the hero board with the headline (1200 × 630). */
export const DEFAULT_SHARE_IMAGE = { url: "/og-default.jpg", width: 1200, height: 630, alt: "Dekimo: from idea to series production" };

/** A page's own share picture, or undefined to use the site picture. */
export const shareImages = (src?: string | null) => (src ? [src] : undefined);

/**
 * Adds the social preview (Open Graph + X card) to a page's metadata, built from its own
 * title, description and canonical address, so every page shares with its own text.
 * A page's own openGraph fields (type "article", its picture…) are kept.
 */
export function withSocial(meta: Metadata, locale: Locale): Metadata {
  const title = typeof meta.title === "string" ? meta.title : undefined;
  const description = meta.description ?? undefined;
  const canonical = meta.alternates?.canonical;
  const url = typeof canonical === "string" ? canonical : canonical instanceof URL ? canonical.toString() : undefined;
  const own = (meta.openGraph ?? {}) as NonNullable<Metadata["openGraph"]>;
  const images = own.images ?? [DEFAULT_SHARE_IMAGE];
  return {
    ...meta,
    openGraph: {
      type: "website",
      siteName: "Dekimo",
      locale: OG_LOCALE[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      title,
      description,
      url,
      ...own,
      images,
    } as Metadata["openGraph"],
    twitter: { card: "summary_large_image", title, description, images: images as never },
  };
}
