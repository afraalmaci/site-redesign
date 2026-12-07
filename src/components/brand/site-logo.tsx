import { DekimoLogo } from "@/components/brand/dekimo-logo";
import type { LogoImage } from "@/lib/cms/queries";
import { cn } from "@/lib/utils";

/**
 * The company logo: the one uploaded in Site → Logo, or the built-in Dekimo logo.
 * `className` sets the height (e.g. h-7); the width follows the image.
 */
export function SiteLogo({ image, className }: { image: LogoImage; className?: string }) {
  if (!image) return <DekimoLogo className={className} />;
  return (
    // An uploaded SVG is shown as is; next/image would not resize it anyway.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.url}
      alt="Dekimo"
      width={image.width ?? undefined}
      height={image.height ?? undefined}
      className={cn("w-auto max-w-[220px] object-contain object-left", className)}
    />
  );
}
