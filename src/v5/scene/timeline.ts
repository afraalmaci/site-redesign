/** Scroll timeline (0–1) shared by the 3D scene and the HTML overlay. */
/*
 * The section is HERO_HEIGHT_VH tall: 538vh of scrolling. The four stages keep
 * the same scroll length as before (≈394vh); the dive from the last stage into
 * the location map is short (≈30vh), so the map follows the services quickly.
 */
export const HERO_HEIGHT_VH = 638;
export const T = {
  copy: [0, 0.054],
  design: [0.054, 0.216],
  develop: [0.216, 0.41],
  assemble: [0.41, 0.604],
  test: [0.604, 0.733],
  dive: [0.733, 0.788],
  map: [0.796, 0.944],
  close: [0.944, 1], // a short hold on the map; then the hero scrolls away as it is
} as const;

/** A moment `f` (0–1) of the way through a window, e.g. at(T.dive, 0.5). */
export const at = (w: readonly [number, number], f: number) => w[0] + (w[1] - w[0]) * f;
