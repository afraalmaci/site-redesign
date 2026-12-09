import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { RevealLi } from "@/components/shared/motion";
import { OpenOnHash } from "@/components/shared/open-on-hash";
import { PlainText } from "@/components/shared/plain-text";
import { ServiceContacts } from "@/components/services/service-contacts";
import { CaseFeature } from "@/v2/blocks/case-feature";
import { getAbout, getCasesForService, getLabels, getService, getServices, getServicesPage, resolveItem } from "@/lib/cms/queries";
import { toCase, toMedia } from "@/lib/cms/to-blocks";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { fmt } from "@/lib/labels";
import { certificateHref } from "@/lib/certificates";
import { itemUrl, sectionHref } from "@/lib/sections";
import { absoluteUrl, shareImages, withSocial } from "@/lib/seo";
import { absoluteFileUrl, breadcrumbs, JsonLd, orgRef } from "@/lib/structured-data";

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return (await getServices(params.locale)).map((s) => ({ service: itemUrl("services", s.slug!, params.locale) }));
}

const path = (l: Locale, slug: string) => sectionHref(`/${l}/services/${slug}`);

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[service]">): Promise<Metadata> {
  const { locale, service: segment } = await params;
  const slug = (isLocale(locale) && (await resolveItem("services", segment, locale))?.key) || segment;
  if (!isLocale(locale)) return {};
  const s = await getService(slug, locale);
  if (!s) return {};
  return withSocial({
    title: `${s.title} — Dekimo`,
    description: s.summary ?? undefined,
    // Share preview: the page photo, else the site picture.
    openGraph: { images: shareImages(toMedia(s.pageImage ?? s.image).src) },
    alternates: {
      canonical: path(locale, slug),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l, slug)])), "x-default": path("en", slug) },
    },
  }, locale);
}

