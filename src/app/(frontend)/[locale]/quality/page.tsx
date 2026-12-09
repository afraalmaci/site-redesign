import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { CertificatePages, type CertificatePage } from "@/components/quality/certificate-pages";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { Reveal } from "@/components/shared/motion";
import { getQualityPage } from "@/lib/cms/queries";
import { toMedia } from "@/lib/cms/to-blocks";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/quality`);

export async function generateMetadata({ params }: PageProps<"/[locale]/quality">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { text } = await getQualityPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /quality: the ISO 9001:2015 certificates (scans you can open) and the BELAC accreditation. */
export default async function QualityPage({ params }: PageProps<"/[locale]/quality">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { text, certificates } = await getQualityPage(locale);
  const date = (d?: string | null) =>
    d ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d)) : null;
  const sinceYear = certificates
    .map((c) => (c.since ? new Date(c.since).getUTCFullYear() : null))
    .filter((y): y is number => !!y)
    .sort()[0];

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto grid max-w-[90rem] gap-12 px-5 pb-20 pt-36 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-28 lg:pt-44">
          <div className="lg:col-span-7">
            <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{text.eyebrow}</p>
            <h1 className="mt-5 font-display text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-[0.92] tracking-[-0.025em]">{text.heading}</h1>
            <p className="mt-8 max-w-[56ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">{text.intro}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <li>
              <LiquidGlass tone="dark" radius={24} className="flex items-center gap-4 px-6 py-5">
                <BadgeCheck aria-hidden className="size-8 shrink-0 text-[#5fd8ff]" />
                <span>
                  <span className="block font-display text-[1.75rem] font-medium leading-none">ISO 9001:2015</span>
                  {sinceYear && (
                    <span className="mt-1.5 block text-[15px] text-white/70">
                      {text.since} {sinceYear}
                    </span>
                  )}
                </span>
              </LiquidGlass>
            </li>
            <li>
              <a href="#belac" className="block">
                <LiquidGlass tone="dark" radius={24} className="flex items-center gap-4 px-6 py-5 transition-transform duration-300 hover:scale-[1.02]">
                  <BadgeCheck aria-hidden className="size-8 shrink-0 text-[#5fd8ff]" />
                  <span>
                    <span className="block font-display text-[1.75rem] font-medium leading-none">{text.belacHeading}</span>
                    <span className="mt-1.5 block text-[15px] text-white/70">BGEMC Lab</span>
                  </span>
                </LiquidGlass>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="cert-title" className="bg-[var(--paper)]">
        <div className="mx-auto max-w-[90rem] px-5 py-24 sm:px-8 lg:py-32">
          <h2 id="cert-title" className="border-t border-foreground pt-6 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
            {text.certificatesHeading}
          </h2>
          {certificates.map((c, i) => {
            const pages: CertificatePage[] = (c.pages ?? [])
              .map((p) => toMedia(p, c.title))
              .filter((m) => m.src)
              .map((m) => ({ src: m.src!, alt: m.alt, width: m.width ?? 724, height: m.height ?? 1024 }));
            const facts = [
              [text.issuedBy, c.issuer],
              [text.number, c.number],
              [text.sites, c.sites],
              [text.since, date(c.since)],
              [text.validUntil, date(c.validUntil)],
            ].filter((f): f is [string, string] => !!f[1]);
            return (
              <Reveal key={c.id}>
                <article aria-labelledby={`cert-${c.id}`} className="grid gap-10 border-t border-[#0b1620]/15 py-14 first-of-type:mt-12 lg:grid-cols-12 lg:gap-8 lg:py-20">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[14px] text-[var(--link)]">
                      {String(i + 1).padStart(2, "0")} · {c.standard}
                    </p>
                    <h3 id={`cert-${c.id}`} className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.05]">
                      {c.title}
                    </h3>
                    {c.scope && (
                      <div className="mt-6">
                        <p className="text-[14px] text-muted-foreground">{text.scope}</p>
                        <p className="mt-1 max-w-[52ch] text-[18px] leading-relaxed">{c.scope}</p>
                      </div>
                    )}
                    <dl className="mt-8 grid gap-x-6 gap-y-4 border-t border-[#0b1620]/10 pt-6 sm:grid-cols-2">
                      {facts.map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-[14px] text-muted-foreground">{label}</dt>
                          <dd className="mt-0.5 text-[16px]">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="lg:col-span-6 lg:col-start-7">
                    <CertificatePages title={c.title} pages={pages} text={text} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="belac" aria-labelledby="belac-title" data-tone="dark" className="scroll-mt-20 bg-[var(--ink)] text-white">
        <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-32">
          <div className="lg:col-span-5">
            <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{text.belacEyebrow}</p>
            <h2 id="belac-title" className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.015em]">
              {text.belacHeading}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/80">{text.belacBody}</p>
            <Link
              href={localizeHref("/services/test-certification", locale)}
              className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]"
            >
              {text.belacLink}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
