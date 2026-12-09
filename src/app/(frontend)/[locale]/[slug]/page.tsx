import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n";
import { getPageSlugs } from "@/lib/cms/queries";
import { CmsPage, cmsMetadata } from "../cms-page";

/** Pre-build every published page in every language; new pages render on first request. */
export async function generateStaticParams() {
  const slugs = (await getPageSlugs()).filter((s) => s !== "home");
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  return cmsMetadata(slug, locale);
}

export default async function Page({ params }: PageProps<"/[locale]/[slug]">) {
  const { locale, slug } = await params;
  // The homepage lives at /[locale], not /[locale]/home.
  if (slug === "home" || !isLocale(locale)) notFound();
  return <CmsPage slug={slug} locale={locale} />;
}
