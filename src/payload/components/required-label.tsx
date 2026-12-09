"use client";
import { FieldLabel } from "@payloadcms/ui";
import type { FieldLabelClientProps } from "payload";

/** Label with the red asterisk, for fields required in each language (requiredInEachLanguage). */
export function RequiredLabel({ field, path }: FieldLabelClientProps) {
  const f = field as { label?: unknown; name?: string; localized?: boolean } | undefined;
  if (f?.label === false) return null;
  return <FieldLabel label={(f?.label ?? f?.name) as never} localized={f?.localized} path={path} required />;
}
