import Link from "next/link";
import type { DirectionMeta } from "@/types/blocks";
import { cn } from "@/lib/utils";

/**
 * Review-only UI (not part of the final site): a slim switcher bar and a
 * notes panel per direction. Deliberately neutral so it doesn't compete
 * with the direction being reviewed.
 */
export function ReviewBar({ current }: { current: string }) {
  const items: { id: string; label: string }[] = [
    { id: "a", label: "A · Signal" },
    { id: "b", label: "B · Datasheet" },
    { id: "c", label: "C · Together" },
  ];
  return (
    <div className="review-chrome border-b border-[#d9dde3] bg-[#f4f5f7] text-[#1f2933]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[13px] sm:px-6">
        <span className="font-medium">Design review · Dekimo</span>
        <nav aria-label="Design directions" className="flex items-center gap-1">
          {items.map((it) => (
            <Link
              key={it.id}
              href={`/directions/${it.id}`}
              aria-current={current === it.id ? "page" : undefined}
              className={cn(
                "rounded px-2.5 py-1.5 transition-colors hover:bg-[#e3e6ea] focus-visible:outline-2 focus-visible:outline-[#1f2933]",
                current === it.id && "bg-[#1f2933] text-white hover:bg-[#1f2933]",
              )}
            >
              {it.label}
            </Link>
          ))}
          <a href="#direction-notes" className="ml-2 rounded px-2.5 py-1.5 underline underline-offset-4 hover:bg-[#e3e6ea]">
            Notes ↓
          </a>
        </nav>
      </div>
    </div>
  );
}

export function DirectionNotes({ meta }: { meta: DirectionMeta }) {
  return (
    <section
      id="direction-notes"
      aria-labelledby="direction-notes-title"
      className="review-chrome border-t-4 border-[#1f2933] bg-[#f4f5f7] text-[#1f2933]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#4a5561]">
          Direction {meta.id.toUpperCase()} — review notes
        </p>
        <h2 id="direction-notes-title" className="mt-2 text-3xl font-semibold tracking-tight">
          {meta.name}
        </h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div>
              <h3 className="font-semibold">Concept</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-[#36404a]">{meta.concept}</p>
            </div>
            <div>
              <h3 className="font-semibold">Who it appeals to</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-[#36404a]">{meta.appealsTo}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold">Pros</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#36404a]">
                  {meta.pros.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Cons</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[#36404a]">
                  {meta.cons.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <dl className="space-y-6 text-sm">
            <div>
              <dt className="font-semibold">Palette</dt>
              <dd className="mt-3 grid grid-cols-2 gap-2">
                {meta.palette.map((c) => (
                  <span key={c.name} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-6 shrink-0 rounded border border-black/10"
                      style={{ background: c.value }}
                    />
                    <span>
                      {c.name}
                      <span className="block font-mono text-xs text-[#4a5561]">{c.value}</span>
                    </span>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Typography</dt>
              <dd className="mt-1 text-[#36404a]">{meta.typography}</dd>
            </div>
            <div>
              <dt className="font-semibold">Motion</dt>
              <dd className="mt-1 text-[#36404a]">{meta.motion}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
