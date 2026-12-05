import Link from "next/link";
import { DekimoLogo } from "@/components/brand/dekimo-logo";
import { cn } from "@/lib/utils";
import type { Certification } from "@/types/blocks";

/** Maps to a Payload `footer` global later. */
export type SiteFooterProps = {
  tagline: string;
  email: string;
  nav: { label: string; href: string }[];
  certifications: Certification[];
  variant: "a" | "b" | "c";
};

export function SiteFooter({ tagline, email, nav, certifications, variant }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        variant === "b" && "border-t border-foreground",
        variant === "a" && "border-t border-line",
      )}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <DekimoLogo className={cn("h-8", variant === "c" && "text-brand")} />
          <p
            className={cn(
              "mt-6 text-2xl",
              variant === "c" && "font-display text-3xl text-brand",
              variant === "b" && "font-semibold tracking-[-0.02em]",
              variant === "a" && "font-medium tracking-[-0.01em]",
            )}
          >
            {tagline}
          </p>
          <a href={`mailto:${email}`} className="mt-4 inline-block text-signal underline-offset-4 hover:underline">
            {email}
          </a>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted-foreground hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://www.linkedin.com/company/dekimo" className="text-muted-foreground hover:text-foreground">
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
        <ul className="space-y-3 text-sm md:col-span-4">
          {certifications.map((c) => (
            <li key={c.label}>
              <span className="font-medium">{c.label}</span>
              <span className="block text-muted-foreground">{c.detail}</span>
            </li>
          ))}
          <li className="pt-4 text-muted-foreground">© 2026 Dekimo. All rights reserved.</li>
        </ul>
      </div>
    </footer>
  );
}
