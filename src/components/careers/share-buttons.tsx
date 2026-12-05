"use client";

import { useState } from "react";
import { Check, Link2, Mail } from "lucide-react";
import type { CareersText } from "@/lib/careers";
import { LinkedInIcon } from "./linkedin-icon";

const pill =
  "inline-flex h-10 items-center gap-2 rounded-full border border-[#0b1620]/15 bg-white px-4 text-[15px] transition-colors hover:border-[#0b1620]/40";

/** Share a vacancy on LinkedIn, by email, or copy its link (as on dekimo.com, plus copy). */
type ShareText = Pick<CareersText, "shareHeading" | "shareLinkedIn" | "shareEmail" | "copyLink" | "linkCopied">;

export function ShareButtons({ url, title, text }: { url: string; title: string; text: ShareText }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <p className="text-[15px] font-medium">{text.shareHeading}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a
          className={pill}
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedInIcon className="size-4 text-[#0a66c2]" />
          {text.shareLinkedIn}
        </a>
        <a className={pill} href={`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`}>
          <Mail aria-hidden className="size-4" />
          {text.shareEmail}
        </a>
        <button type="button" className={pill} onClick={copy}>
          {copied ? <Check aria-hidden className="size-4 text-[#00a3cc]" /> : <Link2 aria-hidden className="size-4" />}
          <span aria-live="polite">{copied ? text.linkCopied : text.copyLink}</span>
        </button>
      </div>
    </div>
  );
}
