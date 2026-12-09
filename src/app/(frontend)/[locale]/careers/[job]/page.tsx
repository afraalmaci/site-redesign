import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { ApplyForm } from "@/components/careers/apply-form";
import { JobContact } from "@/components/careers/job-contact";
import { ShareButtons } from "@/components/careers/share-buttons";
import { getCareers, getJob, getJobs, getPrivacyDialog, resolveItem, getJobTextLanguage } from "@/lib/cms/queries";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";
import { fmt } from "@/lib/labels";
import { RETENTION_MONTHS } from "@/payload/collections/Applications";
import type { Contact, Office } from "@/payload-types";
import { itemUrl, sectionHref } from "@/lib/sections";
import { absoluteUrl, withSocial } from "@/lib/seo";
import { breadcrumbs, JsonLd, ORG_ID } from "@/lib/structured-data";

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return [];
  return (await getJobs(params.locale)).map((j) => ({ job: itemUrl("careers", j.slug!, params.locale) }));
}

const path = (l: Locale, slug: string) => sectionHref(`/${l}/careers/${slug}`);

export async function generateMetadata({ params }: PageProps<"/[locale]/careers/[job]">): Promise<Metadata> {
  const { locale, job: segment } = await params;
  const slug = (isLocale(locale) && (await resolveItem("careers", segment, locale))?.key) || segment;
  if (!isLocale(locale)) return {};
  const job = await getJob(slug, locale);
  if (!job) return {};
  return withSocial({
    title: `${job.title} — Dekimo`,
    description: job.intro || undefined,
    alternates: {
      canonical: path(locale, slug),
      languages: { ...Object.fromEntries(locales.map((l) => [l, path(l, slug)])), "x-default": path("en", slug) },
    },
  }, locale);
}

/** Plain text of a Lexical document, for the JobPosting structured data. */
type Node = { text?: string; children?: Node[] };
const plain = (n: Node): string => n.text ?? (n.children ?? []).map(plain).join(n.children?.some((c) => c.children) ? "\n" : "");

/** One vacancy: text in its own language, application form alongside. */
export default async function JobPage({ params }: PageProps<"/[locale]/careers/[job]">) {
  const { locale, job: segment } = await params;
  if (!isLocale(locale)) notFound();
  // The address may be the item's key or its address in another language: send it to this language's.
  const item = await resolveItem("careers", segment, locale);
  if (!item) notFound();
  if (!item.canonical) permanentRedirect(item.href);
  const slug = item.key;
  const [job, { text, tracks }, privacy] = await Promise.all([getJob(slug, locale), getCareers(locale), getPrivacyDialog(locale, RETENTION_MONTHS)]);
  if (!job || !job.description) notFound();
  // The language the text is shown in: this one, or a fallback (then marked as such).
  const textLang = await getJobTextLanguage(slug, locale, job.language as Locale);

  const office = typeof job.office === "object" ? (job.office as Office) : null;
  const contact = typeof job.contact === "object" ? (job.contact as Contact | null) : null;
  const pageUrl = `${process.env.NEXT_PUBLIC_SERVER_URL ?? ""}${path(locale, slug)}`;
  const track = tracks.find((t) => t.track === job.track)?.title ?? job.track;
  const posted = new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(job.publishedAt));
  const languageName = new Intl.DisplayNames([locale], { type: "language" }).of(textLang) ?? textLang;

  // Google for Jobs: https://developers.google.com/search/docs/appearance/structured-data/job-posting
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.intro, plain(job.description.root as Node)].filter(Boolean).join("\n\n"),
    datePosted: job.publishedAt,
    hiringOrganization: { "@type": "Organization", "@id": ORG_ID, name: "Dekimo", sameAs: "https://www.dekimo.com", logo: absoluteUrl("/icon.png") },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: office?.city ?? "", addressCountry: office?.country ?? "" },
    },
  };
  const ld = [jsonLd, await breadcrumbs(locale, "careers", sectionHref(`/${locale}/careers`), { name: job.title ?? "", path: path(locale, slug) })];

  return (
    <main id="main" className="bg-[var(--paper)]">
      <JsonLd data={ld} />
      <div className="mx-auto max-w-[90rem] px-5 pb-28 pt-32 sm:px-8 lg:pb-36 lg:pt-40">
        <Link
          href={localizeHref("/careers#jobs", locale)}
          className="group inline-flex items-center gap-2 text-[15px] text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-[6px] hover:decoration-[var(--link)]"
        >
          <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
          {text.backToJobs}
        </Link>

        <header className="mt-10 max-w-[60rem]">
          <p className="text-[15px] text-muted-foreground">
            {office?.city} · {track}
          </p>
          <h1 lang={textLang} className="mt-3 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.02em]">
            {job.title}
          </h1>
          <p className="mt-5 text-[15px] text-muted-foreground">
            {fmt(text.postedOn, { date: posted })}
            {textLang !== locale && <> · {fmt(text.writtenIn, { language: languageName })}</>}
          </p>
        </header>

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <article lang={textLang} className="job-prose">
              {job.intro && <p className="job-lead">{job.intro}</p>}
              <RichText data={job.description} disableContainer />
            </article>
            <div className="mt-14 border-t border-[#0b1620]/15 pt-8">
              <ShareButtons url={pageUrl} title={job.title ?? ""} text={text} />
            </div>
          </div>

          <aside aria-labelledby="apply-title" className="lg:col-span-5 lg:col-start-8">
            {/* Sticky only on tall screens: with the contact card the panel is ~55rem high. */}
            <LiquidGlass tone="light" radius={32} className="p-6 sm:p-8 lg:top-28 lg:[@media(min-height:62rem)]:sticky">
              <h2 id="apply-title" className="font-display text-[2rem] font-medium leading-tight">
                {text.applyHeading}
              </h2>
              <div className="mt-6">
                <ApplyForm text={text} locale={locale} months={RETENTION_MONTHS} jobId={job.id} privacy={privacy} privacyHref={localizeHref("/privacy", locale)} />
              </div>
              {contact && (
                <div className="mt-8 border-t border-[#0b1620]/10 pt-6">
                  <JobContact contact={contact} email={job.contactEmail} text={text} />
                </div>
              )}
            </LiquidGlass>
          </aside>
        </div>
      </div>
    </main>
  );
}
