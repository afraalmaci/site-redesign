import type { Block, DirectionMeta } from "@/types/blocks";
import { RenderBlocks, type BlockRegistry } from "@/blocks/render-blocks";
import { SiteHeader } from "@/components/shared/site-header";
import { SiteFooter } from "@/components/shared/site-footer";
import { DirectionNotes, ReviewBar } from "@/components/shared/review-chrome";
import { certifications, company, mainNav } from "@/content/site";

export function DirectionPage({
  meta,
  blocks,
  registry,
}: {
  meta: DirectionMeta;
  blocks: Block[];
  registry: BlockRegistry;
}) {
  return (
    <div className={`dir-${meta.id} min-h-svh`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ReviewBar current={meta.id} />
      <SiteHeader nav={mainNav} cta={{ label: "Contact", href: "/contact" }} variant={meta.id as "a" | "b" | "c"} />
      <main id="main">
        <RenderBlocks blocks={blocks} registry={registry} />
      </main>
      <SiteFooter
        tagline={company.tagline}
        email={company.email}
        nav={mainNav}
        certifications={certifications}
        variant={meta.id as "a" | "b" | "c"}
      />
      <DirectionNotes meta={meta} />
    </div>
  );
}
