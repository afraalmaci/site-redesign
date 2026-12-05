import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import type { Contact, Office, Service } from "@/payload-types";
import { toMedia } from "@/lib/cms/to-blocks";
import type { ServicesPageText } from "@/lib/services-page";

type Row = NonNullable<Service["contacts"]>[number];

const initials = (name: string) => {
  const w = name.trim().split(/\s+/);
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
const tel = (p: string) => `tel:${p.replace(/\(0\)/g, "").replace(/[^\d+]/g, "")}`;

/** Contact persons per location, as on dekimo.com's contact pages. */
export function ServiceContacts({ rows, text }: { rows: Row[]; text: ServicesPageText }) {
  const people = rows.filter((r) => typeof r.contact === "object" && typeof r.office === "object");
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {people.map((r) => {
        const person = r.contact as Contact;
        const office = r.office as Office;
        const photo = toMedia(person.photo);
        const phone = person.phone || r.phone;
        return (
          <li key={r.id} className="flex gap-4 rounded-[24px] bg-white/[0.06] p-5 ring-1 ring-white/10 sm:gap-5 sm:rounded-[28px] sm:p-6">
            {photo.src ? (
              <Image src={photo.src} alt="" width={80} height={80} className="size-14 shrink-0 sm:size-20 rounded-full object-cover object-top" />
            ) : (
              <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white/10 font-display text-xl sm:size-20 sm:text-2xl">
                {initials(person.name)}
              </span>
            )}
            <div className="min-w-0 text-[15px]">
              <p className="font-mono text-[13px] uppercase tracking-wider text-[#5fd8ff]">{office.city}</p>
              <p className="mt-1 font-display text-[1.375rem] font-medium leading-tight">{person.name}</p>
              {r.address && <p className="mt-2 whitespace-pre-line leading-snug text-white/60">{r.address}</p>}
              <ul className="mt-3 space-y-1.5">
                {phone && (
                  <li>
                    <a href={tel(phone)} className="inline-flex items-center gap-2 text-white/85 hover:text-white">
                      <Phone aria-hidden className="size-4 shrink-0 text-white/50" />
                      <span className="sr-only">{text.phone} </span>
                      {phone}
                    </a>
                  </li>
                )}
                <li>
                  <a href={`mailto:${person.email}`} className="inline-flex max-w-full items-center gap-2 text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white">
                    <Mail aria-hidden className="size-4 shrink-0 text-white/50" />
                    <span className="sr-only">{text.email} </span>
                    <span className="truncate">{person.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
