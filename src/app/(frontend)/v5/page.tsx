import type { Metadata } from "next";
import Link from "next/link";
import { RenderBlocks } from "@/blocks/render-blocks";
import { HeroBuild } from "@/v5/blocks/hero-build";
import { Statement } from "@/v2/blocks/statement";
import { ServicesShowcase } from "@/v2/blocks/services-showcase";
import { CaseFeature } from "@/v2/blocks/case-feature";
import { HeaderV2 } from "@/v2/chrome/header";
import { FooterV2 } from "@/v2/chrome/footer";
import { DirectionNotes } from "@/components/shared/review-chrome";
import { blocksV5, metaV5 } from "@/content/v5/home";
import { certifications, company, locationGroups, mainNav } from "@/content/site";

export const metadata: Metadata = { title: "Round 5 — Dekimo redesign" };

export default function Page() {
  return (
    <div className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <HeaderV2 nav={mainNav} cta={{ label: "Contact", href: "/contact" }} />
      <main id="main">
        <RenderBlocks
          blocks={blocksV5}
          registry={{ heroBuild: HeroBuild, statement: Statement, servicesShowcase: ServicesShowcase, caseFeature: CaseFeature }}
        />
      </main>
      <FooterV2
        tagline={company.tagline}
        email={company.email}
        nav={mainNav}
        certifications={certifications}
        locations={locationGroups}
      />
      <DirectionNotes meta={metaV5} />
      {/* Review-only switcher */}
      <nav
        aria-label="Design review"
        className="review-chrome fixed bottom-20 right-4 z-50 flex items-center gap-1 rounded-full border border-black/10 bg-white/95 p-1 text-[13px] text-[#1f2933] shadow-lg"
      >
        <span className="rounded-full bg-[#1f2933] px-3 py-1.5 text-white">Round 5</span>
        <a href="#direction-notes" className="rounded-full px-3 py-1.5 hover:bg-[#eef0f2]">
          Notes
        </a>
        <Link href="/v4" className="rounded-full px-3 py-1.5 hover:bg-[#eef0f2]">
          Round 4
        </Link>
        <Link href="/directions/a" className="rounded-full px-3 py-1.5 hover:bg-[#eef0f2]">
          Round 1
        </Link>
      </nav>
    </div>
  );
}
