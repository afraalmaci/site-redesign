import type { Metadata } from "next";
import { DirectionPage } from "@/components/shared/direction-page";
import { blocksA, metaA } from "@/content/directions/a";
import { HeroA } from "@/blocks/a/hero";
import { StatsA } from "@/blocks/a/stats";
import { ServicesA } from "@/blocks/a/services";
import { CasesA } from "@/blocks/a/cases";

export const metadata: Metadata = { title: "Direction A · Signal — Dekimo redesign" };

export default function Page() {
  return (
    <DirectionPage
      meta={metaA}
      blocks={blocksA}
      registry={{ hero: HeroA, stats: StatsA, services: ServicesA, cases: CasesA }}
    />
  );
}
