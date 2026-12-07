"use client";

import "./(frontend)/globals.css";
import { allFontVariables } from "@/lib/fonts";

/**
 * Last-resort error page, when even the page frame (header, footer) cannot load,
 * e.g. the database is down. It cannot read texts from the CMS, so they are here,
 * in the four site languages; the language is taken from the address.
 */
const texts = {
  en: {
    title: "Something went wrong",
    heading: "Something went wrong on our side.",
    body: "Please try again in a moment. If it keeps happening, email us at",
    retry: "Try again",
  },
  fr: {
    title: "Une erreur est survenue",
    heading: "Une erreur est survenue de notre côté.",
    body: "Veuillez réessayer dans un instant. Si le problème persiste, écrivez-nous à",
    retry: "Réessayer",
  },
  de: {
    title: "Etwas ist schiefgelaufen",
    heading: "Bei uns ist etwas schiefgelaufen.",
    body: "Bitte versuchen Sie es gleich noch einmal. Wenn der Fehler bleibt, schreiben Sie uns an",
    retry: "Erneut versuchen",
  },
  nl: {
    title: "Er ging iets mis",
    heading: "Er ging bij ons iets mis.",
    body: "Probeer het zo meteen opnieuw. Blijft het gebeuren, mail ons dan op",
    retry: "Opnieuw proberen",
  },
};
const EMAIL = "info@dekimo.com";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const first = typeof window === "undefined" ? "en" : window.location.pathname.split("/")[1];
  const lang = (first in texts ? first : "en") as keyof typeof texts;
  const t = texts[lang];
  return (
    <html lang={lang} className={allFontVariables}>
      <body>
        <title>{`${t.title} — Dekimo`}</title>
        <main className="v2 relative flex min-h-svh items-center overflow-hidden bg-[var(--ink)] font-sans text-white">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-48 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(0_204_255/0.18),transparent)]" />
          <div className="relative mx-auto w-full max-w-[90rem] px-5 py-24 sm:px-8">
            <p className="font-mono text-[14px] uppercase tracking-wider text-[#5fd8ff]">Dekimo</p>
            <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.75rem,6.5vw,6rem)] font-medium leading-[0.92] tracking-[-0.025em]">{t.heading}</h1>
            <p className="mt-8 max-w-[52ch] text-[clamp(1.0625rem,1.4vw,1.25rem)] leading-relaxed text-white/75">
              {t.body}{" "}
              <a href={`mailto:${EMAIL}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {EMAIL}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => retry()}
              className="mt-10 inline-flex h-12 items-center rounded-full bg-white px-6 text-[17px] font-medium text-[var(--ink)] hover:bg-[#dff6ff]"
            >
              {t.retry}
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
