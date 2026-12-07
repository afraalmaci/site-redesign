import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { getCompanyFilm, getFooter, getHeader, getLabels, getOfficeCities } from "@/lib/cms/queries";
import { isLocale, localizeHref, locales, type Locale } from "@/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

type Linkish = { label?: string | null; href?: string | null } | null | undefined;
const link = (l: Linkish, locale: Locale) =>
  l?.label && l.href ? { label: l.label, href: localizeHref(l.href, locale) } : undefined;

/** Site chrome for every language. Content: Payload `header` / `footer` globals + Offices. */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [header, footer, cities, labels, { film }] = await Promise.all([
    getHeader(locale),
    getFooter(locale),
    getOfficeCities(locale),
    getLabels(locale),
    getCompanyFilm(locale),
  ]);

  const nav = (header.nav ?? []).map((n) => link(n, locale)).filter((n) => !!n);
  const footerLinks = (footer.links ?? []).map((n) => link(n, locale)).filter((n) => !!n);

  return (
    <div lang={locale} className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        {labels.skipToContent}
      </a>
      <SiteHeader nav={nav} cta={link(header.cta, locale)} locale={locale} labels={labels} film={film} />
      {children}
      <SiteFooter
        tagline={footer.tagline ?? ""}
        cta={link(footer.cta, locale)}
        email={footer.email}
        links={footerLinks}
        social={(footer.social ?? []).map((s) => ({ label: s.label, href: s.url }))}
        officesLabel={footer.officesLabel ?? "Offices"}
        cities={cities}
        certifications={(footer.certifications ?? []).map((c) => ({
          label: c.label,
          detail: c.detail ?? undefined,
          href: c.href ? localizeHref(c.href, locale) : undefined,
        }))}
        legal={(footer.legal ?? []).map((n) => link(n, locale)).filter((n) => !!n)}
        copyright={(footer.copyright ?? "").replace("{year}", String(new Date().getFullYear()))}
        menuLabel={labels.footerMenu}
      />
    </div>
  );
}
