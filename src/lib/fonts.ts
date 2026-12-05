import {
  Barlow,
  Barlow_Semi_Condensed,
  Geist,
  Geist_Mono,
  IBM_Plex_Mono,
  Instrument_Sans,
  Instrument_Serif,
  Inter_Tight,
} from "next/font/google";

/* Direction A — Signal */
export const geist = Geist({ subsets: ["latin"], variable: "--font-a-sans" });
export const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-a-mono" });

/* Direction B — Datasheet */
export const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-b-sans" });
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-b-mono",
});

/* Direction C — Together */
export const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-c-sans" });
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-c-serif",
});

/* Round 2 — Dekimo's current brand family (Barlow), used with more care */
export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-v2-sans",
});
export const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-v2-display",
});

export const allFontVariables = [
  barlow,
  barlowSemiCondensed,
  geist,
  geistMono,
  interTight,
  plexMono,
  instrumentSans,
  instrumentSerif,
]
  .map((f) => f.variable)
  .join(" ");
