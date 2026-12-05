import Link from "next/link";
import { DekimoLogo } from "@/components/brand/dekimo-logo";
import type { Certification, LocationGroup } from "@/types/blocks";

/** Maps to a Payload `footer` global. Doubles as the closing call to action. */
export function FooterV2({
  tagline,
  email,
  nav,
  certifications,
  locations,
  contactHref = "/contact",
}: {
  tagline: string;
  email: string;
  nav: { label: string; href: string }[];
  certifications: Certification[];
  locations: LocationGroup[];
  contactHref?: string;
}) {
  const cities = Array.from(new Set(locations.flatMap((g) => g.cities.map((c) => c.name)))).sort();
  return (
    <footer className="bg-[var(--ink)] text-white">
      <div className="mx-auto max-w-[90rem] px-5 pt-24 sm:px-8 lg:pt-36">
        <p className="max-w-[16ch] font-display text-[clamp(2.75rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.02em]">
          {tagline}.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
          <Link
            href={contactHref}
            className="inline-flex h-12 items-center bg-white px-6 text-[17px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--signal)]"
          >
            Start a conversation
          </Link>
          <a href={`mailto:${email}`} className="text-[17px] underline decoration-white/40 underline-offset-[6px] hover:decoration-white">
            {email}
          </a>
        </div>

        <div className="mt-24 grid gap-10 border-t border-white/15 py-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <DekimoLogo className="h-8" />
          </div>
          <nav aria-label="Footer" className="md:col-span-2">
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/75 hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://www.linkedin.com/company/dekimo" className="text-white/75 hover:text-white">
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
          <div className="text-[15px] leading-relaxed text-[#b8c3cc] md:col-span-4">
            <p className="text-white">Offices</p>
            <p className="mt-2.5">{cities.join(", ")}.</p>
          </div>
          <ul className="space-y-2.5 text-[15px] text-[#b8c3cc] md:col-span-2">
            {certifications.map((c) => (
              <li key={c.label}>
                <span className="text-white">{c.label}</span>
                <span className="block">{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-white/15 py-6 text-sm text-[#9aa8b4]">© 2026 Dekimo. All rights reserved.</p>
      </div>
    </footer>
  );
}
