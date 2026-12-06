import { N, land, toX, toY } from "@/components/about/map-grid";

export type CityPin = { slug: string; city: string; lat: number; lon: number; href: string };

/**
 * Dot map zoomed in on one city. Other cities are small dots that link to
 * their own page (a mouse shortcut; the page's previous/next links are the accessible route).
 */
export function CityMap({ cities, active, size = 20 }: { cities: CityPin[]; active: string; size?: number }) {
  const here = cities.find((c) => c.slug === active);
  if (!here) return null;
  const clamp = (v: number) => Math.min(Math.max(v, 0), N - size);
  const x = clamp(toX(here.lon) - size / 2);
  const y = clamp(toY(here.lat) - size / 2);
  const k = size / N; // keeps markers a constant size on screen
  const minX = x - 1, maxX = x + size + 1, minY = y - 1, maxY = y + size + 1;

  return (
    <div className="relative isolate aspect-square overflow-hidden">
      <svg viewBox={`${x} ${y} ${size} ${size}`} className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <radialGradient id="city-glow">
            <stop offset="0" stopColor="#5fd8ff" stopOpacity="0.65" />
            <stop offset="1" stopColor="#5fd8ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {land
          .filter(([cx, cy]) => cx >= minX && cx <= maxX && cy >= minY && cy <= maxY)
          .map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx + 0.5} cy={cy + 0.5} r={0.3} fill="#ffffff" fillOpacity={0.16} />
          ))}
        {cities
          .filter((c) => c.slug !== active)
          .map((c) => (
            <a key={c.slug} href={c.href} tabIndex={-1} className="group">
              <g transform={`translate(${toX(c.lon)} ${toY(c.lat)}) scale(${k * 2.2})`}>
                <circle r={1.6} fill="url(#city-glow)" opacity={0.5} />
                <circle r={0.5} fill="#5fd8ff" fillOpacity={0.75} className="transition-all group-hover:fill-white" />
                <circle r={1.4} fill="transparent" />
                <text
                  y={-1.4}
                  textAnchor="middle"
                  fontSize={1.3}
                  fill="#ffffff"
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                  style={{ paintOrder: "stroke", stroke: "#0b1620", strokeWidth: 0.45 }}
                >
                  {c.city}
                </text>
              </g>
            </a>
          ))}
        <g transform={`translate(${toX(here.lon)} ${toY(here.lat)}) scale(${k * 2.2})`}>
          <circle r={3.4} fill="url(#city-glow)" />
          <circle
            r={1.2}
            fill="none"
            stroke="#5fd8ff"
            strokeWidth={0.16}
            className="animate-ping motion-reduce:animate-none"
            style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "2s" }}
          />
          <circle r={1.2} fill="none" stroke="#ffffff" strokeWidth={0.14} />
          <circle r={0.7} fill="#ffffff" />
          <text y={-2} textAnchor="middle" fontSize={1.5} fill="#ffffff" style={{ paintOrder: "stroke", stroke: "#0b1620", strokeWidth: 0.5 }}>
            {here.city}
          </text>
        </g>
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,transparent_60%,var(--ink))]" />
    </div>
  );
}
