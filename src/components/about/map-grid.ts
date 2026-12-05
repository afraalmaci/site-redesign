import { COUNTRIES, MAP_WINDOW, inPoly } from "@/v5/scene/map-data";

/** Dot grid of the Benelux region, shared by the About map and the Contact map. */
export const N = 56; // cells per side; the window is roughly equal-scale at 51°N
const { lonMin, lonMax, latMin, latMax } = MAP_WINDOW;
export const toX = (lon: number) => ((lon - lonMin) / (lonMax - lonMin)) * N;
export const toY = (lat: number) => ((latMax - lat) / (latMax - latMin)) * N;

/** Land cells [col, row], computed once per process / page load. */
export const land: [number, number][] = [];
for (let row = 0; row < N; row++) {
  for (let col = 0; col < N; col++) {
    const lon = lonMin + ((col + 0.5) / N) * (lonMax - lonMin);
    const lat = latMax - ((row + 0.5) / N) * (latMax - latMin);
    if (COUNTRIES.some((p) => inPoly([lon, lat], p))) land.push([col, row]);
  }
}
