"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { fmt } from "@/lib/labels";

export type CertificatePage = { src: string; alt: string; width: number; height: number };

/**
 * Thumbnails of a certificate's pages. Clicking one opens a full-screen viewer
 * (native <dialog>: Esc closes it, focus stays inside) with arrows between pages.
 */
export function CertificatePages({
  title,
  pages,
  text,
}: {
  title: string;
  pages: CertificatePage[];
  text: { page: string; view: string; close: string; previous: string; next: string; openFull: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const total = pages.length;

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const go = (step: number) => setOpen((i) => (i === null ? i : (i + step + total) % total));
  const current = open === null ? null : pages[open];

  return (
    <>
      <ul className={total > 1 ? "grid grid-cols-2 gap-4 sm:gap-6" : "grid grid-cols-2 gap-4 sm:gap-6 [&>li]:col-start-1"}>
        {pages.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-[20px] bg-white p-2 shadow-[0_24px_48px_-28px_rgb(11_22_32/0.45)] ring-1 ring-[#0b1620]/10 transition-transform duration-500 hover:-translate-y-1 focus-visible:-translate-y-1"
            >
              <span className="sr-only">
                {fmt(text.view, { title })}
                {total > 1 ? ` (${fmt(text.page, { n: i + 1, total })})` : ""}
              </span>
              <Image
                src={p.src}
                alt=""
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="h-auto w-full rounded-[14px]"
              />
              <span
                aria-hidden
                className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full bg-[var(--ink)] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Expand className="size-4" />
              </span>
            </button>
            {total > 1 && <p className="mt-3 text-center text-[13px] text-muted-foreground">{fmt(text.page, { n: i + 1, total })}</p>}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (total < 2) return;
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-[#08131d]/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8">
            <div className="pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-4">
              <p className="min-w-0 truncate text-[15px] text-white/80">
                {title}
                {total > 1 && <span className="text-white/50"> · {fmt(text.page, { n: (open ?? 0) + 1, total })}</span>}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={current.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden h-10 items-center gap-1.5 rounded-full px-4 text-[14px] ring-1 ring-white/25 hover:bg-white/10 sm:inline-flex"
                >
                  {text.openFull}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(null)}
                  className="flex size-10 items-center justify-center rounded-full bg-white text-[var(--ink)] hover:bg-[#dff6ff]"
                >
                  <X aria-hidden className="size-5" />
                  <span className="sr-only">{text.close}</span>
                </button>
              </div>
            </div>
            <div className="pointer-events-auto relative flex min-h-0 w-full max-w-3xl flex-1 items-center justify-center">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(min-width: 768px) 48rem, 100vw"
                className="max-h-full w-auto rounded-lg bg-white object-contain animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none"
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute left-0 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur hover:bg-white/20 sm:-left-16"
                  >
                    <ChevronLeft aria-hidden className="size-5" />
                    <span className="sr-only">{text.previous}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute right-0 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25 backdrop-blur hover:bg-white/20 sm:-right-16"
                  >
                    <ChevronRight aria-hidden className="size-5" />
                    <span className="sr-only">{text.next}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