/** One service: what it is, what it covers, proof, and who to call. */
export default async function ServicePage({ params }: PageProps<"/[locale]/services/[service]">) {
  const { locale, service: segment } = await params;
  if (!isLocale(locale)) notFound();
  // The address may be the item's key or its address in another language: send it to this language's.
  const item = await resolveItem("services", segment, locale);
  if (!item) notFound();
  if (!item.canonical) permanentRedirect(item.href);
  const slug = item.key;
  const [service, all, text, labels] = await Promise.all([
    getService(slug, locale),
    getServices(locale),
    getServicesPage(locale),
    getLabels(locale),
  ]);
  if (!service) notFound();
  const cases = (await getCasesForService(service.id, locale)).map((c) => toCase(c, locale));

  const index = all.findIndex((s) => s.id === service.id);
  const media = toMedia(service.pageImage ?? service.image, service.title ?? "");
  const paragraphs = (service.intro ?? "").split(/\n\s*\n/).filter(Boolean);
  const caps = service.capabilities ?? [];
  const facts = service.facts ?? [];
  const contacts = service.contacts ?? [];
  const others = all.filter((s) => s.id !== service.id);
  // dekimo.com has the vision under Consultancy; here it lives on /about, so Consultancy links to it.
  const about = slug === "consultancy" ? await getAbout(locale) : null;
  const visionLead = about?.visionBody.split(/\n\s*\n/)[0];

  // Structured data: the service, offered by Dekimo, and where it sits in the site.
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.summary ?? undefined,
      image: "src" in media && media.src ? absoluteFileUrl(media.src) : undefined,
      url: absoluteUrl(path(locale, slug)),
      provider: orgRef,
    },
    await breadcrumbs(locale, "services", sectionHref(`/${locale}/services`), { name: service.title ?? "", path: path(locale, slug) }),
  ];

  return (
    <main id="main">
      <JsonLd data={ld} />
      {/* Top */}
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-48 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-40">
          <Link href={localizeHref("/services", locale)} className="group inline-flex items-center gap-2 text-[15px] text-white/70 hover:text-white">
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
            {text.allServices}
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[14px] text-[#5fd8ff]">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span aria-hidden className="h-px w-8 bg-[#5fd8ff]/50" />
                <span className="uppercase tracking-wider">{service.title}</span>
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,5rem)] font-medium leading-[0.95] tracking-[-0.02em]">
                {service.headline || service.summary}
              </h1>
              <div className="mt-8 max-w-[60ch] space-y-4 text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">
                {paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              {(service.links ?? []).length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-3">
                  {service.links!.map((l) => (
                    <li key={l.id}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[16px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]"
                      >
                        {l.label}
                        <ArrowUpRight aria-hidden className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {media.src && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-white/5">
                  <Image src={media.src} alt={media.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                </div>
              </div>
            )}
          </div>

          {facts.length > 0 && (
            <dl className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => {
                const href = certificateHref(f.value);
                const value = (
                  <span className="flex items-start justify-between gap-3 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-none">
                    {f.value}
                    {href && <ArrowRight aria-hidden className="mt-1 size-5 shrink-0 text-[#5fd8ff] transition-transform group-hover:translate-x-1" />}
                  </span>
                );
                return (
                  <LiquidGlass key={f.id} tone="dark" radius={24} className={href ? "transition-transform duration-300 hover:scale-[1.02]" : "px-6 py-5"}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      {href ? (
                        <Link href={localizeHref(href, locale)} className="group block px-6 py-5">
                          {value}
                          <span className="mt-2 block text-[15px] leading-snug text-white/70">{f.label}</span>
                        </Link>
                      ) : (
                        <>
                          {value}
                          <span className="mt-2 block text-[15px] leading-snug text-white/70">{f.label}</span>
                        </>
                      )}
                    </dd>
                  </LiquidGlass>
                );
              })}
            </dl>
          )}
        </div>
      </section>

      {/* Capabilities */}
      {caps.length > 0 && (
        <section aria-labelledby="caps-title" className="bg-[var(--paper)]">
          <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
            <h2 id="caps-title" className="border-t border-foreground pt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {text.capabilitiesHeading}
            </h2>
            <ol className="mt-12">
              {caps.map((c, i) => (
                <RevealLi
                  key={c.id}
                  id={c.key ?? undefined}
                  className="grid scroll-mt-28 gap-4 border-t border-[#0b1620]/15 py-10 lg:grid-cols-12 lg:gap-8"
                >
                  <span aria-hidden className="font-mono text-[14px] text-[var(--link)] lg:col-span-1 lg:pt-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.125rem)] font-medium leading-tight lg:col-span-4">{c.label}</h3>
                  <div className="lg:col-span-7">
                    {c.description && <p className="max-w-[60ch] text-[17px] leading-relaxed text-[#2a333b]">{c.description}</p>}
                    {(c.points ?? []).length > 0 && (
                      <ul className="mt-5 grid gap-x-8 gap-y-2 text-[15px] text-muted-foreground sm:grid-cols-2">
                        {c.points!.map((p) => (
                          <li key={p.id} className="flex gap-3">
                            <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[#00a3cc]" />
                            {p.label}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.details && (
                      <details className="group mt-6">
                        <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full text-[16px] font-medium text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--link)] [&::-webkit-details-marker]:hidden">
                          <span className="group-open:hidden">{text.readMore}</span>
                          <span className="hidden group-open:inline">{text.showLess}</span>
                          <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                        </summary>
                        <div className="mt-6 max-w-[68ch] border-l-2 border-[#00a3cc]/40 pl-5 text-[16px] leading-relaxed text-[#2a333b] sm:pl-7">
                          <PlainText text={c.details} leadTerms />
                        </div>
                      </details>
                    )}
                  </div>
                </RevealLi>
              ))}
            </ol>
            <OpenOnHash />
          </div>
        </section>
      )}

      {/* Vision (Consultancy only) */}
      {about && visionLead && (
        <section aria-labelledby="vision-teaser" className="bg-[var(--paper)]">
          <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:pb-32">
            <Link
              href={`${localizeHref("/about", locale)}#vision`}
              className="group relative block overflow-hidden rounded-[32px] bg-[var(--ink)] px-6 py-12 text-white sm:px-12 lg:grid lg:grid-cols-12 lg:gap-8 lg:px-16 lg:py-16"
            >
              <span aria-hidden className="pointer-events-none absolute -right-32 -top-40 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
              <h2 id="vision-teaser" className="relative font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[0.95] lg:col-span-4">
                {about.visionHeading}
              </h2>
              <span className="relative mt-6 block lg:col-span-8 lg:mt-0">
                <span className="block max-w-[60ch] text-[clamp(1.0625rem,1.5vw,1.3125rem)] leading-relaxed text-white/80">{visionLead}</span>
                <span className="mt-8 inline-flex items-center gap-2 text-[17px] font-medium text-[#5fd8ff] underline decoration-[#5fd8ff]/30 underline-offset-[6px] group-hover:decoration-[#5fd8ff]">
                  {text.visionLink}
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* Related cases */}
      {cases.length > 0 && (
        <CaseFeature
          blockType="caseFeature"
          heading={text.casesHeading}
          cases={cases}
          cta={{ label: text.allCases, href: localizeHref("/cases", locale) }}
          glass
          labels={labels}
        />
      )}

      {/* Contacts */}
      {contacts.length > 0 && (
        <section data-tone="dark" aria-labelledby="contacts-title" className="bg-[var(--ink)] text-white">
          <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
            <h2 id="contacts-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {text.contactsHeading}
            </h2>
            <p className="mt-5 text-[17px] text-white/70">{fmt(text.contactsIntro, { title: service.title ?? "" })}</p>
            <ServiceContacts rows={contacts} text={text} />
          </div>
        </section>
      )}

      {/* Other services */}
      <nav aria-labelledby="others-title" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 lg:py-24">
          <h2 id="others-title" className="text-[15px] font-medium text-muted-foreground">
            {text.otherServices}
          </h2>
          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.id} className="border-t border-[#0b1620]/15">
                <Link href={localizeHref(`/services/${s.slug}`, locale)} className="group flex items-center justify-between py-5 font-display text-[1.5rem] font-medium">
                  {s.title}
                  <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </main>
  );
}
