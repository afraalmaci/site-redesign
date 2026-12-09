import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { LivePreviewListener } from "@/components/preview/live-preview-listener";
import { SiteChrome } from "@/components/site/site-chrome";
import { isLocale, locales } from "@/i18n";
import { JsonLd, siteGraph } from "@/lib/structured-data";

// The four languages are pre-built. Other first segments (/xyz) reach the isLocale check below and get the 404.
// No `dynamicParams = false` here: it would also apply to every page below, so new news, cases and
// vacancies from the CMS (and unknown addresses) would get Next's bare 404 instead of rendering.
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

/** Site chrome for every language (see SiteChrome). */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      {/* The company and the website, for search engines and AI assistants (see structured-data.tsx). */}
      <JsonLd data={await siteGraph(locale)} />
      <SiteChrome locale={locale}>{children}</SiteChrome>
      {/* Drafts are being previewed (admin live preview): refresh on each save. */}
      {(await draftMode()).isEnabled && <LivePreviewListener />}
    </>
  );
}
