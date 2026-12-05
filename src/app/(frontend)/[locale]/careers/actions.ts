"use server";

import { getPayloadClient, getCareers } from "@/lib/cms/queries";
import { isLocale, defaultLocale } from "@/i18n";
import { RETENTION_MONTHS } from "@/payload/collections/Applications";
import { CV_MAX_BYTES, CV_MIME_TYPES } from "@/payload/collections/CvFiles";

export type ApplyField = "name" | "email" | "cv" | "consent" | "form";
export type ApplyState = {
  status: "idle" | "error" | "success";
  errors?: Partial<Record<ApplyField, string>>;
  values?: { name: string; email: string; message: string };
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** First bytes of PDF, DOCX (zip) and DOC (OLE) files: the browser's MIME type alone can be faked. */
function looksLikeCv(bytes: Uint8Array) {
  const hex = Array.from(bytes.slice(0, 4), (b) => b.toString(16).padStart(2, "0")).join("");
  return hex === "25504446" || hex === "504b0304" || hex === "d0cf11e0";
}

/** Application form (vacancy page and open application). */
export async function apply(_prev: ApplyState, form: FormData): Promise<ApplyState> {
  const str = (k: string) => String(form.get(k) ?? "").trim();
  const localeRaw = str("locale");
  const locale = isLocale(localeRaw) ? localeRaw : defaultLocale;
  const { text } = await getCareers(locale);

  const values = { name: str("name").slice(0, 200), email: str("email").slice(0, 200), message: str("message").slice(0, 5000) };

  // Honeypot: real visitors never see or fill this field.
  if (str("website")) return { status: "success" };

  const errors: ApplyState["errors"] = {};
  if (!values.name) errors.name = text.errorRequired;
  if (!values.email) errors.email = text.errorRequired;
  else if (!EMAIL.test(values.email)) errors.email = text.errorEmail;
  if (form.get("consent") !== "on") errors.consent = text.errorConsent;

  const file = form.get("cv");
  const cv = file instanceof File && file.size > 0 ? file : null;
  let cvBytes: Buffer | null = null;
  if (cv) {
    if (cv.size > CV_MAX_BYTES) errors.cv = text.errorCvSize;
    else {
      cvBytes = Buffer.from(await cv.arrayBuffer());
      if (!CV_MIME_TYPES.includes(cv.type) || !looksLikeCv(cvBytes)) errors.cv = text.errorCvType;
    }
  }
  if (Object.keys(errors).length) return { status: "error", errors, values };

  try {
    const payload = await getPayloadClient();

    // Vacancy (must be published) or open application.
    let job: number | undefined;
    let office: number | undefined;
    let track = str("track") || undefined;
    const jobId = Number(str("job"));
    if (jobId) {
      const { docs } = await payload.find({
        collection: "jobs",
        where: { id: { equals: jobId }, _status: { equals: "published" } },
        depth: 0,
        limit: 1,
      });
      if (!docs[0]) return { status: "error", errors: { form: text.errorGeneric }, values };
      job = docs[0].id;
      office = typeof docs[0].office === "number" ? docs[0].office : docs[0].office.id;
      track = docs[0].track;
    } else {
      const officeId = Number(str("office"));
      if (officeId) office = officeId;
    }

    let cvId: number | undefined;
    if (cv && cvBytes) {
      try {
        const doc = await payload.create({
          collection: "cv-files",
          data: { office },
          file: { data: cvBytes, mimetype: cv.type, name: cv.name.replace(/[^\w.\- ]+/g, "_"), size: cv.size },
        });
        cvId = doc.id;
      } catch {
        // Payload also checks the file itself (e.g. a damaged PDF).
        return { status: "error", errors: { cv: text.errorCvType }, values };
      }
    }

    const now = new Date();
    const deleteAfter = new Date(now);
    deleteAfter.setMonth(deleteAfter.getMonth() + RETENTION_MONTHS);

    await payload.create({
      collection: "applications",
      data: {
        ...values,
        job,
        office,
        track,
        cv: cvId,
        locale,
        consentAt: now.toISOString(),
        deleteAfter: deleteAfter.toISOString(),
        status: "new",
      },
    });
    return { status: "success" };
  } catch (err) {
    console.error("[apply]", err);
    return { status: "error", errors: { form: text.errorGeneric }, values };
  }
}
