import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { ArrowLeft, ArrowRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CityMap, type CityPin } from "@/components/locations/city-map";
import { Reveal } from "@/components/shared/motion";
import { NewsVisual } from "@/components/news/news-visual";
import {
  getContactPage,
  getJobs,
  getLocationPage,
  getNewsList,
  getOffice,
  getOfficeStoryLocales,
  getOfficeUnits,
  resolveItem
} from "@/lib/cms/queries";
import { toMedia } from "@/lib/cms/to-blocks";
import { fmt } from "@/lib/labels";
import { toNewsCard } from "@/lib/news";
import { cn } from "@/lib/utils";
import { anchor } from "@/lib/anchor";
import type { Contact } from "@/payload-types";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { itemUrl, sectionHref } from "@/lib/sections";
import { absoluteUrl, withSocial } from "@/lib/seo";
import { breadcrumbs, JsonLd, orgRef, postalAddress } from "@/lib/structured-data";

const path = (l: Locale, slug: string) => sectionHref(`/${l}/locations/${slug}`);
const unitOrder = { development: 0, partner: 1, consultancy: 2, lab: 3 } as const;
const dot = { development: "bg-[#00a3cc]", consultancy: "bg-[#0b1620]", lab: "bg-[#7a8a96]", partner: "bg-[#c9a227]" } as const;
const tel = (p: string) => `tel:${p.replace(/\(0\)/g, "").replace(/[^\d+]/g, "")}`;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return (await getOfficeUnits(params.locale)).filter((o) => (o.units ?? []).length).map((o) => ({ city: itemUrl("locations", o.slug!, params.locale) }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/locations/[city]">): Promise<Metadata> {
  const { locale, city: segment } = await params;
  const slug = (isLocale(locale) && (await resolveItem("locations", segment, locale))?.key) || segment;
  if (!isLocale(locale)) return {};
  const [office, text] = await Promise.all([getOffice(slug, locale), getLocationPage(locale)]);
  if (!office?.units?.length) return {};
  const vars = { city: office.city ?? "", country: office.country ?? "", units: office.units.map((u) => u.name).join(", ") };
  return withSocial({
    title: `${fmt(text.metaTitle, vars)} — Dekimo`,
    description: fmt(text.metaDescription, vars),
    alternates: {
      canonical: path(locale, slug),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l, slug)])), "x-default": path("en", slug) },
    },
  }, locale);
}

