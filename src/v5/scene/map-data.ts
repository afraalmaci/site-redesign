/**
 * Coarse map data for the closing shot: the chip's die turns into a pixel
 * map of Dekimo's 16 locations. Polygons are hand-simplified outlines
 * (lon, lat), clipped to the view window. Good enough at ~48×48 cells.
 */

export const MAP_WINDOW = { lonMin: 1.0, lonMax: 9.0, latMin: 48.3, latMax: 53.8 };

export type MapCity = { name: string; lon: number; lat: number };

export const CITIES: MapCity[] = [
  { name: "Aachen", lon: 6.08, lat: 50.78 },
  { name: "Erpe-Mere", lon: 3.97, lat: 50.93 },
  { name: "Essen", lon: 7.01, lat: 51.46 },
  { name: "Gent", lon: 3.72, lat: 51.05 },
  { name: "Goes", lon: 3.89, lat: 51.5 },
  { name: "Leuven", lon: 4.7, lat: 50.88 },
  { name: "Louvain-la-Neuve", lon: 4.61, lat: 50.67 },
  { name: "Turnhout", lon: 4.95, lat: 51.32 },
  { name: "Paris", lon: 2.35, lat: 48.86 },
  { name: "Cologne", lon: 6.96, lat: 50.94 },
  { name: "Delft", lon: 4.36, lat: 52.01 },
  { name: "Eindhoven", lon: 5.47, lat: 51.44 },
  { name: "Enschede", lon: 6.89, lat: 52.22 },
  { name: "Lille", lon: 3.06, lat: 50.63 },
  { name: "Utrecht", lon: 5.12, lat: 52.09 },
  { name: "Zwolle", lon: 6.09, lat: 52.52 },
];

type Poly = [number, number][];

const NL: Poly = [
  [3.36, 51.37], [3.9, 51.21], [4.25, 51.37], [5.0, 51.47], [5.85, 51.15], [5.65, 50.8], [6.03, 50.75],
  [6.1, 51.15], [5.9, 51.8], [6.8, 51.95], [7.05, 52.25], [6.7, 52.5], [7.2, 53.2], [6.9, 53.45],
  [5.5, 53.45], [4.75, 53.0], [4.5, 52.5], [3.6, 51.6],
];
const BE: Poly = [
  [2.55, 51.09], [3.36, 51.37], [3.9, 51.21], [4.25, 51.37], [5.0, 51.47], [5.85, 51.15], [5.65, 50.8],
  [6.03, 50.75], [6.4, 50.32], [6.1, 50.0], [5.75, 49.55], [5.45, 49.5], [4.85, 49.8], [4.15, 49.95],
  [3.6, 50.35], [2.85, 50.7],
];
const DE: Poly = [
  [6.03, 50.75], [6.1, 51.15], [5.9, 51.8], [6.8, 51.95], [7.05, 52.25], [6.7, 52.5], [7.2, 53.2],
  [6.9, 53.45], [7.3, 53.7], [8.6, 53.9], [9.5, 54.0], [9.5, 48.0], [7.6, 48.0], [7.6, 48.6],
  [8.2, 48.97], [7.0, 49.15], [6.36, 49.47], [6.1, 50.0], [6.4, 50.32],
];
const FR: Poly = [
  [2.55, 51.09], [2.85, 50.7], [3.6, 50.35], [4.15, 49.95], [4.85, 49.8], [5.45, 49.5], [5.75, 49.55],
  [6.36, 49.47], [7.0, 49.15], [8.2, 48.97], [7.6, 48.6], [7.6, 48.0], [0.5, 48.0], [0.5, 49.9],
  [1.6, 50.2], [1.6, 50.9],
];

/** Luxembourg: not a Dekimo country, filled only so the map has no hole. */
const LU: Poly = [[5.75, 49.55], [6.1, 50.0], [6.4, 50.32], [6.36, 49.47], [5.9, 49.45]];

export const COUNTRIES = [NL, BE, DE, FR, LU];

export function inPoly([x, y]: [number, number], poly: Poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** lon/lat → normalised die coordinates (−0.5..0.5); north is −z. */
export function project(lon: number, lat: number) {
  const { lonMin, lonMax, latMin, latMax } = MAP_WINDOW;
  return {
    x: (lon - lonMin) / (lonMax - lonMin) - 0.5,
    z: -((lat - latMin) / (latMax - latMin) - 0.5),
  };
}

export function unproject(x: number, z: number): [number, number] {
  const { lonMin, lonMax, latMin, latMax } = MAP_WINDOW;
  return [lonMin + (x + 0.5) * (lonMax - lonMin), latMin + (-z + 0.5) * (latMax - latMin)];
}
