import type { ReactNode } from "react";
import Link from "next/link";

/** Where a mention of a certificate links to: ISO → /quality, BELAC → its section there. */
export function certificateHref(text: string | null | undefined): string | null {
  if (!text) return null;
  if (/BELAC/i.test(text)) return "/quality#belac";
  if (/ISO\s*9001/i.test(text)) return "/quality";
  return null;
}

/** Turns "ISO 9001:2015" and "BELAC 082-TEST" inside a sentence into links to /quality. */
export function linkCertificates(text: string, prefix: string, className?: string): ReactNode[] {
  return text.split(/(ISO 9001:2015|BELAC 082-TEST)/).map((part, i) => {
    const href = i % 2 ? certificateHref(part) : null;
    return href ? (
      <Link key={i} href={`${prefix}${href}`} className={className}>
        {part}
      </Link>
    ) : (
      part
    );
  });
}
