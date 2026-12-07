"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { PlainText } from "@/components/shared/plain-text";
import { cn } from "@/lib/utils";

export type PrivacyDialogData = {
  heading: string;
  close: string;
  email: string;
  sections: { id: string; heading: string; body: string }[];
};

/**
 * Link-style button that opens the privacy statement in a pop-up, so applicants
 * read it without leaving the form. Native <dialog>: Esc closes it, focus stays inside.
 */
export function PrivacyDialog({ label, data, className }: { label: string; data: PrivacyDialogData; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    // Keep the page behind still while the pop-up is open.
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className={className}>
        {label}
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="privacy-dialog-title"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        className="m-auto max-h-[min(88dvh,56rem)] w-[min(100%-2rem,46rem)] overflow-hidden rounded-[28px] bg-[var(--paper)] p-0 text-[#2a333b] shadow-[0_40px_80px_-30px_rgb(8_19_29/0.6)] backdrop:bg-[#08131d]/70 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="flex max-h-[inherit] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-[#0b1620]/10 px-6 py-5 sm:px-10">
              <h2 id="privacy-dialog-title" className="font-display text-[clamp(1.5rem,3vw,2rem)] font-medium leading-tight text-foreground">
                {data.heading}
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] text-white hover:bg-[#1c2a36]"
              >
                <X aria-hidden className="size-5" />
                <span className="sr-only">{data.close}</span>
              </button>
            </div>
            <div className="overflow-y-auto overscroll-contain px-6 pb-10 text-[17px] leading-relaxed sm:px-10">
              {data.sections.map((s) => (
                <section key={s.id} className={cn("border-t border-[#0b1620]/10 pt-7 first:border-t-0", "mt-7")}>
                  <h3 className="font-display text-[1.375rem] font-medium leading-tight text-foreground">{s.heading}</h3>
                  <div className="mt-3">
                    <PlainText text={s.body} email={data.email} />
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
