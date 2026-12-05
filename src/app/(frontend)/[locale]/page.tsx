import type { Locale } from "@/i18n";
import { CmsPage, cmsMetadata } from "./cms-page";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  return cmsMetadata("home", locale as Locale);
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  return <CmsPage slug="home" locale={locale as Locale} />;
}
