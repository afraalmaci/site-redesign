import Link from "next/link";
import { Menu } from "lucide-react";
import { DekimoLogo } from "@/components/brand/dekimo-logo";
import { cn } from "@/lib/utils";

/** Maps to a Payload `header` global later. */
export type SiteHeaderProps = {
  nav: { label: string; href: string }[];
  cta: { label: string; href: string };
  variant: "a" | "b" | "c";
};

const styles = {
  a: {
    bar: "border-b border-line bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60",
    link: "text-[15px] text-muted-foreground hover:text-foreground",
    cta: "rounded-md border border-signal/60 px-4 py-2 text-[15px] font-medium text-signal hover:bg-signal hover:text-on-signal",
  },
  b: {
    bar: "border-b border-foreground bg-background",
    link: "font-mono text-[13px] uppercase tracking-[0.08em] text-foreground hover:text-signal",
    cta: "bg-foreground px-4 py-2.5 font-mono text-[13px] uppercase tracking-[0.08em] text-background hover:bg-signal",
  },
  c: {
    bar: "bg-background/90 backdrop-blur",
    link: "text-[15px] text-foreground/80 hover:text-brand",
    cta: "rounded-full bg-brand px-5 py-2.5 text-[15px] font-medium text-white hover:bg-[#0d3468]",
  },
} as const;

export function SiteHeader({ nav, cta, variant }: SiteHeaderProps) {
  const s = styles[variant];
  // The CTA already links to Contact; don't list it twice.
  const links = nav.filter((n) => n.href !== cta.href);
  return (
    <header className={cn("sticky top-0 z-40", s.bar)}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-20">
        <Link href="#" aria-label="Dekimo home" className={cn(variant === "c" ? "text-brand" : "text-foreground")}>
          <DekimoLogo className="h-7 lg:h-8" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={cn("transition-colors", s.link)}>
              {item.label}
            </Link>
          ))}
          <Link href={cta.href} className={cn("transition-colors", s.cta)}>
            {cta.label}
          </Link>
        </nav>
        {/* Mobile: native disclosure, works without JS */}
        <details className="group relative md:hidden">
          <summary
            className="flex size-11 cursor-pointer list-none items-center justify-center rounded-md [&::-webkit-details-marker]:hidden"
            aria-label="Open menu"
          >
            <Menu aria-hidden className="size-6" />
          </summary>
          <nav
            aria-label="Main mobile"
            className="absolute right-0 top-12 w-64 border border-line bg-background p-2 shadow-xl"
          >
            {[...links, cta].map((item) => (
              <Link key={item.href} href={item.href} className="block rounded px-3 py-3 text-base hover:bg-muted">
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
