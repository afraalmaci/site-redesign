import type { Metadata } from "next";
import { DirectionPage } from "@/components/shared/direction-page";
import { blocksB, metaB } from "@/content/directions/b";
import { HeroB } from "@/blocks/b/hero";
import { ProcessB } from "@/blocks/b/process";
import { CasesB } from "@/blocks/b/cases";
import { LocationsB } from "@/blocks/b/locations";

export const metadata: Metadata = { title: "Direction B · Datasheet — Dekimo redesign" };

export default function Page() {
  return (
    <DirectionPage
      meta={metaB}
      blocks={blocksB}
      registry={{ hero: HeroB, process: ProcessB, cases: CasesB, locations: LocationsB }}
    />
  );
}
