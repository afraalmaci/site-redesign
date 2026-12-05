/** Scroll timeline (0–1) shared by the 3D scene and the HTML overlay. */
export const T = {
  copy: [0, 0.05],
  design: [0.05, 0.2],
  develop: [0.2, 0.38],
  assemble: [0.38, 0.56],
  test: [0.56, 0.68],
  dive: [0.68, 0.8],
  map: [0.82, 0.95],
  close: [0.95, 1],
} as const;
