import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** Colour of the signal line and sails. Defaults to the direction's --signal token. */
  signal?: string;
  title?: string;
};

/**
 * Vector RECREATION of the Dekimo logo (wordmark + signal pulse + sails),
 * made from the 2020 raster PNG. Replace with the official SVG once supplied.
 */
export function DekimoLogo({ className, signal = "var(--signal)", title = "Dekimo" }: Props) {
  return (
    <svg
      viewBox="0 0 148 34"
      role="img"
      aria-label={title}
      className={cn("h-7 w-auto", className)}
    >
      <text
        x="0"
        y="22"
        textLength="100"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{ font: "400 27px var(--font-sans), system-ui, sans-serif", letterSpacing: "-0.02em" }}
      >
        dekimo
      </text>
      <path
        d="M0 30 H66 l3 -7 l3.5 11 l3.5 -11 l3 7 H104"
        fill="none"
        stroke={signal}
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g fill={signal}>
        <path d="M112 30 C113 18 117 9 121 6 C122 14 124 23 128 30 Z" opacity="0.55" />
        <path d="M119 30 C120 18 124 9 128 6 C129 14 131 23 135 30 Z" opacity="0.75" />
        <path d="M126 30 C127 18 131 9 135 6 C136 14 138 23 142 30 Z" />
      </g>
    </svg>
  );
}
