import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/site/site-chrome";
import { isLocale, locales } from "@/i18n";

// The four languages are pre-built. Other first segments (/xyz) reach the isLocale check below and get the 404.
// No `dynamicParams = false` here: it would also apply to every page below, so new news, cases and
// vacancies from the CMS (and unknown addresses) would get Next's bare 404 instead of rendering.
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

/** Site chrome for every language (see SiteChrome). */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <SiteChrome locale={locale}>{children}</SiteChrome>;
}
