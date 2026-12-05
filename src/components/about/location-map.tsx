import { N, land, toX, toY } from "./map-grid";

export type MapOffice = { city: string; lat: number; lon: number; lab?: boolean };

/** Pixel map of the offices, in the style of the homepage's closing map. Decorative: the list next to it carries the names. */
export function LocationMap({ offices, className }: { offices: MapOffice[]; className?: string }) {
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className={className} aria-hidden>
      <defs>
        <radialGradient id="loc-glow">
          <stop offset="0" stopColor="#5fd8ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5fd8ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="loc-fade" cx="0.5" cy="0.5" r="0.55">
          <stop offset="0.6" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="loc-mask">
          <rect width={N} height={N} fill="url(#loc-fade)" />
        </mask>
      </defs>
      <g mask="url(#loc-mask)">
        {land.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x + 0.5} cy={y + 0.5} r={0.3} fill="#ffffff" fillOpacity={0.2} />
        ))}
      </g>
      {offices.map((o) => (
        <g key={o.city} transform={`translate(${toX(o.lon)} ${toY(o.lat)})`}>
          <circle r={2.6} fill="url(#loc-glow)" />
          <circle r={0.62} fill={o.lab ? "#ffffff" : "#5fd8ff"} />
        </g>
      ))}
    </svg>
  );
}
