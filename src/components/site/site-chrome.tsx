import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { SiteContextProvider } from "@/components/site/site-context";
import { getCompanyFilm, getFooter, getHeader, getLabels, getLogo, getOfficeCities } from "@/lib/cms/queries";
import { localizeHref, type Locale } from "@/i18n";
import { getSectionUrls } from "@/lib/sections";

type Linkish = { label?: string | null; href?: string | null } | null | undefined;
const link = (l: Linkish, locale: Locale) =>
  l?.label && l.href ? { label: l.label, href: localizeHref(l.href, locale) } : undefined;

/**
 * Header, footer and page context for one language. Content: Payload `header` /
 * `footer` globals + Offices. Used by the [locale] layout and by the 404 for
 * addresses without a valid language (shown in English).
 */
export async function SiteChrome({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const [header, footer, cities, labels, { film }, logo] = await Promise.all([
    getHeader(locale),
    getFooter(locale),
    getOfficeCities(locale),
    getLabels(locale),
    getCompanyFilm(locale),
    getLogo(),
  ]);

  const nav = (header.nav ?? []).map((n) => link(n, locale)).filter((n) => !!n);
  const footerLinks = (footer.links ?? []).map((n) => link(n, locale)).filter((n) => !!n);

  return (
    <div lang={locale} className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        {labels.skipToContent}
      </a>
      <SiteHeader nav={nav} cta={link(header.cta, locale)} locale={locale} labels={labels} film={film} sectionUrls={getSectionUrls()} logo={logo} />
      <SiteContextProvider value={{ locale, labels, nav, email: footer.email, logo }}>{children}</SiteContextProvider>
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
        logo={logo.onDark}
      />
    </div>
  );
}
