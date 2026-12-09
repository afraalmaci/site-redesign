import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { ContactTopics } from "@/components/contact/contact-topics";
import { CopyEmail } from "@/components/contact/copy-email";
import { ContactPeople, type Person } from "@/components/contact/contact-people";
import { LocationFinder, type FinderCity } from "@/components/contact/location-finder";
import { getContactPage, getOfficeUnits, getService, getServices } from "@/lib/cms/queries";
import { fmt } from "@/lib/labels";
import { toMedia } from "@/lib/cms/to-blocks";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/contact`);

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = await getContactPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

const unitOrder = { development: 0, partner: 1, consultancy: 2, lab: 3 } as const;

/** /contact: general address, the right person per topic, and every location. */
export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [text, list, offices] = await Promise.all([getContactPage(locale), getServices(locale), getOfficeUnits(locale)]);
  // Full service docs (contacts with persons and portraits).
  const services = (await Promise.all(list.map((s) => getService(s.slug, locale)))).filter((s) => !!s);

  const topics = [
    ...services.map((s) => {
      const photo = toMedia(s.pageImage ?? s.image, s.title ?? "");
      const people: Person[] = (s.contacts ?? []).flatMap((r) =>
        typeof r.contact === "object" && r.contact && typeof r.office === "object" && r.office
          ? [
              {
                id: r.id ?? `${s.slug}-${r.contact.id}`,
                name: r.contact.name,
                city: r.office.city ?? "",
                phone: r.contact.phone || r.phone || null,
                email: r.contact.email,
                photo: toMedia(r.contact.photo).src ?? null,
              },
            ]
          : [],
      );
      return {
        key: s.slug,
        label: s.title ?? s.slug,
        panel: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-4">
              {photo.src && (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-white/10">
                  <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/70 via-transparent" />
                  <h3 className="absolute inset-x-6 bottom-5 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight">{s.title}</h3>
                </div>
              )}
              {s.summary && <p className="mt-6 text-[17px] leading-relaxed text-white/70">{s.summary}</p>}
              <Link
                href={localizeHref(`/services/${s.slug}`, locale)}
                className="group mt-5 inline-flex items-center gap-1.5 text-[16px] text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                {text.serviceLink}
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="min-w-0 lg:col-span-8">
              <p className="text-[15px] text-white/55">{fmt(text.routerIntro, { title: s.title ?? "" })}</p>
              <div className="mt-4">
                <ContactPeople people={people} text={text} />
              </div>
            </div>
          </div>
        ),
      };
    }),
    {
      key: "jobs",
      label: text.jobsTab,
      panel: (
        <div className="max-w-[48ch]">
          <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight">{text.jobsHeading}</h3>
          <p className="mt-4 text-[17px] leading-relaxed text-white/70">{text.jobsBody}</p>
          <Link href={localizeHref("/careers", locale)} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]">
            {text.jobsCta}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      ),
    },
  ];

  const cities: FinderCity[] = offices
    .filter((o) => (o.units ?? []).length > 0 && typeof o.lat === "number" && typeof o.lon === "number")
    .map((o) => ({
      slug: o.slug,
      href: localizeHref(`/locations/${o.slug}`, locale),
      city: o.city ?? "",
      country: o.country ?? "",
      lat: o.lat as number,
      lon: o.lon as number,
      units: (o.units ?? [])
        .map((u) => ({
          id: u.id ?? `${o.slug}-${u.name}`,
          name: u.name,
          type: u.type,
          address: u.address ?? null,
          phone: u.phone ?? null,
          person: typeof u.contact === "object" && u.contact ? { name: u.contact.name, email: u.contact.email } : null,
        }))
        .sort((x, y) => unitOrder[x.type] - unitOrder[y.type]),
    }))
    .sort((x, y) => x.city.localeCompare(y.city, locale));
  const countries = Array.from(new Set(cities.map((c) => c.country))).sort((x, y) => x.localeCompare(y, locale));

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-24 pt-40 sm:px-8 lg:pb-32 lg:pt-52">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-8">
              <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{text.eyebrow}</p>
              <h1 className="mt-6 font-display text-[clamp(3.25rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.025em]">{text.heading}</h1>
              <p className="mt-8 max-w-[56ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{text.intro}</p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-7">
                <p className="flex items-center gap-2 text-[15px] text-white/60">
                  <Mail aria-hidden className="size-4 text-[#5fd8ff]" />
                  {text.generalLabel}
                </p>
                <a
                  href={`mailto:${text.generalEmail}`}
                  className="mt-3 block break-all font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-medium leading-tight underline decoration-white/30 underline-offset-[6px] hover:decoration-white"
                >
                  {text.generalEmail}
                </a>
                <CopyEmail email={text.generalEmail} copy={text.copy} copied={text.copied} className="mt-5" />
              </div>
            </div>
          </div>

          <h2 className="mt-24 border-t border-white/15 pt-8 font-display text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.015em]">{text.routerHeading}</h2>
          <div className="mt-8">
            <ContactTopics topics={topics} label={text.routerHeading} />
          </div>
        </div>
      </section>

      <section id="locations" aria-labelledby="loc-title" className="scroll-mt-20 bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <h2 id="loc-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {text.locationsHeading}
            </h2>
            <p className="max-w-[44ch] text-[17px] text-[#2a333b]">
              {text.locationsIntro} {text.locationsHint}
            </p>
          </div>
          <div className="mt-10">
            <LocationFinder cities={cities} countries={countries} defaultCity="gent" text={text} />
          </div>
        </div>
      </section>
    </main>
  );
}
