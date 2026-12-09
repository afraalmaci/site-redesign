import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { Reveal, RevealLi } from "@/components/shared/motion";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import { LocationMap } from "@/components/about/location-map";
import { CompanyFilmSection } from "@/components/film/company-film-section";
import { getAbout, getOffices } from "@/lib/cms/queries";
import { certificateHref } from "@/lib/certificates";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/about`);

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const a = await getAbout(locale);
  return withSocial({
    title: `${a.metaTitle} — Dekimo`,
    description: a.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

const H2 = "font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]";
const num = (i: number) => String(i + 1).padStart(2, "0");

/** /about: mission, vision, the group, values, locations, references. */
export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [a, offices] = await Promise.all([getAbout(locale), getOffices(locale)]);

  const byCity = (list: typeof offices) =>
    Array.from(new Map(list.map((o) => [o.city, o])).values()).sort((x, y) => (x.city ?? "").localeCompare(y.city ?? "", locale));
  const units = [
    { label: a.unitDevelopment, offices: byCity(offices.filter((o) => o.types?.includes("development"))) },
    { label: a.unitConsultancy, offices: byCity(offices.filter((o) => o.types?.includes("consultancy"))) },
    { label: a.unitLab, offices: byCity(offices.filter((o) => o.types?.includes("lab"))) },
  ].filter((u) => u.offices.length);
  const pins = byCity(offices).flatMap((o) =>
    typeof o.lat === "number" && typeof o.lon === "number"
      ? [{ city: o.city ?? "", lat: o.lat, lon: o.lon, lab: !!o.types?.includes("lab") && o.types.length === 1 }]
      : [],
  );
  const vision = a.visionBody.split(/\n\s*\n/).filter(Boolean);
  const names = a.references.map((r) => r.name);
  const half = Math.ceil(names.length / 2);

  return (
    <main id="main">
      {/* Mission */}
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-40 sm:px-8 lg:pb-28 lg:pt-52">
          <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{a.eyebrow}</p>
          <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.025em]">{a.heading}</h1>
          <p className="mt-8 max-w-[56ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{a.intro}</p>
          <dl className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {a.stats.map((s) => (
              <LiquidGlass key={s.label} tone="dark" radius={24} className="px-6 py-5">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none">{s.value}</span>
                  <span className="mt-2 block text-[15px] text-white/70">{s.label}</span>
                </dd>
              </LiquidGlass>
            ))}
          </dl>
        </div>
      </section>

      {/* What we offer + sectors */}
      <section aria-labelledby="offer-title" className="bg-[var(--paper)]">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-5">
            <h2 id="offer-title" className={H2}>
              {a.offeringsHeading}
            </h2>
            <p className="mt-10 text-[15px] font-medium text-muted-foreground">{a.sectorsHeading}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {a.sectors.map((s) => (
                <li key={s.label} className="rounded-full border border-[#0b1620]/15 px-3.5 py-1.5 text-[15px] text-[#2a333b]">
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
          <ol className="lg:col-span-7">
            {a.offerings.map((o, i) => (
              <RevealLi key={o.label} className="flex items-baseline gap-6 border-t border-[#0b1620]/15 py-6 last:border-b">
                <span className="font-mono text-[14px] text-[var(--link)]">{num(i)}</span>
                <span className="font-display text-[clamp(1.375rem,2.2vw,1.875rem)] font-medium leading-tight">{o.label}</span>
              </RevealLi>
            ))}
          </ol>
        </div>
      </section>

      <CompanyFilmSection locale={locale} />

      {/* Vision */}
      <section id="vision" data-tone="dark" aria-labelledby="vision-title" className="relative scroll-mt-20 overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -bottom-60 -right-40 size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.16),transparent)]" />
        <div className="relative mx-auto grid max-w-[90rem] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-36">
          <h2 id="vision-title" className={`${H2} lg:col-span-4`}>
            {a.visionHeading}
          </h2>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.2]">{vision[0]}</p>
            </Reveal>
            {vision.slice(1).map((p) => (
              <p key={p.slice(0, 24)} className="mt-6 max-w-[64ch] text-[17px] leading-relaxed text-white/70">
                {p}
              </p>
            ))}
            <p className="mt-12 text-[15px] text-white/60">{a.domainsHeading}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {a.domains.map((d) => (
                <li key={d.label}>
                  <LiquidGlass tone="dark" radius={999} className="px-4 py-2 text-[15px]">
                    {d.label}
                  </LiquidGlass>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The group */}
      <section aria-labelledby="group-title" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid gap-6 border-t border-foreground pt-6 lg:grid-cols-12 lg:gap-8">
            <h2 id="group-title" className={`${H2} lg:col-span-6`}>
              {a.groupHeading}
            </h2>
            <p className="max-w-[48ch] text-[17px] leading-relaxed text-[#2a333b] lg:col-span-5 lg:col-start-8 lg:pt-3">{a.groupIntro}</p>
          </div>
          <ul className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {a.group.map((g, i) => (
              <RevealLi key={g.name}>
                <Link
                  href={localizeHref(g.href, locale)}
                  className="group flex h-full flex-col rounded-[28px] bg-white p-7 ring-1 ring-[#0b1620]/8 transition-shadow hover:shadow-[0_24px_60px_-24px_rgb(11_22_32/0.35)]"
                >
                  <span className="font-mono text-[14px] text-[var(--link)]">{num(i)}</span>
                  <span className="mt-8 font-display text-[1.75rem] font-medium leading-tight">{g.name}</span>
                  <span className="mt-1 text-[15px] font-medium text-[#00739a]">{g.role}</span>
                  <span className="mt-4 flex-1 text-[15px] leading-relaxed text-[#2a333b]">{g.body}</span>
                  <ArrowRight aria-hidden className="mt-6 size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </RevealLi>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 pb-24 sm:px-8 lg:pb-32">
          <h2 id="values-title" className={`${H2} border-t border-foreground pt-6`}>
            {a.valuesHeading}
          </h2>
          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <RevealLi key={v.title} className="border-t border-[#0b1620]/15 pt-6">
                <span className="font-mono text-[14px] text-[var(--link)]">{num(i)}</span>
                <h3 className="mt-3 font-display text-[1.625rem] font-medium leading-tight">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#2a333b]">{v.body}</p>
              </RevealLi>
            ))}
          </ul>
          <Link
            href={localizeHref("/careers", locale)}
            className="group mt-12 inline-flex items-center gap-2 text-[16px] text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)]"
          >
            {a.valuesLink}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Where we are */}
      <section data-tone="dark" aria-labelledby="where-title" className="bg-[var(--ink)] text-white">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-6">
            <LocationMap offices={pins} className="mx-auto w-full max-w-[36rem]" />
          </div>
          <div className="lg:col-span-6">
            <h2 id="where-title" className={H2}>
              {a.locationsHeading}
            </h2>
            <p className="mt-5 text-[17px] text-white/70">{a.locationsIntro}</p>
            <div className="mt-10 space-y-8">
              {units.map((u, i) => (
                <div key={u.label}>
                  <h3 className="flex items-center gap-3 text-[15px] font-medium">
                    <span aria-hidden className={i === 2 ? "size-2.5 rounded-full bg-white" : "size-2.5 rounded-full bg-[#5fd8ff]"} />
                    {u.label}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[17px] text-white/80">
                    {u.offices.map((o) => (
                      <li key={o.id}>
                        <Link
                          href={localizeHref(`/locations/${o.slug}`, locale)}
                          className="underline decoration-white/0 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                        >
                          {o.city}
                        </Link>{" "}
                        <span className="text-[13px] text-white/45">{o.country}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* References + certifications */}
      <section id="references" aria-labelledby="refs-title" className="scroll-mt-20 overflow-hidden bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 lg:pt-32">
          <div className="grid gap-6 border-t border-foreground pt-6 lg:grid-cols-12 lg:gap-8">
            <h2 id="refs-title" className={`${H2} lg:col-span-6`}>
              {a.referencesHeading}
            </h2>
            <p className="text-[17px] text-[#2a333b] lg:col-span-5 lg:col-start-8 lg:pt-3">{a.referencesIntro}</p>
          </div>
        </div>
        <div className="mt-14 space-y-4">
          <LogoMarquee items={names.slice(0, half)} label={a.referencesHeading} speed={32} itemClassName="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-medium text-[#0b1620]/80" />
          <LogoMarquee items={names.slice(half)} label={a.referencesHeading} speed={24} itemClassName="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-medium text-[#0b1620]/55" />
        </div>
        <div className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8">
          <Link
            href={localizeHref("/references", locale)}
            className="group inline-flex items-center gap-2 text-[17px] font-medium text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)]"
          >
            {a.referencesAll}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-20 sm:px-8 lg:pb-32">
          <h3 className="text-[15px] font-medium text-muted-foreground">{a.certificationsHeading}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:w-2/3">
            {a.certifications.map((c) => {
              const href = certificateHref(c.label);
              const body = (
                <>
                  <span className="flex items-center justify-between gap-4 font-display text-[1.5rem] font-medium">
                    {c.label}
                    {href && <ArrowRight aria-hidden className="size-5 shrink-0 text-[var(--link)] transition-transform group-hover:translate-x-1" />}
                  </span>
                  <span className="mt-1 block text-[15px] text-[#2a333b]">{c.detail}</span>
                </>
              );
              return (
                <li key={c.label}>
                  {href ? (
                    <Link
                      href={localizeHref(href, locale)}
                      className="group block h-full rounded-[24px] bg-white px-6 py-5 ring-1 ring-[#0b1620]/8 transition-shadow hover:shadow-[0_16px_40px_-24px_rgb(11_22_32/0.35)] hover:ring-[#0b1620]/20"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="h-full rounded-[24px] bg-white px-6 py-5 ring-1 ring-[#0b1620]/8">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

    </main>
  );
}
