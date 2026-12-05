"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Copies an address to the clipboard, with a short "Copied" confirmation. */
export function CopyEmail({ email, copy, copied, className }: { email: string; copy: string; copied: string; className?: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(t);
  }, [done]);

  return (
    <button
      type="button"
      onClick={() => navigator.clipboard?.writeText(email).then(() => setDone(true), () => {})}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] ring-1 transition-colors",
        done ? "bg-[#5fd8ff] text-[var(--ink)] ring-[#5fd8ff]" : "text-white/85 ring-white/25 hover:bg-white/10",
        className,
      )}
    >
      {done ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
