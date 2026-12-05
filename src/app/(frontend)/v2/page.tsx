import type { Metadata } from "next";
import Link from "next/link";
import { RenderBlocks } from "@/blocks/render-blocks";
import { HeroScrub } from "@/v2/blocks/hero-scrub";
import { Statement } from "@/v2/blocks/statement";
import { ServicesShowcase } from "@/v2/blocks/services-showcase";
import { CaseFeature } from "@/v2/blocks/case-feature";
import { HeaderV2 } from "@/v2/chrome/header";
import { FooterV2 } from "@/v2/chrome/footer";
import { DirectionNotes } from "@/components/shared/review-chrome";
import { blocksV2, metaV2 } from "@/content/v2/home";
import { certifications, company, locationGroups, mainNav } from "@/content/site";

export const metadata: Metadata = { title: "Round 2 — Dekimo redesign" };

export default function Page() {
  return (
    <div className="v2 min-h-svh bg-background font-sans text-foreground">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <HeaderV2 nav={mainNav} cta={{ label: "Contact", href: "/contact" }} />
      <main id="main">
        <RenderBlocks
          blocks={blocksV2}
          registry={{ heroScrub: HeroScrub, statement: Statement, servicesShowcase: ServicesShowcase, caseFeature: CaseFeature }}
        />
      </main>
      <FooterV2
        tagline={company.tagline}
        email={company.email}
        nav={mainNav}
        certifications={certifications}
        locations={locationGroups}
      />
      <DirectionNotes meta={metaV2} />
      {/* Review-only switcher */}
      <nav
        aria-label="Design review"
        className="review-chrome fixed bottom-20 right-4 z-50 flex items-center gap-1 rounded-full border border-black/10 bg-white/95 p-1 text-[13px] text-[#1f2933] shadow-lg"
      >
        <span className="rounded-full bg-[#1f2933] px-3 py-1.5 text-white">Round 2</span>
        <a href="#direction-notes" className="rounded-full px-3 py-1.5 hover:bg-[#eef0f2]">
          Notes
        </a>
        <Link href="/directions/a" className="rounded-full px-3 py-1.5 hover:bg-[#eef0f2]">
          Round 1
        </Link>
      </nav>
    </div>
  );
}
