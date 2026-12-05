import Link from "next/link";
import { metaA } from "@/content/directions/a";
import { metaB } from "@/content/directions/b";
import { metaC } from "@/content/directions/c";
import { DekimoLogo } from "@/components/brand/dekimo-logo";

const directions = [metaA, metaB, metaC];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <DekimoLogo className="h-9 text-[#14202e]" />
      <h1 className="mt-10 text-4xl font-semibold tracking-tight">Website redesign — design directions</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Three different visual directions for the new dekimo.com homepage. Each uses real content from the
        current site. Pick one, or mix elements.
      </p>
      <Link
        href="/en"
        className="mt-10 block rounded-lg bg-[#14202e] p-6 text-white transition-colors hover:bg-[#22344a]"
      >
        <span className="text-sm font-medium text-white/70">Live from Payload CMS</span>
        <span className="mt-1 block text-xl font-semibold">Homepage at /en (edit it in /admin) →</span>
      </Link>
      <Link
        href="/v6"
        className="mt-3 block rounded-lg border-2 border-[#14202e] p-6 transition-colors hover:bg-[#f4f5f7]"
      >
        <span className="text-sm font-medium text-muted-foreground">Round 6 · current</span>
        <span className="mt-1 block text-xl font-semibold">Round 5 + Apple-style liquid glass →</span>
      </Link>
      <Link href="/v5" className="mt-3 block rounded-lg border border-line p-5 transition-colors hover:border-[#14202e]">
        <span className="text-sm font-medium text-muted-foreground">Round 5 · approved</span>
        <span className="mt-1 block text-lg font-semibold">The board builds itself, the chip becomes the map →</span>
      </Link>
      <h2 className="mt-14 text-sm font-medium text-muted-foreground">Round 1 (kept for reference)</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {directions.map((d) => (
          <li key={d.id}>
            <Link
              href={`/directions/${d.id}`}
              className="flex h-full flex-col rounded-lg border border-line p-6 transition-colors hover:border-[#14202e]"
            >
              <span className="flex gap-1.5" aria-hidden>
                {d.palette.slice(0, 4).map((c) => (
                  <span key={c.value} className="size-6 rounded-full border border-black/10" style={{ background: c.value }} />
                ))}
              </span>
              <span className="mt-6 text-sm font-medium text-muted-foreground">Direction {d.id.toUpperCase()}</span>
              <span className="mt-1 text-xl font-semibold">{d.name}</span>
              <span className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{d.concept.split(". ")[0]}.</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
