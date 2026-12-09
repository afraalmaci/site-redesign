import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { RevealLi } from "@/components/shared/motion";
import { getServices, getServicesPage } from "@/lib/cms/queries";
import { toMedia } from "@/lib/cms/to-blocks";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { fmt } from "@/lib/labels";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/services`);

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const text = await getServicesPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /services: the six services as large editorial rows. */
export default async function ServicesOverview({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [text, services] = await Promise.all([getServicesPage(locale), getServices(locale)]);

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.2),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-40 sm:px-8 lg:pb-28 lg:pt-52">
          <h1 className="font-display text-[clamp(3.25rem,9vw,8rem)] font-medium leading-[0.9] tracking-[-0.025em]">{text.heading}</h1>
          <p className="mt-8 max-w-[52ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-relaxed text-white/75">{text.intro}</p>
          <ol className="mt-12 flex flex-wrap gap-2">
            {services.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-[15px] text-white/85 ring-1 ring-white/10 transition-colors hover:bg-white/15">
                  <span className="font-mono text-[12px] text-[#5fd8ff]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--paper)]">
        <ol className="mx-auto max-w-[90rem] px-5 pb-28 pt-8 sm:px-8 lg:pb-36">
          {services.map((s, i) => {
            const media = toMedia(s.pageImage ?? s.image, s.title ?? "");
            const href = localizeHref(`/services/${s.slug}`, locale);
            return (
              <RevealLi key={s.id} id={s.slug} className="scroll-mt-24 border-t border-[#0b1620]/15 py-14 first:border-t-0 lg:py-20">
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className={i % 2 ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}>
                    <p className="font-mono text-[14px] text-[var(--link)]">{String(i + 1).padStart(2, "0")}</p>
                    <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,4rem)] font-medium leading-[0.95] tracking-[-0.015em]">
                      <Link href={href} className="decoration-2 underline-offset-[8px] hover:underline">
                        {s.title}
                      </Link>
                    </h2>
                    <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-[#2a333b]">{s.summary}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {(s.capabilities ?? []).slice(0, 6).map((c) => (
                        <li key={c.id} className="rounded-full border border-[#0b1620]/15 px-3 py-1 text-[14px] text-[#2a333b]">
                          {c.label}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={href}
                      className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-[16px] font-medium text-white transition-colors hover:bg-[#1c3346]"
                    >
                      {fmt(text.discover, { title: s.title ?? "", title_lower: (s.title ?? "").toLowerCase() })}
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <div className={i % 2 ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-white">
                      {media.src && <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />}
                    </div>
                  </div>
                </article>
              </RevealLi>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
