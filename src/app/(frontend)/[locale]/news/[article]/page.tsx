import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { ShareButtons } from "@/components/careers/share-buttons";
import { NewsVisual } from "@/components/news/news-visual";
import { getNewsArticle, getNewsList, getNewsPage, resolveItem } from "@/lib/cms/queries";
import { toMedia } from "@/lib/cms/to-blocks";
import { formatNewsDate, toNewsCard } from "@/lib/news";
import { fmt } from "@/lib/labels";
import type { Media as MediaDoc } from "@/payload-types";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { itemUrl, sectionHref } from "@/lib/sections";
import { absoluteUrl, withSocial } from "@/lib/seo";
import { absoluteFileUrl, breadcrumbs, JsonLd, orgRef } from "@/lib/structured-data";

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return (await getNewsList(params.locale)).map((n) => ({ article: itemUrl("news", n.slug!, params.locale) }));
}

const path = (l: Locale, slug: string) => sectionHref(`/${l}/news/${slug}`);

export async function generateMetadata({ params }: PageProps<"/[locale]/news/[article]">): Promise<Metadata> {
  const { locale, article: segment } = await params;
  const slug = (isLocale(locale) && (await resolveItem("news", segment, locale))?.key) || segment;
  if (!isLocale(locale)) return {};
  const res = await getNewsArticle(slug, locale);
  if (!res) return {};
  const { article } = res;
  const image = article.image ? toMedia(article.image) : null;
  return withSocial({
    title: `${article.title} — Dekimo`,
    description: article.excerpt ?? undefined,
    alternates: {
      canonical: path(locale, slug),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l, slug)])), "x-default": path("en", slug) },
    },
    openGraph: { type: "article", publishedTime: article.date, images: image?.src ? [image.src] : undefined },
  }, locale);
}

/** Rich text: inline images as figures, internal links in the current language. */
const converters =
  (locale: Locale): JSXConvertersFunction =>
  ({ defaultConverters }) => ({
    ...defaultConverters,
    upload: ({ node }) => {
      const media = toMedia(node.value as MediaDoc);
      if (!media.src) return null;
      return (
        <figure className="my-8">
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width ?? 1200}
            height={media.height ?? 800}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="h-auto max-h-[560px] w-auto max-w-full rounded-[20px] bg-white"
          />
        </figure>
      );
    },
    link: ({ node, nodesToJSX }) => {
      const url = String((node.fields as { url?: string }).url ?? "");
      const external = /^https?:/.test(url);
      return (
        <a href={external ? url : localizeHref(url, locale)} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {nodesToJSX({ nodes: node.children })}
        </a>
      );
    },
  });

