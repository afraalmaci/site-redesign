import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { PlainText } from "@/components/shared/plain-text";
import { getFooter, getPrivacyPage } from "@/lib/cms/queries";
import { anchor } from "@/lib/anchor";
import { fmt } from "@/lib/labels";
import { RETENTION_MONTHS } from "@/payload/collections/Applications";
import { isLocale, locales, type Locale } from "@/i18n";
import { sectionHref } from "@/lib/sections";
import { withSocial } from "@/lib/seo";

const path = (l: Locale) => sectionHref(`/${l}/privacy`);

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { text } = await getPrivacyPage(locale);
  return withSocial({
    title: `${text.metaTitle} — Dekimo`,
    description: text.metaDescription,
    alternates: {
      canonical: path(locale),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l)])), "x-default": path("en") },
    },
  }, locale);
}

/** /privacy: the privacy statement, with a table of contents and a contact box. */
export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [{ text, sections, updated }, footer] = await Promise.all([getPrivacyPage(locale), getFooter(locale)]);
  const email = footer.email;
  const fill = (s: string) => fmt(s, { months: RETENTION_MONTHS, email });
  const updatedText = updated
    ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(updated))
    : null;
  const items = sections.map((s) => ({ ...s, anchor: anchor(s.heading) }));

  return (
    <main id="main">
      <section data-tone="dark" className="relative overflow-hidden bg-[var(--ink)] text-white">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
        <div className="relative mx-auto max-w-[90rem] px-5 pb-16 pt-36 sm:px-8 lg:pb-24 lg:pt-44">
          <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">{text.eyebrow}</p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-[0.92] tracking-[-0.025em]">{text.heading}</h1>
          <p className="mt-8 max-w-[56ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">{text.intro}</p>
          {updatedText && (
            <p className="mt-8 text-[15px] text-white/60">
              {text.updatedLabel}: <time dateTime={updated!.slice(0, 10)}>{updatedText}</time>
            </p>
          )}
        </div>
      </section>

      <section className="bg-[var(--paper)]">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-28">
          <nav aria-labelledby="privacy-toc" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p id="privacy-toc" className="text-[14px] text-muted-foreground">
                {text.tocLabel}
              </p>
              <ol className="mt-4 space-y-2.5 border-l border-[#0b1620]/15 text-[16px]">
                {items.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.anchor}`} className="-ml-px block border-l border-transparent pl-4 hover:border-foreground hover:text-foreground">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="max-w-[68ch] text-[18px] leading-relaxed text-[#2a333b] lg:col-span-7 lg:col-start-5">
            {items.map((s, i) => (
              <section key={s.id} id={s.anchor} aria-labelledby={`${s.anchor}-title`} className="scroll-mt-28 border-t border-[#0b1620]/15 py-10 first:border-t-0 first:pt-0">
                <p className="font-mono text-[14px] text-[var(--link)]">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${s.anchor}-title`} className="mt-2 font-display text-[clamp(1.625rem,2.6vw,2.25rem)] font-medium leading-[1.1] text-foreground">
                  {s.heading}
                </h2>
                <div className="mt-5">
                  <PlainText text={fill(s.body)} email={email} />
                </div>
              </section>
            ))}

            <aside className="mt-6 flex flex-col gap-5 rounded-[28px] bg-[var(--ink)] p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <p className="font-display text-[1.75rem] font-medium leading-tight">{text.questionsHeading}</p>
                <p className="mt-2 text-white/75">{text.questionsBody}</p>
              </div>
              <a
                href={`mailto:${email}`}
                className="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]"
              >
                <Mail aria-hidden className="size-4" />
                {email}
              </a>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
