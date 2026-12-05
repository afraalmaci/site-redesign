/**
 * Procedural PCB layout (pure data, deterministic). Units ≈ centimetres.
 * Board lies on the XZ plane, top surface at y = 0, centred on the origin.
 */

export const BOARD = { w: 18, d: 12, t: 0.16 };

export type Rect = { x: number; z: number; w: number; d: number };
export type Part = Rect & {
  ref: string;
  kind: "qfp" | "qfn" | "soic" | "header" | "crystal" | "inductor";
  h: number;
};
export type Trace = { pts: [number, number][]; width: number };

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MAIN: Part = { ref: "U1", kind: "qfp", x: 0, z: 0, w: 2.6, d: 2.6, h: 0.32 };

export const PARTS: Part[] = [
  MAIN,
  { ref: "U2", kind: "qfn", x: -5.4, z: -2.6, w: 1.5, d: 1.5, h: 0.18 },
  { ref: "U3", kind: "soic", x: 5.4, z: -2.7, w: 1.7, d: 0.95, h: 0.26 },
  { ref: "U4", kind: "soic", x: -5.2, z: 2.9, w: 1.7, d: 0.95, h: 0.26 },
  { ref: "U5", kind: "qfn", x: 5.3, z: 3.0, w: 1.2, d: 1.2, h: 0.16 },
  { ref: "J1", kind: "header", x: 0, z: -4.9, w: 5.2, d: 0.7, h: 0.55 },
  { ref: "Y1", kind: "crystal", x: -2.9, z: 2.6, w: 0.9, d: 0.4, h: 0.22 },
  { ref: "L1", kind: "inductor", x: 7.4, z: 0.2, w: 1.3, d: 1.3, h: 0.6 },
  { ref: "U6", kind: "soic", x: -7.4, z: -0.2, w: 0.95, d: 1.7, h: 0.26 },
];

/** Leads/pads of a part, as small rectangles on the board. */
export function pinsOf(p: Part): (Rect & { side: "n" | "s" | "e" | "w" })[] {
  const pins: (Rect & { side: "n" | "s" | "e" | "w" })[] = [];
  const add = (count: number, side: "n" | "s" | "e" | "w", len: number, wid: number, inset = 0) => {
    const along = side === "n" || side === "s" ? p.w : p.d;
    const pitch = (along - 0.3) / count;
    for (let i = 0; i < count; i++) {
      const o = -along / 2 + 0.15 + pitch * (i + 0.5);
      if (side === "n") pins.push({ side, x: p.x + o, z: p.z - p.d / 2 - len / 2 + inset, w: wid, d: len });
      if (side === "s") pins.push({ side, x: p.x + o, z: p.z + p.d / 2 + len / 2 - inset, w: wid, d: len });
      if (side === "w") pins.push({ side, x: p.x - p.w / 2 - len / 2 + inset, z: p.z + o, w: len, d: wid });
      if (side === "e") pins.push({ side, x: p.x + p.w / 2 + len / 2 - inset, z: p.z + o, w: len, d: wid });
    }
  };
  if (p.kind === "qfp") (["n", "s", "e", "w"] as const).forEach((s) => add(16, s, 0.3, 0.07));
  if (p.kind === "qfn") (["n", "s", "e", "w"] as const).forEach((s) => add(8, s, 0.16, 0.08, 0.12));
  if (p.kind === "soic") {
    const horizontal = p.w > p.d;
    (horizontal ? (["n", "s"] as const) : (["e", "w"] as const)).forEach((s) => add(6, s, 0.24, 0.1));
  }
  return pins;
}

