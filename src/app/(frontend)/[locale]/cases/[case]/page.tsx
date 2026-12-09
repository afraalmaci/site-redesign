import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { Reveal } from "@/components/shared/motion";
import { CaseVisual } from "@/components/cases/case-visual";
import { getCase, getCases, getCasesPage, resolveItem } from "@/lib/cms/queries";
import { toCase, toMedia } from "@/lib/cms/to-blocks";
import type { Case } from "@/payload-types";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { itemUrl, sectionHref } from "@/lib/sections";
import { absoluteUrl, shareImages, withSocial } from "@/lib/seo";
import { absoluteFileUrl, breadcrumbs, JsonLd, orgRef } from "@/lib/structured-data";

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return (await getCases(params.locale)).map((c) => ({ case: itemUrl("cases", c.slug!, params.locale) }));
}

const path = (l: Locale, slug: string) => sectionHref(`/${l}/cases/${slug}`);

export async function generateMetadata({ params }: PageProps<"/[locale]/cases/[case]">): Promise<Metadata> {
  const { locale, case: segment } = await params;
  const slug = (isLocale(locale) && (await resolveItem("cases", segment, locale))?.key) || segment;
  if (!isLocale(locale)) return {};
  const doc = await getCase(slug, locale);
  if (!doc) return {};
  return withSocial({
    title: `${doc.client}: ${doc.title} — Dekimo`,
    description: doc.summary ?? undefined,
    // Share preview: the product photo, else the client logo, else the site picture.
    openGraph: { images: shareImages(toMedia(doc.image ?? doc.logo).src) },
    alternates: {
      canonical: path(locale, slug),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l, slug)])), "x-default": path("en", slug) },
    },
  }, locale);
}

type StoryRow = NonNullable<Case["sections"]>[number];

function StorySection({ s, i }: { s: StoryRow; i: number }) {
  return (
    <Reveal>
      <section aria-labelledby={`s-${i}`} className="grid gap-4 border-t border-[#0b1620]/15 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-4">
          <p className="font-mono text-[14px] text-[var(--link)]">{String(i + 1).padStart(2, "0")}</p>
          <h2 id={`s-${i}`} className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium leading-[1.05]">
            {s.title}
          </h2>
        </div>
        <div className="job-prose max-w-[64ch] lg:col-span-8">{s.body && <RichText data={s.body} />}</div>
      </section>
    </Reveal>
  );
}

