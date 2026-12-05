import type { LogosBlock } from "@/types/blocks";
import { LogoMarquee } from "@/components/shared/logo-marquee";

/** Client names as text until official logo files are provided. */
export function LogosC({ heading, clients }: LogosBlock) {
  return (
    <section aria-labelledby="logos-c-title" className="border-y border-line py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id="logos-c-title" className="text-center text-sm font-medium text-muted-foreground">
          {heading}
        </h2>
        <LogoMarquee
          items={clients}
          label="Selected Dekimo clients"
          className="mt-6"
          itemClassName="font-display text-3xl text-[#4a5868] sm:text-4xl"
        />
      </div>
    </section>
  );
}
