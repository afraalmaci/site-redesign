import type { Metadata } from "next";
import Link from "next/link";
import { RenderBlocks } from "@/blocks/render-blocks";
import { HeroBuild } from "@/v5/blocks/hero-build";
import { Statement } from "@/v2/blocks/statement";
import { ServicesShowcase } from "@/v2/blocks/services-showcase";
import { CaseFeature } from "@/v2/blocks/case-feature";
import { HeaderGlass } from "@/v6/chrome/header";
import { LiquidGlass } from "@/components/glass/liquid-glass";
import { FooterV2 } from "@/v2/chrome/footer";
import { DirectionNotes } from "@/components/shared/review-chrome";
import { blocksV6, metaV6 } from "@/content/v6/home";
import { certifications, company, locationGroups, mainNav } from "@/content/site";

export const metadata: Metadata = { title: "Round 6 — Dekimo redesign" };

export default function Page() {
  return (
    <div className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <HeaderGlass nav={mainNav} cta={{ label: "Contact", href: "/contact" }} />
      <main id="main">
        <RenderBlocks
          blocks={blocksV6}
          registry={{ heroBuild: HeroBuild, statement: Statement, servicesShowcase: ServicesShowcase, caseFeature: CaseFeature }}
        />
      </main>
      <div data-tone="dark">
        <FooterV2
          tagline={company.tagline}
          email={company.email}
          nav={mainNav}
          certifications={certifications}
          locations={locationGroups}
        />
      </div>
      <DirectionNotes meta={metaV6} />
      {/* Review-only switcher */}
      <nav aria-label="Design review" className="review-chrome fixed bottom-20 right-4 z-50">
        <LiquidGlass tone="light" className="flex items-center gap-1 p-1 text-[13px]">
          <span className="rounded-full bg-[#1f2933] px-3 py-1.5 text-white">Round 6</span>
          <a href="#direction-notes" className="rounded-full px-3 py-1.5 hover:bg-black/5">
            Notes
          </a>
          <Link href="/v5" className="rounded-full px-3 py-1.5 hover:bg-black/5">
            Round 5
          </Link>
          <Link href="/directions/a" className="rounded-full px-3 py-1.5 hover:bg-black/5">
            Round 1
          </Link>
        </LiquidGlass>
      </nav>
    </div>
  );
}
