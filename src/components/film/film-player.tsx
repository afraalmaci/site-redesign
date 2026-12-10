"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type Film = {
  src: string;
  type?: string;
  poster: { src: string; alt: string } | null;
  title: string;
  play: string;
  close: string;
  label: string;
};

/** Poster with a play button; the video (≈24 MB) only loads once it is pressed. */
export function FilmPlayer({ film, className }: { film: Film; className?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-[var(--ink)]", className)}>
      {playing ? (
        <video
          src={film.src}
          controls
          autoPlay
          playsInline
          aria-label={film.title}
          className="absolute inset-0 size-full bg-black object-contain"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="no-press group absolute inset-0 size-full text-white">
          {film.poster && (
            <Image src={film.poster.src} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          )}
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(closest-side,rgb(8_19_29/0.15),rgb(8_19_29/0.55))]" />
          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4">
            <span className="relative flex size-20 items-center justify-center rounded-full bg-white text-[var(--ink)] shadow-[0_20px_50px_-12px_rgb(0_0_0/0.6)] transition-transform duration-300 group-hover:scale-110 sm:size-24">
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s] motion-reduce:animate-none" />
              <Play aria-hidden className="relative ml-1 size-8 fill-current sm:size-9" />
            </span>
            <span className="rounded-full bg-[#08131d]/60 px-4 py-1.5 text-[15px] backdrop-blur">{film.play}</span>
          </span>
        </button>
      )}
    </div>
  );
}

/** Header button that opens the film full screen (native <dialog>; Esc closes it and stops the video). */
export function FilmButton({ film, tone, className, onOpen }: { film: Film; tone: "dark" | "light"; className?: string; onOpen?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          onOpen?.();
          setOpen(true);
        }}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] transition-colors",
          tone === "dark" ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-[#0b1620]/80 hover:bg-[#0b1620]/5 hover:text-[#0b1620]",
          className,
        )}
      >
        <span
          aria-hidden
          className={cn(
            "flex size-6 items-center justify-center rounded-full",
            tone === "dark" ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white",
          )}
        >
          <Play className="ml-px size-3 fill-current" />
        </span>
        {film.label}
      </button>
      <dialog
        ref={dialog}
        aria-label={film.title}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-[#08131d]/92 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
            <div className="pointer-events-auto flex w-full max-w-6xl justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-11 items-center justify-center rounded-full bg-white text-[var(--ink)] hover:bg-white/85"
              >
                <X aria-hidden className="size-5" />
                <span className="sr-only">{film.close}</span>
              </button>
            </div>
            <video
              src={film.src}
              poster={film.poster?.src}
              controls
              autoPlay
              playsInline
              aria-label={film.title}
              className="pointer-events-auto max-h-[80dvh] w-full max-w-6xl rounded-2xl bg-black animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none"
            />
          </div>
        )}
      </dialog>
    </>
  );
}
