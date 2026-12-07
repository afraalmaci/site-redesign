"use client";

import { useActionState, useId } from "react";
import { CheckCircle2, Paperclip } from "lucide-react";
import { apply, type ApplyState } from "@/app/(frontend)/[locale]/careers/actions";
import { fmt } from "@/lib/labels";
import type { CareersText } from "@/lib/careers";
import { cn } from "@/lib/utils";
import { PrivacyDialog, type PrivacyDialogData } from "@/components/privacy/privacy-dialog";

type Option = { value: string; label: string };

/**
 * Application form. With `jobId` it applies to that vacancy; without, it is an
 * open application with area and location pickers.
 */
export function ApplyForm({
  text,
  locale,
  months,
  jobId,
  privacy,
  privacyHref,
  tracks,
  offices,
  tone = "light",
}: {
  text: CareersText;
  locale: string;
  /** Address of the privacy statement page, in this language. */
  privacyHref: string;
  months: number;
  jobId?: number;
  /** The privacy statement, shown in a pop-up; without it the link goes to /privacy. */
  privacy?: PrivacyDialogData;
  tracks?: Option[];
  offices?: Option[];
  tone?: "light" | "dark";
}) {
  const [state, action, pending] = useActionState<ApplyState, FormData>(apply, { status: "idle" });
  const id = useId();
  const err = state.errors ?? {};
  const dark = tone === "dark";
  const privacyLinkClass = cn(
    "ml-8 mt-1 inline-block text-left text-[15px] underline underline-offset-4 hover:decoration-2",
    dark ? "text-[#5fd8ff]" : "text-[var(--link)]",
  );

  if (state.status === "success") {
    return (
      <div role="status" className="py-6">
        <CheckCircle2 aria-hidden className="size-8 text-[#00a3cc]" />
        <p className="mt-4 font-display text-3xl font-medium">{text.formSuccessHeading}</p>
        <p className={cn("mt-2 text-[17px] leading-relaxed", dark ? "text-white/75" : "text-muted-foreground")}>
          {text.formSuccessBody}
        </p>
      </div>
    );
  }

  const field = cn(
    "mt-2 block w-full rounded-2xl border px-4 py-3 text-[16px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#00a3cc]",
    dark
      ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-white/40"
      : "border-[#0b1620]/15 bg-white text-foreground focus:border-[#0b1620]/40",
  );
  const label = "block text-[15px] font-medium";
  const hint = cn("mt-1.5 text-[14px]", dark ? "text-white/60" : "text-muted-foreground");
  const error = (k: keyof NonNullable<ApplyState["errors"]>) =>
    err[k] ? (
      <p id={`${id}-${k}-error`} className="mt-1.5 text-[14px] font-medium text-[#c62828]">
        {err[k]}
      </p>
    ) : null;
  const described = (k: string, extra?: string) => [err[k as keyof typeof err] && `${id}-${k}-error`, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form action={action} noValidate className="space-y-5">
      <input type="hidden" name="locale" value={locale} />
      {jobId && <input type="hidden" name="job" value={jobId} />}
      {/* Honeypot for bots; hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            {text.formName}
          </label>
          <input
            id={`${id}-name`}
            name="name"
            required
            autoComplete="name"
            defaultValue={state.values?.name}
            aria-invalid={!!err.name}
            aria-describedby={described("name")}
            className={field}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            {text.formEmail}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.values?.email}
            aria-invalid={!!err.email}
            aria-describedby={described("email")}
            className={field}
          />
          {error("email")}
        </div>
      </div>

      {!jobId && (tracks?.length || offices?.length) ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {tracks && (
            <div>
              <label htmlFor={`${id}-track`} className={label}>
                {text.formTrack}
              </label>
              <select id={`${id}-track`} name="track" className={field} defaultValue="">
                <option value="">{text.formAny}</option>
                {tracks.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          {offices && (
            <div>
              <label htmlFor={`${id}-office`} className={label}>
                {text.formOffice}
              </label>
              <select id={`${id}-office`} name="office" className={field} defaultValue="">
                <option value="">{text.formAny}</option>
                {offices.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      ) : null}

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          {text.formMessage}
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} defaultValue={state.values?.message} className={cn(field, "resize-y")} />
      </div>

      <div>
        <label htmlFor={`${id}-cv`} className={label}>
          {text.formCv}
        </label>
        <div className="relative mt-2">
          <Paperclip aria-hidden className={cn("pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2", dark ? "text-white/60" : "text-muted-foreground")} />
          <input
            id={`${id}-cv`}
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            aria-invalid={!!err.cv}
            aria-describedby={described("cv", `${id}-cv-hint`)}
            className={cn(
              field,
              "mt-0 pl-10 file:mr-3 file:rounded-full file:border-0 file:px-3 file:py-1 file:text-[14px] file:font-medium",
              dark ? "file:bg-white file:text-[var(--ink)]" : "file:bg-[var(--ink)] file:text-white",
            )}
          />
        </div>
        <p id={`${id}-cv-hint`} className={hint}>
          {text.formCvHint}
        </p>
        {error("cv")}
      </div>

      <div>
        <label className="flex items-start gap-3 text-[15px] leading-relaxed">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!err.consent}
            aria-describedby={described("consent")}
            className="mt-1 size-5 shrink-0 accent-[#00a3cc]"
          />
          <span className={dark ? "text-white/80" : "text-[#2a333b]"}>{fmt(text.formConsent, { months })}</span>
        </label>
        {privacy ? (
          <PrivacyDialog label={text.formPrivacyLink} data={privacy} className={privacyLinkClass} />
        ) : (
          <a href={privacyHref} className={privacyLinkClass}>
            {text.formPrivacyLink}
          </a>
        )}
        {error("consent")}
      </div>

      {err.form && (
        <p role="alert" className="rounded-2xl bg-[#c62828]/10 px-4 py-3 text-[15px] font-medium text-[#c62828]">
          {err.form}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={cn(
          "inline-flex h-12 items-center rounded-full px-7 text-[17px] font-medium transition-colors disabled:opacity-60",
          dark ? "bg-white text-[var(--ink)] hover:bg-[#dff6ff]" : "bg-[var(--ink)] text-white hover:bg-[#1c3346]",
        )}
      >
        {pending ? text.formSending : text.formSubmit}
      </button>
      <p aria-live="polite" className="sr-only">
        {state.status === "error" ? Object.values(err).filter(Boolean).join(" ") : ""}
      </p>
    </form>
  );
}
