import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ReferenceGrid } from "@/components/references/reference-grid";
import { getAbout, getReferences } from "@/lib/cms/queries";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/references`);

export async function generateMetadata({ params }: PageProps<"/[locale]/references">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const a = await getAbout(locale);
  return withSocial({
    title: `${a.referencesPageHeading} — Dekimo`,
    description: a.referencesPageIntro,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /references: every client logo from dekimo.com/references, searchable. */
export default async function ReferencesPage({ params }: PageProps<"/[locale]/references">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [a, items] = await Promise.all([getAbout(locale), getReferences()]);

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-16 pt-36 sm:px-8 lg:pb-24 lg:pt-44">
          <Link
            href={`${localizeHref("/about", locale)}#references`}
            className="inline-flex items-center gap-2 text-[15px] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden className="size-4" />
            {a.eyebrow}
          </Link>
          <h1 className="mt-8 font-display text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-[0.92] tracking-[-0.025em]">
            {a.referencesPageHeading}
          </h1>
          <p className="mt-8 max-w-[56ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">{a.referencesPageIntro}</p>
        </div>
      </section>

      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
          <ReferenceGrid items={items} labels={{ search: a.referencesSearch, count: a.referencesCount, countOne: a.referencesCountOne, none: a.referencesNone }} />
        </div>
      </section>
    </main>
  );
}
