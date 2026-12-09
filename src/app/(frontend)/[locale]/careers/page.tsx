import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowRight } from "lucide-react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { RevealLi } from "@/components/shared/motion";
import { ApplyForm } from "@/components/careers/apply-form";
import { JobBoard } from "@/components/careers/job-board";
import { getCareers, getJobs, getOfficeOptions, getPrivacyDialog } from "@/lib/cms/queries";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { fmt } from "@/lib/labels";
import { RETENTION_MONTHS } from "@/payload/collections/Applications";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/careers`);

export async function generateMetadata({ params }: PageProps<"/[locale]/careers">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { text } = await getCareers(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /careers: areas, open positions with filters, values, open application. */
export default async function CareersPage({ params }: PageProps<"/[locale]/careers">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [{ text, tracks, values }, jobs, offices, privacy] = await Promise.all([
    getCareers(locale),
    getJobs(locale),
    getOfficeOptions(locale),
    getPrivacyDialog(locale, RETENTION_MONTHS),
  ]);
  const count = (t: string) => jobs.filter((j) => j.track === t).length;

  return (
    <main id="main">
      {/* Top */}
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.22),transparent)]"
        />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-24 pt-40 sm:px-8 lg:pb-32 lg:pt-52">
          <h1 className="max-w-[14ch] font-display text-[clamp(3.25rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.025em]">
            {text.heading}
          </h1>
          <p className="mt-8 max-w-[52ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{text.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#jobs"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]"
            >
              {text.ctaLabel}
              <ArrowDown aria-hidden className="size-4" />
            </a>
            <LiquidGlass tone="dark" className="px-5 py-3 text-[15px] text-white/85">
              {fmt(text.positionsCount, { n: jobs.length })}
            </LiquidGlass>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section aria-labelledby="tracks-title" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 lg:pt-32">
          <h2 id="tracks-title" className="border-t border-foreground pt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {text.tracksHeading}
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tracks.map((t, i) => (
              <RevealLi key={t.track} delay={i * 0.06} className="flex h-full flex-col rounded-[28px] bg-white p-7">
                  <h3 className="font-display text-[1.75rem] font-medium leading-tight">{t.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#2a333b]">{t.body}</p>
                  {t.points.length > 0 && (
                    <ul className="mt-5 space-y-2 text-[15px] text-muted-foreground">
                      {t.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[#00a3cc]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    href={`?track=${t.track}#jobs`}
                    scroll={false}
                    className="group mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium text-[var(--link)]"
                  >
                    {fmt(text.positionsCount, { n: count(t.track) })}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
              </RevealLi>
            ))}
          </ul>
        </div>
      </section>

      {/* Open positions */}
      <section id="jobs" aria-labelledby="jobs-title" className="scroll-mt-24 bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 pb-28 pt-24 sm:px-8 lg:pb-36 lg:pt-32">
          <h2 id="jobs-title" className="mb-10 border-t border-foreground pt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {text.jobsHeading}
          </h2>
          <JobBoard
            jobs={jobs.map((j) => ({ ...j, href: localizeHref(`/careers/${j.slug}`, locale) }))}
            tracks={tracks}
            text={text}
            locale={locale}
          />
        </div>
      </section>

      {/* Values */}
      <section data-tone="dark" aria-labelledby="values-title" className="bg-[var(--ink)] text-white">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
          <h2 id="values-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {text.valuesHeading}
          </h2>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {values.map((v, i) => (
              <li key={v.title} className="border-t border-white/20 pt-6">
                <span aria-hidden className="font-mono text-[14px] text-[#5fd8ff]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-[1.625rem] font-medium leading-tight">{v.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-white/70">{v.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Open application */}
      <section id="open-application" aria-labelledby="open-title" className="scroll-mt-24 bg-[var(--paper)]">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-4">
            <h2 id="open-title" className="font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {text.openHeading}
            </h2>
            <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-[#2a333b]">{text.openBody}</p>
          </div>
          <div className="rounded-[32px] bg-white p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <ApplyForm
              text={text}
              locale={locale}
              months={RETENTION_MONTHS}
              privacy={privacy}
              privacyHref={localizeHref("/privacy", locale)}
              tracks={tracks.map((t) => ({ value: t.track, label: t.title }))}
              offices={offices.map((o) => ({ value: String(o.id), label: o.city }))}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