/** One case as a story: header, sections (client, challenge, what we did, result), next case. */
export default async function CasePage({ params }: PageProps<"/[locale]/cases/[case]">) {
  const { locale, case: segment } = await params;
  if (!isLocale(locale)) notFound();
  // The address may be the item's key or its address in another language: send it to this language's.
  const item = await resolveItem("cases", segment, locale);
  if (!item) notFound();
  if (!item.canonical) permanentRedirect(item.href);
  const slug = item.key;
  const [doc, all, text] = await Promise.all([getCase(slug, locale), getCases(locale), getCasesPage(locale)]);
  if (!doc) notFound();

  const c = toCase(doc, locale);
  const index = all.findIndex((d) => d.id === doc.id);
  const next = all.length > 1 ? toCase(all[(index + 1) % all.length], locale) : null;
  const services = (doc.services ?? []).flatMap((s) => (typeof s === "object" ? [s] : []));
  const sections = (doc.sections ?? []).filter((s) => s.title);
  const quote = doc.quote?.text ? doc.quote : null;
  const video = doc.video?.url ? doc.video : null;
  // The quote sits between the story's first and second half.
  const split = Math.ceil(sections.length / 2);

  // Structured data: the case study (about the client), and where it sits in the site.
  const photo = toMedia(doc.image ?? doc.logo);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${doc.client}: ${doc.title}`,
      description: doc.summary ?? undefined,
      image: "src" in photo && photo.src ? [absoluteFileUrl(photo.src)] : undefined,
      about: { "@type": "Organization", name: doc.client },
      inLanguage: locale,
      url: absoluteUrl(path(locale, slug)),
      mainEntityOfPage: absoluteUrl(path(locale, slug)),
      author: orgRef,
      publisher: orgRef,
    },
    await breadcrumbs(locale, "cases", sectionHref(`/${locale}/cases`), { name: `${doc.client}: ${doc.title}`, path: path(locale, slug) }),
  ];

  return (
    <main id="main">
      <JsonLd data={ld} />
      {/* Header */}
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-16 pt-32 sm:px-8 lg:pb-20 lg:pt-40">
          <Link href={localizeHref("/cases", locale)} className="group inline-flex items-center gap-2 text-[15px] text-white/70 hover:text-white">
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
            {text.allCases}
          </Link>
          <p className="mt-10 flex flex-wrap items-center gap-3 font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">
            <span>{c.client}</span>
            <span aria-hidden className="h-px w-8 bg-[#5fd8ff]/50" />
            <span>{c.sector}</span>
          </p>
          <h1 className="mt-5 max-w-[22ch] font-display text-[clamp(2.5rem,5.5vw,5rem)] font-medium leading-[0.95] tracking-[-0.02em]">{c.title}</h1>
          <p className="mt-8 max-w-[60ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">{c.summary}</p>

          <div className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[32px] bg-white sm:aspect-[20/9]">
            <CaseVisual c={c} sizes="(min-width: 1440px) 1376px, 100vw" priority />
          </div>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            {c.highlights.length > 0 && (
              <ul className="flex flex-wrap gap-3">
                {c.highlights.map((h) => (
                  <li key={h}>
                    <LiquidGlass tone="dark" radius={999} className="px-5 py-2.5 text-[15px]">
                      {h}
                    </LiquidGlass>
                  </li>
                ))}
              </ul>
            )}
            {services.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] lg:justify-end">
                <span className="text-white/60">{text.services}:</span>
                {services.map((s) => (
                  <Link key={s.id} href={localizeHref(`/services/${s.slug}`, locale)} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Story */}
      {sections.length > 0 && (
        <div className="bg-[var(--paper)]">
          <div className="mx-auto max-w-[90rem] px-5 py-12 sm:px-8 lg:py-20">
            {sections.slice(0, split).map((s, i) => (
              <StorySection key={s.id} s={s} i={i} />
            ))}
            {quote && (
              <Reveal>
                <figure className="border-t border-[#0b1620]/15 py-16 lg:py-24">
                  <blockquote className="max-w-[28ch] font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.01em]">
                    <span aria-hidden className="text-[#00a3cc]">“</span>
                    {quote.text}
                    <span aria-hidden className="text-[#00a3cc]">”</span>
                  </blockquote>
                  {quote.author && <figcaption className="mt-6 text-[16px] text-muted-foreground">— {quote.author}</figcaption>}
                </figure>
              </Reveal>
            )}
            {sections.slice(split).map((s, i) => (
              <StorySection key={s.id} s={s} i={i + split} />
            ))}
            {video && (
              <div className="border-t border-[#0b1620]/15 pt-10">
                <a
                  href={video.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 rounded-full bg-[var(--ink)] py-2 pl-2 pr-6 text-[16px] font-medium text-white transition-colors hover:bg-[#1c3346]"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-white text-[var(--ink)]">
                    <Play aria-hidden className="size-4 translate-x-px fill-current" />
                  </span>
                  {video.label || video.url}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Next case + contact */}
      <section data-tone="dark" className="bg-[var(--ink)] text-white">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:py-28">
          {next && (
            <Link href={next.href} className="group relative overflow-hidden rounded-[32px] bg-white/[0.06] ring-1 ring-white/10 lg:col-span-7">
              <div className="relative aspect-[16/9] overflow-hidden bg-white">
                <CaseVisual c={next} sizes="(min-width: 1024px) 55vw, 100vw" />
              </div>
              <div className="p-6 sm:p-8">
                <p className="flex items-center gap-2 text-[15px] text-[#5fd8ff]">
                  {text.nextCase}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </p>
                <p className="mt-3 text-[15px] text-white/60">
                  {next.client} · {next.sector}
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-medium leading-[1.08]">{next.title}</h2>
              </div>
            </Link>
          )}
          <div className="flex flex-col justify-end rounded-[32px] bg-[radial-gradient(80%_80%_at_100%_0%,rgb(0_204_255/0.25),transparent)] p-6 ring-1 ring-white/10 sm:p-8 lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1]">{text.ctaHeading}</h2>
            <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-white/75">{text.ctaBody}</p>
            <Link
              href={localizeHref("/contact", locale)}
              className="mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-white px-6 text-[16px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]"
            >
              {text.ctaLabel}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
