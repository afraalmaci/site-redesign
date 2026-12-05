"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export type Person = { id: string; name: string; city: string; phone: string | null; email: string; photo: string | null };

const VISIBLE = 6;
const initials = (name: string) => {
  const w = name.trim().split(/\s+/);
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
const tel = (p: string) => `tel:${p.replace(/\(0\)/g, "").replace(/[^\d+]/g, "")}`;

/**
 * Compact contact tiles. Long lists show the first few with a "show all" toggle;
 * the rest stay in the HTML (hidden) so nothing is lost for search engines.
 */
export function ContactPeople({
  people,
  text,
}: {
  people: Person[];
  text: { phone: string; email: string; showAll: string; showLess: string };
}) {
  const [open, setOpen] = useState(false);
  const more = people.length > VISIBLE;

  return (
    <div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {people.map((p, i) => {
          const extra = i >= VISIBLE;
          return (
            <li
              key={p.id}
              hidden={extra && !open}
              style={extra ? { animationDelay: `${(i - VISIBLE) * 40}ms` } : undefined}
              className={cn(
                "flex min-w-0 gap-3.5 rounded-[22px] bg-white/[0.05] p-4 ring-1 ring-white/10 transition-colors hover:bg-white/[0.08]",
                extra && "animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-400 motion-reduce:animate-none",
              )}
            >
              {p.photo ? (
                <Image src={p.photo} alt="" width={56} height={56} className="size-12 shrink-0 rounded-full object-cover object-top" />
              ) : (
                <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-lg">
                  {initials(p.name)}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[12px] uppercase tracking-wider text-[#5fd8ff]">{p.city}</p>
                <p className="truncate font-display text-[1.125rem] font-medium leading-tight">{p.name}</p>
                <a
                  href={`mailto:${p.email}`}
                  title={p.email}
                  className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[14px] text-white/75 hover:text-white"
                >
                  <Mail aria-hidden className="size-3.5 shrink-0 text-white/45" />
                  <span className="sr-only">{text.email} </span>
                  <span className="truncate underline decoration-white/20 underline-offset-4">{p.email}</span>
                </a>
                {p.phone && (
                  <a href={tel(p.phone)} className="mt-1 flex items-center gap-1.5 text-[14px] text-white/75 hover:text-white">
                    <Phone aria-hidden className="size-3.5 shrink-0 text-white/45" />
                    <span className="sr-only">{text.phone} </span>
                    {p.phone}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {more && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] text-white ring-1 ring-white/25 transition-colors hover:bg-white/10"
        >
          {open ? text.showLess : text.showAll.replace("{count}", String(people.length))}
          <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
        </button>
      )}
    </div>
  );
}
