/**
 * Structured data (schema.org JSON-LD): tells search engines and AI assistants what a page
 * is about (the company, its offices, an article, a service…) in a form they read reliably.
 * Everything comes from the CMS, so editors' changes show up here too.
 * Test a page: https://search.google.com/test/rich-results or https://validator.schema.org.
 */
import type { Locale } from "@/i18n";
import { getFooter, getLogo, getOffices, getPage, getSectionNames } from "@/lib/cms/queries";
import type { SectionKey } from "@/lib/sections";
import { absoluteUrl, siteUrl } from "@/lib/seo";

export const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;

/** A reference to the company, for "publisher", "provider", "hiringOrganization"… */
export const orgRef = { "@id": ORG_ID };

/** Relative CMS file addresses ("/api/media/…") made absolute; Blob URLs are already. */
const abs = (url?: string | null) => (url ? (url.startsWith("/") ? absoluteUrl(url) : url) : undefined);

export function JsonLd({ data }: { data: object }) {
  // "<" escaped so text from the CMS cannot close the script tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** On every page: the company (with its offices and profiles) and the website. */
export async function siteGraph(locale: Locale) {
  const [footer, home, offices, logo] = await Promise.all([getFooter(locale), getPage("home", locale), getOffices(locale), getLogo()]);
  const sameAs = (footer.social ?? []).map((s) => s.url).filter((u) => /^https?:\/\//.test(u));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Dekimo",
        url: siteUrl,
        logo: abs(logo.onLight?.url) ?? absoluteUrl("/icon.png"),
        email: footer.email,
        description: home?.meta?.description || undefined,
        sameAs: sameAs.length ? sameAs : undefined,
        // The cities with a Dekimo unit (light list: this is on every page); each has its own page with the addresses.
        location: offices
          .filter((o) => (o.types ?? []).length && o.city)
          .map((o) => ({ "@type": "Place", name: `Dekimo ${o.city}`, address: postalAddress(null, o.city, o.country) })),
      },
      { "@type": "WebSite", "@id": WEBSITE_ID, url: siteUrl, name: "Dekimo", inLanguage: locale, publisher: orgRef },
    ],
  };
}

/** Dekimo › Section › Page, as shown under the result in Google. */
export async function breadcrumbs(locale: Locale, section: SectionKey, sectionPath: string, page?: { name: string; path: string }) {
  const names = await getSectionNames(locale);
  const items = [
    { name: "Dekimo", path: `/${locale}` },
    { name: names[section], path: sectionPath },
    ...(page ? [page] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

/** A free-text address ("Street 1\n9000 Gent\nBelgium") as a PostalAddress. */
export function postalAddress(text: string | null | undefined, city?: string | null, country?: string | null) {
  const lines = (text ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  // The last line is often just the country, which has its own field.
  if (country && lines.at(-1)?.toLowerCase() === country.toLowerCase()) lines.pop();
  return {
    "@type": "PostalAddress",
    streetAddress: lines.length ? lines.join(", ") : undefined,
    addressLocality: city || undefined,
    addressCountry: country || undefined,
  };
}

export { abs as absoluteFileUrl };
