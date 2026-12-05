import type { News } from "@/payload-types";
import type { NewsCard } from "@/components/news/news-board";
import { toMedia } from "@/lib/cms/to-blocks";
import { localizeHref, type Locale } from "@/i18n";

const intlLocale: Record<Locale, string> = { en: "en-GB", fr: "fr-BE", de: "de-DE", nl: "nl-BE" };

export const formatNewsDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(intlLocale[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Brussels" }).format(new Date(iso));

/** Year filter: the five most recent years on their own, everything before as "older". */
export function newsGroups(docs: Pick<News, "date">[], olderLabel: string) {
  const years = Array.from(new Set(docs.map((d) => d.date.slice(0, 4)))).sort().reverse();
  const recent = years.slice(0, 5);
  const groupOf = (date: string) => (recent.includes(date.slice(0, 4)) ? date.slice(0, 4) : "older");
  const groups = [...recent.map((y) => ({ key: y, label: y })), ...(years.length > 5 ? [{ key: "older", label: olderLabel }] : [])];
  return { groups, groupOf };
}

export function toNewsCard(doc: Pick<News, "slug" | "title" | "excerpt" | "image" | "date">, locale: Locale, groupOf: (d: string) => string = () => ""): NewsCard {
  return {
    slug: doc.slug,
    href: localizeHref(`/news/${doc.slug}`, locale),
    title: doc.title ?? "",
    excerpt: doc.excerpt ?? "",
    date: doc.date,
    dateLabel: formatNewsDate(doc.date, locale),
    year: doc.date.slice(0, 4),
    group: groupOf(doc.date),
    media: doc.image ? toMedia(doc.image, doc.title ?? "") : null,
  };
}
