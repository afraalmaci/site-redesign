import { notFound, permanentRedirect } from "next/navigation";
import { isLocale } from "@/i18n";
import { getPayloadClient } from "@/lib/cms/queries";
import { sectionHref } from "@/lib/sections";

/** The locations are listed on the contact page; this address (a city page without its city) goes there. */
export default async function LocationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  await getPayloadClient(); // loads the current section addresses
  permanentRedirect(sectionHref(`/${locale}/contact#locations`, locale));
}
