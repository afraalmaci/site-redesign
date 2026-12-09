import { notFound } from "next/navigation";
import { isLocale } from "@/i18n";
import { CmsPage, cmsMetadata } from "./cms-page";

// Check the language here too: the layout's check runs alongside the page, so an address like
// /images/x.png or /v5 would otherwise reach the database with "images" as the language (a 500).
export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return cmsMetadata("home", locale);
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CmsPage slug="home" locale={locale} />;
}
