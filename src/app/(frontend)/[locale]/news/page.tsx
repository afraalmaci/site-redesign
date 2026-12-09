import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { NewsBoard } from "@/components/news/news-board";
import { NewsVisual } from "@/components/news/news-visual";
import { getNewsList, getNewsPage } from "@/lib/cms/queries";
import { newsGroups, toNewsCard } from "@/lib/news";
import { isLocale, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/news`);

export async function generateMetadata({ params }: PageProps<"/[locale]/news">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = await getNewsPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /news: the latest article large, then all others, filterable by year. */
export default async function NewsPage({ params }: PageProps<"/[locale]/news">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [text, docs] = await Promise.all([getNewsPage(locale), getNewsList(locale)]);
  const { groups, groupOf } = newsGroups(docs, text.filterOlder);
  const [latest, ...rest] = docs.map((d) => toNewsCard(d, locale, groupOf));

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-40 sm:px-8 lg:pb-28 lg:pt-52">
          <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{text.eyebrow}</p>
          <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.025em]">{text.heading}</h1>
          <p className="mt-8 max-w-[52ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{text.intro}</p>

          {latest && (
            <Link href={latest.href} className="group mt-16 grid items-center gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[32px] bg-white/5 ring-1 ring-white/10 lg:col-span-7">
                <NewsVisual media={latest.media} year={latest.year} sizes="(min-width: 1024px) 55vw, 100vw" priority />
              </div>
              <div className="lg:col-span-5">
                <p className="flex items-center gap-3 font-mono text-[13px] uppercase tracking-wider">
                  <span className="rounded-full bg-[#5fd8ff] px-2.5 py-1 text-[var(--ink)]">{text.latest}</span>
                  <time dateTime={latest.date} className="text-white/60">
                    {latest.dateLabel}
                  </time>
                </p>
                <h2 className="mt-5 font-display text-[clamp(1.875rem,3vw,2.75rem)] font-medium leading-[1.05] decoration-2 underline-offset-[8px] group-hover:underline">
                  {latest.title}
                </h2>
                {latest.excerpt && <p className="mt-4 text-[17px] leading-relaxed text-white/70">{latest.excerpt}</p>}
                <span className="mt-6 inline-flex items-center gap-2 text-[16px] font-medium text-[#5fd8ff]">
                  {text.readMore}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      <section aria-label={text.eyebrow} className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:py-24">
          <NewsBoard items={rest} groups={groups} text={text} />
        </div>
      </section>
    </main>
  );
}
