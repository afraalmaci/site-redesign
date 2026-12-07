import type { ReactNode } from "react";

/**
 * Renders the light text markup editors type into CMS textareas:
 * blank line = paragraph, "- " lines = bullet list, "## " = small heading.
 * Optionally turns an email address into a mailto link and sets a bullet's
 * "Term: explanation" lead in bold. Long runs of short bullets (tool lists)
 * flow into two columns.
 */
export function PlainText({
  text,
  email,
  leadTerms = false,
  heading: Heading = "h4",
  headingClassName = "mt-10 font-display text-[1.25rem] font-medium leading-snug text-foreground first:mt-0",
}: {
  text: string;
  email?: string;
  leadTerms?: boolean;
  heading?: "h3" | "h4" | "h5";
  headingClassName?: string;
}) {
  const withLink = (line: string): ReactNode[] =>
    !email
      ? [line]
      : line.split(email).flatMap((part, i) =>
          i === 0
            ? [part]
            : [
                <a key={i} href={`mailto:${email}`} className="text-[var(--link)] underline underline-offset-4 hover:decoration-2">
                  {email}
                </a>,
                part,
              ],
        );
  const bullet = (line: string) => {
    const lead = leadTerms ? /^([^:]{2,48}):\s+(.+)$/.exec(line) : null;
    return lead ? (
      <>
        <strong className="font-medium text-foreground">{lead[1]}</strong>
        {": "}
        {withLink(lead[2])}
      </>
    ) : (
      withLink(line)
    );
  };

  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => {
      if (block.startsWith("## ")) {
        return (
          <Heading key={i} className={headingClassName}>
            {block.slice(3)}
          </Heading>
        );
      }
      const lines = block.split("\n").map((l) => l.trim());
      if (lines.every((l) => l.startsWith("- "))) {
        const items = lines.map((l) => l.slice(2));
        const columns = items.length >= 6 && items.every((t) => t.length <= 48);
        return (
          <ul key={i} className={`mt-5 pl-1 first:mt-0 ${columns ? "gap-x-8 sm:columns-2" : ""}`}>
            {items.map((t, k) => (
              <li key={k} className="mb-2 flex break-inside-avoid gap-3">
                <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-[#00a3cc]" />
                <span>{bullet(t)}</span>
              </li>
            ))}
          </ul>
        );
      }
      return (
        <p key={i} className="mt-5 first:mt-0">
          {withLink(block)}
        </p>
      );
    });
}
