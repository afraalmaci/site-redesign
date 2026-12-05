import { notFound } from "next/navigation";
import { HeaderGlass } from "@/v6/chrome/header";
import { FooterV2 } from "@/v2/chrome/footer";
import { certifications, company, locationGroups, mainNav } from "@/content/site";
import { isLocale, localizeHref, locales } from "@/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

/**
 * Site chrome for every language. Header/footer content still comes from
 * src/content/site.ts; it moves to Payload globals in a later step.
 */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const nav = mainNav.map((n) => ({ ...n, href: localizeHref(n.href, locale) }));
  const contact = localizeHref("/contact", locale);

  return (
    <div lang={locale} className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <HeaderGlass nav={nav} cta={{ label: "Contact", href: contact }} homeHref={`/${locale}`} />
      {children}
      <div data-tone="dark">
        <FooterV2
          tagline={company.tagline}
          email={company.email}
          nav={nav}
          certifications={certifications}
          locations={locationGroups}
          contactHref={contact}
        />
      </div>
    </div>
  );
}
