import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import type { Contact, Media } from "@/payload-types";
import type { CareersText } from "@/lib/careers";
import { fmt } from "@/lib/labels";
import { LinkedInIcon } from "./linkedin-icon";

/** First and last name initials ("Anja Van Den Broecke" → "AB"). */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
};

/** Mirrors mediaSrc in lib/cms/to-blocks: same-origin files as relative paths for next/image. */
const src = (url: string) => {
  const origin = process.env.NEXT_PUBLIC_SERVER_URL;
  return origin && url.startsWith(origin) ? url.slice(origin.length) : url;
};

/** The person candidates can contact about a vacancy. */
export function JobContact({ contact, email, text }: { contact: Contact; email?: string | null; text: CareersText }) {
  const mail = email || contact.email;
  const photo = typeof contact.photo === "object" ? (contact.photo as Media | null) : null;
  const photoUrl = photo?.sizes?.thumbnail?.url ?? photo?.url;
  return (
    <div>
      <p className="text-[15px] font-medium">{text.contactHeading}</p>
      <div className="mt-4 flex items-center gap-4">
        {photoUrl ? (
          <Image
            src={src(photoUrl)}
            alt=""
            width={64}
            height={64}
            className="size-16 shrink-0 rounded-full object-cover object-top"
          />
        ) : (
          <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[var(--ink)] font-display text-xl text-white">
            {initials(contact.name)}
          </span>
        )}
        <div className="min-w-0">
          <p className="font-display text-[1.375rem] font-medium leading-tight">{contact.name}</p>
          {contact.role && <p className="text-[14px] text-muted-foreground">{contact.role}</p>}
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-[15px]">
        <li>
          <a href={`mailto:${mail}`} className="inline-flex max-w-full items-center gap-2 text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-4 hover:decoration-[var(--link)]">
            <Mail aria-hidden className="size-4 shrink-0" />
            <span className="truncate">{mail}</span>
          </a>
        </li>
        {contact.phone && (
          <li>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-2 text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-4 hover:decoration-[var(--link)]">
              <Phone aria-hidden className="size-4" />
              {contact.phone}
            </a>
          </li>
        )}
        {contact.linkedin && (
          <li>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--link)] underline decoration-[var(--link)]/30 underline-offset-4 hover:decoration-[var(--link)]"
            >
              <LinkedInIcon className="size-4" />
              {fmt(text.contactLinkedIn, { name: contact.name })}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
