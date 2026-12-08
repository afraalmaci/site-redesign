import { cn } from "@/lib/utils";

/**
 * Filter chips on small screens: one line that scrolls sideways
 * (bleeding to the screen edge) instead of wrapping into a tall, lumpy pill.
 * From sm up it changes nothing: give the pill `sm:flex-wrap` to wrap there as before.
 * Give the chips `shrink-0 whitespace-nowrap`.
 */
export function ChipRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    // Scrolling clips to the box, so the box reaches 56px above and below the pill (its glass
    // shadow is 0 12px 40px) and gives the space back with negative margins: same layout, no
    // cut-off shadow band. Only the pill takes taps, not the empty margin around it.
    <div
      className={cn(
        "pointer-events-none -mx-5 -my-14 min-w-0 overflow-x-auto px-5 py-14 [scrollbar-width:none] [&>*]:pointer-events-auto",
        "sm:pointer-events-auto sm:m-0 sm:overflow-visible sm:p-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
