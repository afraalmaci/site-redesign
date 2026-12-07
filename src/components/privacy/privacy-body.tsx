/**
 * One privacy section body: blank line = paragraph, "- " lines = bullet list,
 * the email address becomes a mailto link. Used by /privacy and the form pop-up.
 */
export function PrivacyBody({ body, email }: { body: string; email: string }) {
  const withLink = (line: string) =>
    line.split(email).flatMap((part, i) =>
      i === 0
        ? [part]
        : [
            <a key={i} href={`mailto:${email}`} className="text-[var(--link)] underline underline-offset-4 hover:decoration-2">
              {email}
            </a>,
            part,
          ],
    );
  return body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) => {
      const lines = block.split("\n");
      if (lines.every((l) => l.trim().startsWith("- "))) {
        return (
          <ul key={i} className="mt-5 space-y-2 pl-1">
            {lines.map((l) => (
              <li key={l} className="flex gap-3">
                <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-[#00a3cc]" />
                <span>{withLink(l.trim().slice(2))}</span>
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