/** Fan-out traces from part pins with 45° bends, ending in vias. */
export function makeTraces(): { traces: Trace[]; vias: [number, number][] } {
  const r = rng(7);
  const traces: Trace[] = [];
  const vias: [number, number][] = [];
  const dir = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] } as const;

  const inside = (x: number, z: number, pad = 0.15) =>
    PARTS.some((p) => Math.abs(x - p.x) < p.w / 2 + pad && Math.abs(z - p.z) < p.d / 2 + pad);

  for (const part of PARTS) {
    if (part.kind === "header" || part.kind === "crystal" || part.kind === "inductor") continue;
    const pins = pinsOf(part);
    pins.forEach((pin, i) => {
      if (part.kind === "qfp" && i % 2 === 1 && r() < 0.6) return;
      const [dx, dz] = dir[pin.side];
      const tipX = pin.x + dx * (pin.w / 2);
      const tipZ = pin.z + dz * (pin.d / 2);
      const l1 = 0.25 + r() * (part.kind === "qfp" ? 1.4 : 0.6);
      const p1: [number, number] = [tipX + dx * l1, tipZ + dz * l1];
      // fan towards the side's centre-line or away from it
      const along = pin.side === "n" || pin.side === "s" ? pin.x - part.x : pin.z - part.z;
      const spread = Math.sign(along || 1) * (0.3 + r() * 1.4);
      const d = Math.abs(spread);
      const p2: [number, number] =
        pin.side === "n" || pin.side === "s"
          ? [p1[0] + spread, p1[1] + dz * d]
          : [p1[0] + dx * d, p1[1] + spread];
      const l3 = 0.4 + r() * 2.2;
      const p3: [number, number] = [p2[0] + dx * l3, p2[1] + dz * l3];
      const pts: [number, number][] = [[tipX, tipZ], p1, p2, p3];
      // clip at board edge / other parts
      const clipped: [number, number][] = [pts[0]];
      for (let k = 1; k < pts.length; k++) {
        const [x, z] = pts[k];
        if (Math.abs(x) > BOARD.w / 2 - 0.4 || Math.abs(z) > BOARD.d / 2 - 0.4 || inside(x, z)) break;
        clipped.push(pts[k]);
      }
      if (clipped.length < 2) return;
      traces.push({ pts: clipped, width: part.kind === "qfp" ? 0.045 : 0.06 });
      if (r() < 0.75) vias.push(clipped[clipped.length - 1]);
    });
  }

  // A few long buses between parts (power / data)
  const bus = (from: [number, number], to: [number, number], n: number, gap: number) => {
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * gap;
      const dxm = to[0] - from[0];
      const dzm = to[1] - from[1];
      const diag = Math.min(Math.abs(dxm), Math.abs(dzm));
      const a: [number, number] = [from[0], from[1] + o];
      const b: [number, number] = [from[0] + Math.sign(dxm) * (Math.abs(dxm) - diag), from[1] + o];
      const c: [number, number] = [to[0], to[1] + o * 0.7];
      traces.push({ pts: [a, b, c], width: 0.07 });
    }
  };
  bus([-3.2, -3.6], [-6.6, -1.4], 5, 0.16);
  bus([3.2, -3.6], [6.6, -1.6], 5, 0.16);
  bus([2.4, 3.9], [7.2, 1.4], 4, 0.18);

  return { traces, vias };
}

/** Small passives (capacitors / resistors), avoiding parts and their fan-out zone. */
export function makePassives(): { x: number; z: number; rot: boolean; kind: 0 | 1 }[] {
  const r = rng(21);
  const out: { x: number; z: number; rot: boolean; kind: 0 | 1 }[] = [];
  // decoupling caps hugging the main chip
  for (let i = 0; i < 4; i++) {
    const o = -1 + i * 0.66;
    out.push({ x: o, z: -2.3, rot: false, kind: 0 }, { x: o, z: 2.3, rot: false, kind: 0 });
    out.push({ x: -2.3, z: o, rot: true, kind: 0 }, { x: 2.3, z: o, rot: true, kind: 0 });
  }
  let tries = 0;
  while (out.length < 120 && tries < 4000) {
    tries++;
    const x = (r() - 0.5) * (BOARD.w - 1.2);
    const z = (r() - 0.5) * (BOARD.d - 1.2);
    const blocked = PARTS.some((p) => Math.abs(x - p.x) < p.w / 2 + 0.7 && Math.abs(z - p.z) < p.d / 2 + 0.7);
    const crowded = out.some((o) => Math.abs(o.x - x) < 0.5 && Math.abs(o.z - z) < 0.4);
    if (blocked || crowded) continue;
    out.push({ x, z, rot: r() < 0.5, kind: r() < 0.65 ? 0 : 1 });
  }
  return out;
}
