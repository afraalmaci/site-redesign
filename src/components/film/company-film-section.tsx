import { FilmPlayer } from "@/components/film/film-player";
import { getCompanyFilm } from "@/lib/cms/queries";
import type { Locale } from "@/i18n";

/** Section with the company film: text left, player right. Renders nothing without a video. */
export async function CompanyFilmSection({ locale, tone = "light" }: { locale: Locale; tone?: "light" | "dark" }) {
  const { film, text } = await getCompanyFilm(locale);
  if (!film) return null;
  const dark = tone === "dark";
  return (
    <section
      aria-labelledby="film-title"
      data-tone={dark ? "dark" : undefined}
      className={dark ? "bg-[var(--ink)] text-white" : "border-t border-line bg-[var(--paper)]"}
    >
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-32">
        <div className="lg:col-span-4">
          <p className={`font-mono text-[14px] uppercase tracking-wider ${dark ? "text-[#5fd8ff]" : "text-[var(--link)]"}`}>{text.eyebrow}</p>
          <h2 id="film-title" className="mt-4 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.0] tracking-[-0.015em]">
            {text.heading}
          </h2>
          <p className={`mt-6 max-w-[48ch] text-[17px] leading-relaxed ${dark ? "text-white/75" : "text-[#2a333b]"}`}>{text.body}</p>
        </div>
        <div className="lg:col-span-8">
          <FilmPlayer film={film} className="rounded-[32px]" />
        </div>
      </div>
    </section>
  );
}
