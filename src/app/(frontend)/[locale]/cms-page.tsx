import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RenderBlocks, type BlockRegistry } from "@/blocks/render-blocks";
import { HeroBuild } from "@/v5/blocks/hero-build";
import { Statement } from "@/v2/blocks/statement";
import { ServicesShowcase } from "@/v2/blocks/services-showcase";
import { CaseFeature } from "@/v2/blocks/case-feature";
import { CompanyFilmSection } from "@/components/film/company-film-section";
import { getLabels, getMapCities, getPage } from "@/lib/cms/queries";
import { toBlocks } from "@/lib/cms/to-blocks";
import { locales, type Locale } from "@/i18n";
import { withSocial } from "@/lib/seo";

/** Payload block slug → component. */
const registry: BlockRegistry = {
  heroBuild: HeroBuild,
  statement: Statement,
  servicesShowcase: ServicesShowcase,
  caseFeature: CaseFeature,
  companyFilm: CompanyFilmSection,
};

/** Renders a Payload page; shared by the homepage and /[locale]/[slug]. */
export async function CmsPage({ slug, locale }: { slug: string; locale: Locale }) {
  const [page, labels, mapCities] = await Promise.all([getPage(slug, locale), getLabels(locale), getMapCities(locale)]);
  if (!page) notFound();
  return (
    <main id="main">
      <RenderBlocks blocks={toBlocks(page.layout, locale, { labels, mapCities })} registry={registry} />
    </main>
  );
}

export async function cmsMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const page = await getPage(slug, locale);
  if (!page) return {};
  const path = (l: Locale) => (slug === "home" ? `/${l}` : `/${l}/${slug}`);
  return withSocial({
    title: page.meta?.title || `${page.title} — Dekimo`,
    description: page.meta?.description || undefined,
    // Tell search engines about the other language versions of this page.
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}