/** /locations/[city]: every Dekimo unit in one city, with its story, address and contact; then jobs and news. */
export default async function LocationPage({ params }: PageProps<"/[locale]/locations/[city]">) {
  const { locale, city: segment } = await params;
  if (!isLocale(locale)) notFound();
  // The address may be the item's key or its address in another language: send it to this language's.
  const item = await resolveItem("locations", segment, locale);
  if (!item) notFound();
  if (!item.canonical) permanentRedirect(item.href);
  const slug = item.key;
  const [office, text, contact, offices, jobs, news, own] = await Promise.all([
    getOffice(slug, locale),
    getLocationPage(locale),
    getContactPage(locale),
    getOfficeUnits(locale),
    getJobs(locale),
    getNewsList(locale),
    locale === "en" ? Promise.resolve(null) : getOfficeStoryLocales(slug, locale),
  ]);
  if (!office?.units?.length) notFound();

  const city = office.city ?? "";
  const units = [...office.units].sort((a, b) => unitOrder[a.type] - unitOrder[b.type]);
  const typeLabel = { development: contact.unitDevelopment, consultancy: contact.unitConsultancy, lab: contact.unitLab, partner: contact.unitPartner };
  const english = new Intl.DisplayNames([locale], { type: "language" }).of("en") ?? "English";

  const listed = offices
    .filter((o) => (o.units ?? []).length && typeof o.lat === "number" && typeof o.lon === "number")
    .sort((a, b) => (a.city ?? "").localeCompare(b.city ?? "", locale));
  const pins: CityPin[] = listed.map((o) => ({
    slug: o.slug,
    city: o.city ?? "",
    lat: o.lat as number,
    lon: o.lon as number,
    href: localizeHref(`/locations/${o.slug}`, locale),
  }));
  const i = listed.findIndex((o) => o.slug === slug);
  const prev = listed[(i - 1 + listed.length) % listed.length];
  const next = listed[(i + 1) % listed.length];

  const cityJobs = jobs.filter((j) => j.officeId === office.id);
  const cityNews = news
    .filter((n) => (n.offices ?? []).some((o) => (typeof o === "object" ? o.id : o) === office.id))
    .slice(0, 3)
    .map((n) => toNewsCard(n, locale));

  // Structured data: each Dekimo unit in this city (address, phone, map position).
  const ld = [
    ...units.map((u) => ({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: u.name,
      // Partners (e.g. Pars Pro Toto) work with Dekimo but are not part of it.
      parentOrganization: u.type === "partner" ? undefined : orgRef,
      address: postalAddress(u.address, office.city, office.country),
      telephone: u.phone || undefined,
      email: u.email || undefined,
      geo:
        typeof office.lat === "number" && typeof office.lon === "number"
          ? { "@type": "GeoCoordinates", latitude: office.lat, longitude: office.lon }
          : undefined,
      url: absoluteUrl(path(locale, slug)),
    })),
    // /locations itself redirects to the list on the contact page, so the crumb goes there.
    await breadcrumbs(locale, "locations", `${sectionHref(`/${locale}/contact`)}#locations`, { name: city, path: path(locale, slug) }),
  ];

  return (
    <main id="main">
      <JsonLd data={ld} />
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto grid max-w-[90rem] gap-12 px-5 pb-20 pt-36 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24 lg:pt-44">
          <div className="lg:col-span-7">
            <Link
              href={`${localizeHref("/contact", locale)}?city=${slug}#locations`}
              className="group inline-flex items-center gap-2 text-[15px] text-white/70 hover:text-white"
            >
              <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
              {text.allLocations}
            </Link>
            <p className="mt-10 font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">
              {text.eyebrow} · {office.country}
            </p>
            <h1 className="mt-4 font-display text-[clamp(3.5rem,10vw,8.5rem)] font-medium leading-[0.88] tracking-[-0.03em]">{city}</h1>
            <p className="mt-8 text-[clamp(1.125rem,1.6vw,1.375rem)] text-white/75">
              {units.length === 1 ? text.unitsOne : fmt(text.unitsMany, { count: units.length })}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {units.map((u) => (
                <li key={u.id}>
                  <a
                    href={`#${anchor(u.name)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-[15px] ring-1 ring-white/15 transition-colors hover:bg-white/15"
                  >
                    <span aria-hidden className={cn("size-2 rounded-full", u.type === "consultancy" ? "bg-white" : dot[u.type])} />
                    {u.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[32px] bg-[var(--ink)] ring-1 ring-white/10">
              <CityMap cities={pins} active={slug} />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-12 sm:px-8 lg:py-16">
          {units.map((u, idx) => {
            const person = typeof u.contact === "object" && u.contact ? (u.contact as Contact) : null;
            const photo = person ? toMedia(person.photo) : null;
            const translated = !own || own.has(u.id ?? "");
            return (
              <Reveal key={u.id}>
                <section id={anchor(u.name)} aria-labelledby={`unit-title-${u.id}`} className={cn("grid scroll-mt-28 gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20", idx > 0 && "border-t border-[#0b1620]/15")}>
                  <div className="lg:col-span-7">
                    <p className="flex items-center gap-2 text-[14px] text-muted-foreground">
                      <span aria-hidden className={cn("size-2 rounded-full", dot[u.type])} />
                      {typeLabel[u.type]}
                    </p>
                    <h2 id={`unit-title-${u.id}`} className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.0] tracking-[-0.015em]">
                      {u.name}
                    </h2>
                    {!translated && (
                      <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0b1620]/[0.06] px-3 py-1 text-[13px] text-muted-foreground">
                        <Globe aria-hidden className="size-3.5" />
                        {fmt(text.onlyIn, { language: english })}
                      </p>
                    )}
                    {u.story && (
                      <div lang={translated ? undefined : "en"} className="job-prose mt-8 max-w-[64ch]">
                        <RichText data={u.story} disableContainer />
                      </div>
                    )}
                  </div>
                  <aside className="lg:col-span-5">
                    <div className="rounded-[28px] bg-white p-6 ring-1 ring-[#0b1620]/8 sm:p-8 lg:sticky lg:top-28">
                      <p className="font-mono text-[13px] uppercase tracking-wider text-[var(--link)]">{text.contactHeading}</p>
                      {u.address ? (
                        <p className="mt-3 whitespace-pre-line text-[18px] leading-snug">{u.address}</p>
                      ) : (
                        <p className="mt-3 text-[17px] italic text-muted-foreground">{contact.addressSoon}</p>
                      )}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {u.phone && (
                          <a href={tel(u.phone)} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0b1620]/15 px-4 text-[15px] transition-colors hover:border-[#0b1620]/40">
                            <Phone aria-hidden className="size-4" />
                            <span className="sr-only">{contact.phone} </span>
                            {u.phone}
                          </a>
                        )}
                        {u.address && (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${u.name}, ${u.address.replace(/\n/g, ", ")}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-4 text-[15px] text-white transition-colors hover:bg-[#1b2a36]"
                          >
                            <MapPin aria-hidden className="size-4" />
                            {contact.directions}
                          </a>
                        )}
                      </div>
                      {person && (
                        <div className="mt-6 flex items-center gap-4 border-t border-[#0b1620]/10 pt-6">
                          {photo?.src && <Image src={photo.src} alt="" width={64} height={64} className="size-14 shrink-0 rounded-full object-cover object-top" />}
                          <div className="min-w-0">
                            <p className="text-[13px] text-muted-foreground">{text.yourContact}</p>
                            <p className="font-display text-[1.25rem] font-medium leading-tight">{person.name}</p>
                            <a href={`mailto:${person.email}`} className="mt-1 flex min-w-0 items-center gap-1.5 text-[15px] text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-4">
                              <Mail aria-hidden className="size-4 shrink-0" />
                              <span className="sr-only">{contact.email} </span>
                              <span className="truncate">{person.email}</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </aside>
                </section>
              </Reveal>
            );
          })}
        </div>
      </div>

      <section aria-labelledby="jobs-title" className="bg-[var(--ink)] text-white" data-tone="dark">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
          <h2 id="jobs-title" className="font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {fmt(text.jobsHeading, { city })}
          </h2>
          {cityJobs.length ? (
            <>
              <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                {cityJobs.slice(0, 8).map((j) => (
                  <li key={j.id}>
                    <Link href={localizeHref(`/careers/${j.slug}`, locale)} className="group flex items-center justify-between gap-6 py-5">
                      <span lang={j.language ?? undefined} className="text-[clamp(1.125rem,1.6vw,1.375rem)] decoration-1 underline-offset-[6px] group-hover:underline">
                        {j.title}
                      </span>
                      <ArrowRight aria-hidden className="size-5 shrink-0 text-[#5fd8ff] transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={`${localizeHref("/careers", locale)}?city=${encodeURIComponent(city)}`}
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]"
              >
                {cityJobs.length === 1 ? fmt(text.jobsCityOne, { city }) : fmt(text.jobsCity, { count: cityJobs.length, city })}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </>
          ) : (
            <>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-white/70">{fmt(text.jobsEmpty, { city })}</p>
              <Link href={localizeHref("/careers", locale)} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]">
                {text.jobsAll}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </>
          )}
        </div>
      </section>

      <div className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-28">
          {cityNews.length > 0 && (
            <section aria-labelledby="news-title" className="mb-20">
              <h2 id="news-title" className="font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-none">
                {fmt(text.newsHeading, { city })}
              </h2>
              <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
                {cityNews.map((n) => (
                  <li key={n.slug}>
                    <Link href={n.href} className="group block">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-white ring-1 ring-[#0b1620]/8">
                        <NewsVisual media={n.media} year={n.year} sizes="(min-width: 768px) 30vw, 100vw" />
                      </div>
                      <time dateTime={n.date} className="mt-4 block font-mono text-[13px] uppercase tracking-wider text-[var(--link)]">
                        {n.dateLabel}
                      </time>
                      <h3 className="mt-2 font-display text-[1.375rem] font-medium leading-[1.15] decoration-1 underline-offset-[6px] group-hover:underline">{n.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label={text.allLocations} className="grid gap-4 sm:grid-cols-2">
            <Link href={localizeHref(`/locations/${prev.slug}`, locale)} className="group rounded-[24px] bg-white p-6 ring-1 ring-[#0b1620]/8 transition-colors hover:bg-[#f3fbfe]">
              <span className="inline-flex items-center gap-2 text-[14px] text-muted-foreground">
                <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
                {text.previous}
              </span>
              <span className="mt-2 block font-display text-[1.75rem] font-medium leading-none">{prev.city}</span>
            </Link>
            <Link href={localizeHref(`/locations/${next.slug}`, locale)} className="group rounded-[24px] bg-white p-6 text-right ring-1 ring-[#0b1620]/8 transition-colors hover:bg-[#f3fbfe]">
              <span className="inline-flex items-center gap-2 text-[14px] text-muted-foreground">
                {text.next}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-2 block font-display text-[1.75rem] font-medium leading-none">{next.city}</span>
            </Link>
          </nav>
        </div>
      </div>
    </main>
  );
}
