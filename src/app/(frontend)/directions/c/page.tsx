import type { Metadata } from "next";
import { DirectionPage } from "@/components/shared/direction-page";
import { blocksC, metaC } from "@/content/directions/c";
import { HeroC } from "@/blocks/c/hero";
import { LogosC } from "@/blocks/c/logos";
import { ServicesC } from "@/blocks/c/services";
import { CareersC } from "@/blocks/c/careers";

export const metadata: Metadata = { title: "Direction C · Together — Dekimo redesign" };

export default function Page() {
  return (
    <DirectionPage
      meta={metaC}
      blocks={blocksC}
      registry={{ hero: HeroC, logos: LogosC, services: ServicesC, careers: CareersC }}
    />
  );
}
