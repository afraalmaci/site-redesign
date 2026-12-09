import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseBoard, type BoardCase } from "@/components/cases/case-board";
import { getCases, getCasesPage, getServices } from "@/lib/cms/queries";
import { toCase } from "@/lib/cms/to-blocks";
import { isLocale, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/cases`);

export async function generateMetadata({ params }: PageProps<"/[locale]/cases">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = await getCasesPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /cases: featured case and a grid, filterable by service. */
export default async function CasesOverview({ params }: PageProps<"/[locale]/cases">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [text, docs, services] = await Promise.all([getCasesPage(locale), getCases(locale), getServices(locale)]);
  const items: BoardCase[] = docs.map((d) => ({
    case: toCase(d, locale),
    services: (d.services ?? []).flatMap((s) => (typeof s === "object" ? [s.slug] : [])),
  }));
  const serviceOptions = services.map((s) => ({ slug: s.slug, title: s.title ?? s.slug }));

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-40 sm:px-8 lg:pb-28 lg:pt-52">
          <h1 className="font-display text-[clamp(3.25rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.025em]">{text.heading}</h1>
          <p className="mt-8 max-w-[52ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{text.intro}</p>
        </div>
      </section>
      <section id="cases" className="scroll-mt-24 bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:py-24">
          <CaseBoard items={items} services={serviceOptions} text={text} />
        </div>
      </section>
    </main>
  );
}