/** /news/[article]: the article, sharing, previous/next and more news. */
export default async function NewsArticlePage({ params }: PageProps<"/[locale]/news/[article]">) {
  const { locale, article: segment } = await params;
  if (!isLocale(locale)) notFound();
  // The address may be the item's key or its address in another language: send it to this language's.
  const item = await resolveItem("news", segment, locale);
  if (!item) notFound();
  if (!item.canonical) permanentRedirect(item.href);
  const slug = item.key;
  const [res, text, list] = await Promise.all([getNewsArticle(slug, locale), getNewsPage(locale), getNewsList(locale)]);
  if (!res) notFound();
  const { article, translated } = res;
  const media = article.image ? toMedia(article.image, article.title ?? "") : null;
  const year = article.date.slice(0, 4);
  const pageUrl = `${process.env.NEXT_PUBLIC_SERVER_URL ?? ""}${path(locale, slug)}`;

  // The list is newest first: "previous" = older, "next" = newer.
  const i = list.findIndex((n) => n.slug === slug);
  const older = i >= 0 ? list[i + 1] : undefined;
  const newer = i > 0 ? list[i - 1] : undefined;
  const more = list.filter((n) => n.slug !== slug).slice(0, 3).map((n) => toNewsCard(n, locale));
  // Shown through fallback in the language it was written in: mark it for screen readers and search engines.
  const written = article.language ?? "en";
  const lang = translated ? undefined : written;
  const languageName = new Intl.DisplayNames([locale], { type: "language" }).of(written) ?? written;

  // Structured data: the article and where it sits in the site.
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: article.title,
      description: article.excerpt ?? undefined,
      datePublished: article.date,
      image: media && "src" in media && media.src ? [absoluteFileUrl(media.src)] : undefined,
      inLanguage: lang ?? locale,
      url: absoluteUrl(path(locale, slug)),
      mainEntityOfPage: absoluteUrl(path(locale, slug)),
      author: orgRef,
      publisher: orgRef,
    },
    await breadcrumbs(locale, "news", sectionHref(`/${locale}/news`), { name: article.title ?? "", path: path(locale, slug) }),
  ];

  return (
    <main id="main">
      <JsonLd data={ld} />
      <article lang={lang}>
        <header data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
          <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
          <div className="relative mx-auto max-w-[90rem] px-5 pb-16 pt-36 sm:px-8 lg:pb-20 lg:pt-44">
            <Link href={localizeHref("/news", locale)} lang={locale} className="group inline-flex items-center gap-2 text-[15px] text-white/70 hover:text-white">
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
              {text.back}
            </Link>
            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p className="flex flex-wrap items-center gap-3 font-mono text-[13px] uppercase tracking-wider text-[#5fd8ff]">
                  <time dateTime={article.date}>{formatNewsDate(article.date, locale)}</time>
                  {!translated && (
                    <span lang={locale} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 normal-case tracking-normal text-white/75">
                      <Globe aria-hidden className="size-3.5" />
                      {fmt(text.onlyIn, { language: languageName })}
                    </span>
                  )}
                </p>
                <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4.25rem)] font-medium leading-[1.0] tracking-[-0.02em]">{article.title}</h1>
                {article.lead && <p className="mt-6 max-w-[60ch] text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-relaxed text-white/75">{article.lead}</p>}
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10 lg:col-span-5">
                <NewsVisual media={media} year={year} sizes="(min-width: 1024px) 40vw, 100vw" priority />
              </div>
            </div>
          </div>
        </header>

        <div className="bg-[var(--paper)]">
          <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-24">
            <div className="job-prose max-w-[68ch] lg:col-span-8">{article.body && <RichText data={article.body} converters={converters(locale)} disableContainer />}</div>
            <aside lang={locale} className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <ShareButtons url={pageUrl} title={article.title ?? ""} text={text} />
              </div>
            </aside>
          </div>
        </div>
      </article>

      <nav aria-label={text.moreHeading} lang={locale} className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:pb-32">
          <div className="grid gap-4 border-t border-[#0b1620]/15 pt-8 sm:grid-cols-2">
            {older ? (
              <Link href={localizeHref(`/news/${older.slug}`, locale)} className="group rounded-[24px] bg-white p-6 ring-1 ring-[#0b1620]/8 transition-colors hover:bg-[#f3fbfe]">
                <span className="inline-flex items-center gap-2 text-[14px] text-muted-foreground">
                  <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
                  {text.previous}
                </span>
                <span className="mt-2 block font-display text-[1.25rem] font-medium leading-snug">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link href={localizeHref(`/news/${newer.slug}`, locale)} className="group rounded-[24px] bg-white p-6 text-right ring-1 ring-[#0b1620]/8 transition-colors hover:bg-[#f3fbfe]">
                <span className="inline-flex items-center gap-2 text-[14px] text-muted-foreground">
                  {text.next}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-2 block font-display text-[1.25rem] font-medium leading-snug">{newer.title}</span>
              </Link>
            )}
          </div>

          <h2 className="mt-20 font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-none">{text.moreHeading}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {more.map((n) => (
              <li key={n.slug}>
                <Link href={n.href} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-white ring-1 ring-[#0b1620]/8">
                    <NewsVisual media={n.media} year={n.year} sizes="(min-width: 768px) 30vw, 100vw" />
                  </div>
                  <time dateTime={n.date} className="mt-4 block font-mono text-[13px] uppercase tracking-wider text-[var(--link)]">
                    {n.dateLabel}
                  </time>
                  <h3 className="mt-2 font-display text-[1.375rem] font-medium leading-[1.15] decoration-1 underline-offset-[6px] group-hover:underline">{n.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
