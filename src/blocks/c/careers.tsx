import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CareersBlock } from "@/types/blocks";
import { Reveal, RevealLi } from "@/components/shared/motion";
import { PlaceholderImage } from "@/components/shared/placeholder-image";

export function CareersC({ eyebrow, heading, intro, values, tracks, media, cta }: CareersBlock) {
  return (
    <section aria-labelledby="careers-c-title" className="px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="rounded-[2rem] bg-brand text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium uppercase tracking-[0.14em] text-[#7fdcff]">{eyebrow}</p>
              <h2 id="careers-c-title" className="mt-4 font-display text-4xl leading-[1.05] sm:text-6xl">
                {heading}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#c9d6e5]">{intro}</p>

              <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {values.map((v, i) => (
                  <RevealLi key={v.title} delay={i * 0.06}>
                    <h3 className="font-semibold">{v.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[#c9d6e5]">{v.body}</p>
                  </RevealLi>
                ))}
              </ul>
            </div>
            {media && (
              <Reveal className="lg:col-span-6">
                <PlaceholderImage media={media} tone="dark" className="aspect-[4/3] rounded-[1.5rem]" />
              </Reveal>
            )}
          </div>

          <ul className="mt-16 grid gap-4 md:grid-cols-3">
            {tracks.map((t) => (
              <li key={t.title}>
                <Link
                  href={t.href}
                  className="group flex h-full flex-col rounded-2xl border border-white/15 p-6 transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  <span className="flex items-center justify-between font-semibold">
                    {t.title}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 text-[15px] leading-relaxed text-[#c9d6e5]">{t.body}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={cta.href}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-brand transition-transform hover:-translate-y-0.5"
          >
            {cta.label}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
