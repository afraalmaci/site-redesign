import Link from "next/link";
import { SiteLogo } from "@/components/brand/site-logo";
import type { LogoImage } from "@/lib/cms/queries";

type NavLink = { label: string; href: string };

/**
 * Live-site footer (content from the Payload `footer` global + Offices).
 * Same layout as rounds 5/6; doubles as the closing call to action.
 */
export function SiteFooter({
  tagline,
  cta,
  email,
  links,
  social,
  officesLabel,
  cities,
  certifications,
  copyright,
  legal = [],
  menuLabel = "Footer",
  logo = null,
}: {
  /** Logo uploaded in Site → Logo for dark backgrounds; null = the built-in one. */
  logo?: LogoImage;
  tagline: string;
  cta?: NavLink;
  email: string;
  links: NavLink[];
  social: NavLink[];
  officesLabel: string;
  cities: string[];
  certifications: { label: string; detail?: string; href?: string }[];
  copyright: string;
  legal?: NavLink[];
  menuLabel?: string;
}) {
  return (
    <footer data-tone="dark" className="bg-[var(--ink)] text-white">
      <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 lg:pt-36">
        {tagline && (
          <p className="max-w-[16ch] font-display text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.02em]">
            {tagline}
          </p>
        )}
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
          {cta && (
            <Link
              href={cta.href}
              className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[#dff6ff]"
            >
              {cta.label}
            </Link>
          )}
          <a
            href={`mailto:${email}`}
            className="text-[17px] underline decoration-white/40 underline-offset-[6px] hover:decoration-white"
          >
            {email}
          </a>
        </div>

        <div className="mt-24 grid gap-10 border-t border-white/15 py-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SiteLogo image={logo} className="h-8" />
          </div>
          <nav aria-label={menuLabel} className="md:col-span-2">
            <ul className="space-y-2.5">
              {[...links, ...social].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/75 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {cities.length > 0 && (
            <div className="text-[15px] leading-relaxed text-[#b8c3cc] md:col-span-4">
              <p className="text-white">{officesLabel}</p>
              <p className="mt-2.5">{cities.join(", ")}.</p>
            </div>
          )}
          <ul className="space-y-2.5 text-[15px] text-[#b8c3cc] md:col-span-2">
            {certifications.map((c) => (
              <li key={c.label}>
                {c.href ? (
                  <Link href={c.href} className="group block hover:text-white">
                    <span className="text-white underline decoration-white/25 underline-offset-4 group-hover:decoration-white">{c.label}</span>
                    {c.detail && <span className="block">{c.detail}</span>}
                  </Link>
                ) : (
                  <>
                    <span className="text-white">{c.label}</span>
                    {c.detail && <span className="block">{c.detail}</span>}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-sm text-[#9aa8b4] sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
          {legal.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legal.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
