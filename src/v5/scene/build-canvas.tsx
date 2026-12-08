"use client";

/**
 * Round 5 scene: the board BUILDS ITSELF as you scroll, following Dekimo's
 * lifecycle, then the camera dives into the chip and the die becomes a
 * pixel map of Dekimo's locations.
 *
 *   design   blueprint lines only
 *   develop  solder mask fades in, copper routes grow out from the chip
 *   assemble components drop into place (pick-and-place)
 *   test     signal pulses + EMC field rings
 *   dive     package dissolves, die revealed
 *   map      die cells re-light as BE / NL / DE / FR / UK with one dot per location
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { BOARD, MAIN, PARTS, makePassives, makeTraces, pinsOf } from "@/v4/scene/layout";
import { CITIES, COUNTRIES, MAP_WINDOW, inPoly, project, unproject, type MapCity } from "./map-data";
import { T, at } from "./timeline";

const INK = "#08131d";
const COPPER = "#b98d5c";
const GOLD = "#d8b25a";
const MASK = "#0c3036";
const SIGNAL = new THREE.Color("#00ccff");

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (a: number, b: number, v: number) => clamp01((v - a) / (b - a));
const smooth = (a: number, b: number, v: number) => {
  const t = range(a, b, v);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.2;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const V = new THREE.Vector3();
const Q = new THREE.Quaternion();
const S = new THREE.Vector3();
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const setM = (m: THREE.Matrix4, x: number, y: number, z: number, sx: number, sy: number, sz: number, rotY = 0) =>
  m.compose(V.set(x, y, z), Q.setFromAxisAngle(Y_AXIS, rotY), S.set(sx, sy, sz));
const mtx = (x: number, y: number, z: number, sx: number, sy: number, sz: number, rotY = 0) =>
  setM(new THREE.Matrix4(), x, y, z, sx, sy, sz, rotY);

/* ---------------- textures ---------------- */

const PX = 120;
const toCanvas = (x: number, z: number) => [(x + BOARD.w / 2) * PX, (z + BOARD.d / 2) * PX] as const;

/** Loads a logo from this site (WebGL refuses textures from images of another origin). */
function loadLogo(url: string, onLoad: (img: HTMLImageElement) => void, onError: () => void) {
  const img = new Image();
  img.onload = () => onLoad(img);
  img.onerror = onError;
  img.src = new URL(url, window.location.href).pathname;
}

/** Board print; with `logoUrl` (Site → Logo, for dark backgrounds) the logo instead of the "dekimo" wordmark. */
function makeBoardTexture(logoUrl?: string) {
  const c = document.createElement("canvas");
  c.width = BOARD.w * PX;
  c.height = BOARD.d * PX;
  const g = c.getContext("2d")!;
  g.fillStyle = MASK;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "rgba(60,140,140,0.10)";
  for (const [x, z, w, d] of [
    [-8.6, -5.6, 5.4, 4.2],
    [3.4, 1.6, 5.2, 4.0],
    [-8.6, 3.8, 6.0, 1.8],
  ]) {
    const [cx, cz] = toCanvas(x, z);
    g.beginPath();
    g.roundRect(cx, cz, w * PX, d * PX, 18);
    g.fill();
  }
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`;
    g.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2);
  }
  g.strokeStyle = "rgba(235,240,240,0.75)";
  g.fillStyle = "rgba(235,240,240,0.8)";
  g.lineWidth = 3;
  g.font = "600 34px ui-sans-serif, system-ui, sans-serif";
  for (const p of PARTS) {
    const m = p.kind === "qfp" ? 0.45 : 0.25;
    const [x, z] = toCanvas(p.x - p.w / 2 - m, p.z - p.d / 2 - m);
    g.strokeRect(x, z, (p.w + m * 2) * PX, (p.d + m * 2) * PX);
    g.fillText(p.ref, x, z - 12);
  }
  const [bx, bz] = toCanvas(-8.3, 5.3);
  // The part number follows the name, at `after` px from its start.
  const partNumber = (after: number) => {
    g.fillStyle = "rgba(235,240,240,0.8)";
    g.font = "500 30px ui-monospace, monospace";
    g.fillText("DK-01  REV B  2026", bx + after, bz - 4);
  };
  const wordmark = () => {
    g.fillStyle = "rgba(235,240,240,0.8)";
    g.font = "500 64px ui-sans-serif, system-ui, sans-serif";
    g.fillText("dekimo", bx, bz);
    partNumber(250);
  };
  for (const [mx, mz] of [
    [-8.4, -5.4],
    [8.4, -5.4],
    [-8.4, 5.4],
    [8.4, 5.4],
  ]) {
    const [cx, cz] = toCanvas(mx, mz);
    g.fillStyle = GOLD;
    g.beginPath();
    g.arc(cx, cz, 34, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = INK;
    g.beginPath();
    g.arc(cx, cz, 20, 0, Math.PI * 2);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (!logoUrl) {
    wordmark();
    return tex;
  }
  loadLogo(
    logoUrl,
    (img) => {
      // As tall as the wordmark's letters (≈ 56px); its signal line clears the mounting hole below-left.
      const h = 56;
      const w = (img.naturalWidth / img.naturalHeight) * h;
      const left = 28;
      g.globalAlpha = 0.9;
      g.drawImage(img, bx + left, bz - h - 6, w, h);
      g.globalAlpha = 1;
      partNumber(left + w + 36);
      tex.needsUpdate = true;
    },
    () => {
      wordmark();
      tex.needsUpdate = true;
    },
  );
  return tex;
}

/**
 * The print on top of the chip. With `logoUrl` (Site → Logo, version for dark
 * backgrounds) that logo; otherwise the built-in wordmark and signal line.
 */
function makeChipLabel(logoUrl?: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  g.fillStyle = "rgba(150,160,170,0.75)";
  g.font = "500 30px ui-monospace, monospace";
  g.fillText("DK-SoC  2026", 92, 360);
  g.beginPath();
  g.arc(60, 60, 14, 0, Math.PI * 2);
  g.fill();
  if (logoUrl) {
    const img = new Image();
    img.onload = () => {
      // Fit in the space of the built-in wordmark (≈ 330 × 110), left-aligned, centred on it.
      const scale = Math.min(340 / img.naturalWidth, 110 / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      g.globalAlpha = 0.92;
      g.drawImage(img, 92, 262 - h / 2, w, h);
      g.globalAlpha = 1;
      tex.needsUpdate = true;
    };
    // Same origin: a texture from another site's image would be refused by WebGL.
    img.src = new URL(logoUrl, window.location.href).pathname;
    return tex;
  }
  g.fillStyle = "rgba(170,182,192,0.9)";
  g.font = "500 92px ui-sans-serif, system-ui, sans-serif";
  g.fillText("dekimo", 92, 250);
  g.strokeStyle = "#00ccff";
  g.lineWidth = 6;
  g.lineJoin = "round";
  g.beginPath();
  g.moveTo(92, 290);
  g.lineTo(300, 290);
  g.lineTo(312, 268);
  g.lineTo(326, 312);
  g.lineTo(340, 268);
  g.lineTo(352, 290);
  g.lineTo(420, 290);
  g.stroke();
  tex.needsUpdate = true;
  return tex;
}

/* ---------------- the board ---------------- */

type Drop = { x: number; y: number; z: number; sx: number; sy: number; sz: number; rot: number; start: number };

function Board({ progress, logoUrl }: { progress: MotionValue<number>; logoUrl?: string }) {
  const { traces, vias } = useMemo(makeTraces, []);
  const passives = useMemo(makePassives, []);
  const unit = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const viaGeo = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 16), []);
  const boardTex = useMemo(() => makeBoardTexture(logoUrl), [logoUrl]);
  const labelTex = useMemo(() => makeChipLabel(logoUrl), [logoUrl]);

  const mats = useMemo(
    () => ({
      copper: new THREE.MeshStandardMaterial({ color: COPPER, metalness: 0.55, roughness: 0.35, emissive: "#24150a", emissiveIntensity: 0.4 }),
      gold: new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.6, roughness: 0.3, emissive: "#2b2108", emissiveIntensity: 0.6 }),
      body: new THREE.MeshStandardMaterial({ color: "#16191c", roughness: 0.5, metalness: 0.1 }),
      plastic: new THREE.MeshStandardMaterial({ color: "#0f1113", roughness: 0.65 }),
      cap: new THREE.MeshStandardMaterial({ color: "#b39468", roughness: 0.55 }),
      res: new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: 0.5 }),
      tin: new THREE.MeshStandardMaterial({ color: "#c9ced3", metalness: 0.7, roughness: 0.3, emissive: "#202326" }),
      edge: new THREE.MeshStandardMaterial({ color: "#0a2328", roughness: 0.7, transparent: true }),
      top: new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.55, metalness: 0.05, transparent: true }),
      chip: new THREE.MeshStandardMaterial({ color: "#15181b", roughness: 0.42, metalness: 0.15, transparent: true }),
      label: new THREE.MeshBasicMaterial({ map: labelTex, transparent: true }),
      draft: new THREE.LineBasicMaterial({ color: "#a9e6ff", transparent: true, opacity: 0 }),
      grid: new THREE.LineBasicMaterial({ color: "#3e7d95", transparent: true, opacity: 0 }),
      ring: new THREE.MeshBasicMaterial({ color: SIGNAL, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }),
    }),
    [boardTex, labelTex],
  );

  /* copper: segments sorted by distance from the main chip so routes grow outward */
  const traceMatrices = useMemo(() => {
    const segs: { d: number; m: THREE.Matrix4 }[] = [];
    for (const t of traces)
      for (let i = 1; i < t.pts.length; i++) {
        const [x1, z1] = t.pts[i - 1];
        const [x2, z2] = t.pts[i];
        const len = Math.hypot(x2 - x1, z2 - z1);
        const cx = (x1 + x2) / 2;
        const cz = (z1 + z2) / 2;
        segs.push({ d: Math.hypot(cx, cz), m: mtx(cx, 0.006, cz, len + t.width, 0.012, t.width, Math.atan2(-(z2 - z1), x2 - x1)) });
      }
    return segs.sort((a, b) => a.d - b.d).map((s) => s.m);
  }, [traces]);
  const padMatrices = useMemo(
    () =>
      PARTS.flatMap((p) => pinsOf(p).map((pin) => ({ d: Math.hypot(pin.x, pin.z), m: mtx(pin.x, p.kind === "qfp" ? 0.04 : 0.015, pin.z, pin.w, p.kind === "qfp" ? 0.04 : 0.03, pin.d) })))
        .sort((a, b) => a.d - b.d)
        .map((x) => x.m),
    [],
  );
  const viaMatrices = useMemo(
    () => vias.map(([x, z]) => ({ d: Math.hypot(x, z), m: mtx(x, 0.012, z, 0.07, 0.024, 0.07) })).sort((a, b) => a.d - b.d).map((x) => x.m),
    [vias],
  );

  /* pick-and-place: every placed item gets a start time inside the assemble window */
  const drops = useMemo(() => {
    let s = 11;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const [a, b] = T.assemble;
    const span = b - a - 0.05;
    const cap: Drop[] = [];
    const res: Drop[] = [];
    const ends: Drop[] = [];
    passives.forEach((p) => {
      const start = a + 0.02 + r() * span * 0.75;
      const rot = p.rot ? Math.PI / 2 : 0;
      (p.kind === 0 ? cap : res).push({ x: p.x, y: p.kind === 0 ? 0.07 : 0.05, z: p.z, sx: 0.2, sy: p.kind === 0 ? 0.12 : 0.08, sz: p.kind === 0 ? 0.12 : 0.11, rot, start });
      const ox = p.rot ? 0 : 0.12;
      const oz = p.rot ? 0.12 : 0;
      ends.push({ x: p.x - ox, y: 0.06, z: p.z - oz, sx: 0.05, sy: 0.13, sz: 0.13, rot, start });
      ends.push({ x: p.x + ox, y: 0.06, z: p.z + oz, sx: 0.05, sy: 0.13, sz: 0.13, rot, start });
    });
    const j = PARTS.find((p) => p.ref === "J1")!;
    const jStart = a + span * 0.35;
    const pins: Drop[] = [];
    for (let i = 0; i < 20; i++)
      for (let k = 0; k < 2; k++)
        pins.push({ x: j.x - 2.35 + i * 0.247, y: j.h + 0.25, z: j.z - 0.12 + k * 0.24, sx: 0.06, sy: 0.5, sz: 0.06, rot: 0, start: jStart });
    const parts = PARTS.filter((p) => p.ref !== MAIN.ref).map((p, i) => ({ ref: p.ref, start: a + 0.01 + (i / PARTS.length) * span * 0.6 }));
    return { cap, res, ends, pins, parts, main: a + span * 0.92 };
  }, [passives]);

  /* blueprint geometry (footprints, outline, routing guides, grid) */
  const { draftGeo, gridGeo } = useMemo(() => {
    const pts: number[] = [];
    const rect = (x: number, z: number, w: number, d: number, y = 0.003) => {
      const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
      pts.push(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0);
    };
    rect(0, 0, BOARD.w, BOARD.d);
    PARTS.forEach((p) => {
      rect(p.x, p.z, p.w, p.d);
      pinsOf(p).forEach((pin) => rect(pin.x, pin.z, pin.w, pin.d));
    });
    passives.forEach((p) => rect(p.x, p.z, p.rot ? 0.12 : 0.3, p.rot ? 0.3 : 0.12));
    traces.forEach((t) => {
      for (let i = 1; i < t.pts.length; i++) pts.push(t.pts[i - 1][0], 0.003, t.pts[i - 1][1], t.pts[i][0], 0.003, t.pts[i][1]);
    });
    const draftGeo = new THREE.BufferGeometry();
    draftGeo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    const g: number[] = [];
    for (let x = -BOARD.w / 2; x <= BOARD.w / 2 + 0.01; x += 0.5) g.push(x, 0, -BOARD.d / 2, x, 0, BOARD.d / 2);
    for (let z = -BOARD.d / 2; z <= BOARD.d / 2 + 0.01; z += 0.5) g.push(-BOARD.w / 2, 0, z, BOARD.w / 2, 0, z);
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(g, 3));
    return { draftGeo, gridGeo };
  }, [passives, traces]);

  const refs = {
    traces: useRef<THREE.InstancedMesh>(null),
    pads: useRef<THREE.InstancedMesh>(null),
    vias: useRef<THREE.InstancedMesh>(null),
    cap: useRef<THREE.InstancedMesh>(null),
    res: useRef<THREE.InstancedMesh>(null),
    ends: useRef<THREE.InstancedMesh>(null),
    pins: useRef<THREE.InstancedMesh>(null),
    chip: useRef<THREE.Group>(null),
    rings: useRef<THREE.Group>(null),
  };
  const partRefs = useRef<Record<string, THREE.Object3D | null>>({});

  useLayoutEffect(() => {
    const fill = (m: THREE.InstancedMesh | null, list: THREE.Matrix4[]) => {
      if (!m) return;
      list.forEach((x, i) => m.setMatrixAt(i, x));
      m.instanceMatrix.needsUpdate = true;
      m.count = 0;
    };
    fill(refs.traces.current, traceMatrices);
    fill(refs.pads.current, padMatrices);
    fill(refs.vias.current, viaMatrices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [traceMatrices, padMatrices, viaMatrices]);

  const tmp = useMemo(() => new THREE.Matrix4(), []);
  const last = useRef(-1);

  useFrame(({ clock }) => {
    const p = progress.get();
    const t = clock.elapsedTime;

    // rings run on their own clock during "test"
    const ringVis = smooth(T.test[0] - 0.02, T.test[0] + 0.03, p) * (1 - smooth(T.test[1] - 0.02, T.test[1] + 0.03, p));
    refs.rings.current?.children.forEach((child, i) => {
      const phase = (t * 0.35 + i / 3) % 1;
      child.scale.setScalar(1.6 + phase * 9);
      ((child as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (1 - phase) * 0.45 * ringVis;
    });

    if (Math.abs(p - last.current) < 1e-5) return;
    last.current = p;

    // design: blueprint
    // the blueprint is already there under the headline, and fades once parts land
    const draft = 1 - smooth(T.assemble[0], T.assemble[0] + 0.1, p);
    mats.draft.opacity = draft * 0.85;
    mats.grid.opacity = draft * 0.35 * (1 - smooth(T.develop[0], T.develop[0] + 0.08, p));

    // develop: solder mask + copper growing outward
    const mask = smooth(T.develop[0], T.develop[0] + 0.1, p);
    mats.top.opacity = mats.edge.opacity = mask;
    mats.top.depthWrite = mats.edge.depthWrite = mask > 0.98;
    const grow = smooth(T.develop[0] + 0.02, T.develop[1], p);
    if (refs.traces.current) refs.traces.current.count = Math.floor(traceMatrices.length * grow);
    const padGrow = smooth(T.develop[0] + 0.06, T.develop[1], p);
    if (refs.pads.current) refs.pads.current.count = Math.floor(padMatrices.length * padGrow);
    if (refs.vias.current) refs.vias.current.count = Math.floor(viaMatrices.length * padGrow);

    // assemble: pick-and-place drop with a small settle
    const place = (start: number) => {
      const k = range(start, start + 0.035, p);
      return { k, lift: k <= 0 ? 0 : (1 - easeOutBack(k)) * 3.2 };
    };
    const updateDrops = (mesh: THREE.InstancedMesh | null, list: Drop[]) => {
      if (!mesh) return;
      list.forEach((d, i) => {
        const { k, lift } = place(d.start);
        if (k <= 0) setM(tmp, d.x, -10, d.z, 0, 0, 0);
        else setM(tmp, d.x, d.y + lift, d.z, d.sx, d.sy, d.sz, d.rot);
        mesh.setMatrixAt(i, tmp);
      });
      mesh.instanceMatrix.needsUpdate = true;
    };
    updateDrops(refs.cap.current, drops.cap);
    updateDrops(refs.res.current, drops.res);
    updateDrops(refs.ends.current, drops.ends);
    updateDrops(refs.pins.current, drops.pins);
    drops.parts.forEach(({ ref, start }) => {
      const o = partRefs.current[ref];
      if (!o) return;
      const { k, lift } = place(start);
      o.visible = k > 0;
      o.position.y = (o.userData.baseY as number) + lift;
    });
    if (refs.chip.current) {
      const { k, lift } = place(drops.main);
      refs.chip.current.visible = k > 0;
      refs.chip.current.position.y = lift;
    }

    // dive: package dissolves
    const pkg = 1 - smooth(at(T.dive, 1 / 6), at(T.dive, 2 / 3), p);
    mats.chip.opacity = pkg;
    mats.chip.depthWrite = pkg > 0.98;
    mats.label.opacity = pkg;
  });

  return (
    <group>
      <lineSegments geometry={gridGeo} material={mats.grid} />
      <lineSegments geometry={draftGeo} material={mats.draft} />

      <mesh position={[0, -BOARD.t / 2, 0]} receiveShadow material={[mats.edge, mats.edge, mats.top, mats.edge, mats.edge, mats.edge]}>
        <boxGeometry args={[BOARD.w, BOARD.t, BOARD.d]} />
      </mesh>

      <instancedMesh ref={refs.traces} args={[unit, mats.copper, traceMatrices.length]} receiveShadow />
      <instancedMesh ref={refs.pads} args={[unit, mats.gold, padMatrices.length]} />
      <instancedMesh ref={refs.vias} args={[viaGeo, mats.gold, viaMatrices.length]} />
      <instancedMesh ref={refs.cap} args={[unit, mats.cap, drops.cap.length]} castShadow frustumCulled={false} />
      <instancedMesh ref={refs.res} args={[unit, mats.res, drops.res.length]} castShadow frustumCulled={false} />
      <instancedMesh ref={refs.ends} args={[unit, mats.tin, drops.ends.length]} castShadow frustumCulled={false} />
      <instancedMesh ref={refs.pins} args={[unit, mats.gold, drops.pins.length]} castShadow frustumCulled={false} />

      {PARTS.filter((p) => p.ref !== MAIN.ref).map((p) => {
        if (p.kind === "crystal")
          return (
            <mesh
              key={p.ref}
              ref={(el) => {
                partRefs.current[p.ref] = el;
                if (el) el.userData.baseY = 0.16;
              }}
              position={[p.x, 0.16, p.z]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
              material={mats.tin}
              visible={false}
            >
              <capsuleGeometry args={[0.18, 0.55, 8, 16]} />
            </mesh>
          );
        const mat = p.kind === "header" ? mats.plastic : p.kind === "inductor" ? mats.res : mats.body;
        const baseY = p.h / 2 + 0.03;
        return (
          <mesh
            key={p.ref}
            ref={(el) => {
              partRefs.current[p.ref] = el;
              if (el) el.userData.baseY = baseY;
            }}
            position={[p.x, baseY, p.z]}
            castShadow
            receiveShadow
            material={mat}
            visible={false}
          >
            <boxGeometry args={[p.w, p.h, p.d]} />
          </mesh>
        );
      })}

      <group ref={refs.chip} visible={false}>
        <mesh position={[MAIN.x, MAIN.h / 2 + 0.06, MAIN.z]} castShadow material={mats.chip}>
          <boxGeometry args={[MAIN.w, MAIN.h, MAIN.d]} />
        </mesh>
        <mesh position={[MAIN.x, MAIN.h + 0.062, MAIN.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.label}>
          <planeGeometry args={[MAIN.w * 0.92, MAIN.d * 0.92]} />
        </mesh>
      </group>

      <group ref={refs.rings} position={[0, 0.05, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} material={mats.ring.clone()}>
            <ringGeometry args={[1, 1.012, 128]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------- signal pulses ---------------- */

function Pulses({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  const traces = useMemo(() => makeTraces().traces, []);
  const chosen = useMemo(
    () =>
      traces
        .map((t) => {
          const segs = t.pts.slice(1).map((p, i) => Math.hypot(p[0] - t.pts[i][0], p[1] - t.pts[i][1]));
          return { t, segs, len: segs.reduce((a, b) => a + b, 0) };
        })
        .filter((x) => x.len > 2)
        .filter((_, i) => i % 3 === 0)
        .slice(0, 22),
    [traces],
  );
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: SIGNAL, toneMapped: false, transparent: true }), []);

  useFrame(({ clock }) => {
    const p = progress.get();
    const on = reduced ? 0 : smooth(T.test[0] - 0.02, T.test[0] + 0.02, p) * (1 - smooth(T.dive[0], at(T.dive, 0.5), p));
    mat.opacity = on;
    const time = clock.elapsedTime;
    chosen.forEach((c, i) => {
      const m = refs.current[i];
      if (!m) return;
      if (on <= 0.01) {
        m.visible = false;
        return;
      }
      const speed = 1.6 + (i % 5) * 0.3;
      let d = (time * speed + i * 1.7) % (c.len + 3);
      if (d > c.len) {
        m.visible = false;
        return;
      }
      m.visible = true;
      for (let k = 0; k < c.segs.length; k++) {
        if (d <= c.segs[k]) {
          const [x1, z1] = c.t.pts[k];
          const [x2, z2] = c.t.pts[k + 1];
          const f = d / c.segs[k];
          m.position.set(x1 + (x2 - x1) * f, 0.016, z1 + (z2 - z1) * f);
          m.rotation.set(0, Math.atan2(-(z2 - z1), x2 - x1), 0);
          break;
        }
        d -= c.segs[k];
      }
    });
  });

  return (
    <>
      {chosen.map((c, i) => (
        <mesh key={i} ref={(el) => void (refs.current[i] = el)} material={mat} visible={false}>
          <boxGeometry args={[0.34, 0.012, c.t.width * 1.3]} />
        </mesh>
      ))}
    </>
  );
}

/* ---------------- die → map ---------------- */

const N = 48;
const DIE = 1.5;

function DieMap({ progress, reduced, cities: cityList }: { progress: MotionValue<number>; reduced: boolean; cities: MapCity[] }) {
  const group = useRef<THREE.Group>(null);
  const cellsRef = useRef<THREE.InstancedMesh>(null);
  const sparkRef = useRef<THREE.InstancedMesh>(null);
  const cityRef = useRef<THREE.InstancedMesh>(null);
  const cell = DIE / N;

  const data = useMemo(() => {
    let s = 5;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const cells: { x: number; z: number; land: number; delay: number }[] = [];
    const sparks: { x: number; z: number; phase: number }[] = [];
    const city = cityList.map((c) => project(c.lon, c.lat));
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const x = -DIE / 2 + cell * (i + 0.5);
        const z = -DIE / 2 + cell * (j + 0.5);
        const ll = unproject(x / DIE, z / DIE);
        const land = COUNTRIES.findIndex((poly) => inPoly(ll, poly));
        const dNearest = Math.min(...city.map((c) => Math.hypot(c.x * DIE - x, c.z * DIE - z)));
        cells.push({ x, z, land, delay: Math.min(1, dNearest / (DIE * 0.6)) * 0.7 + r() * 0.3 });
        if (r() < 0.06) sparks.push({ x, z, phase: r() * Math.PI * 2 });
      }
    const cities = cityList.map((c) => {
      const { x, z } = project(c.lon, c.lat);
      return { x: x * DIE, z: z * DIE };
    });
    return { cells, sparks, cities };
  }, [cell, cityList]);

  const mats = useMemo(
    () => ({
      die: new THREE.MeshStandardMaterial({ color: "#2e343c", metalness: 0.8, roughness: 0.3, emissive: "#081017" }),
      cell: new THREE.MeshStandardMaterial({ color: "#ffffff", metalness: 0.35, roughness: 0.55 }),
      spark: new THREE.MeshBasicMaterial({ color: SIGNAL, toneMapped: false }),
      city: new THREE.MeshBasicMaterial({ color: SIGNAL, toneMapped: false }),
    }),
    [],
  );
  const unit = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const tmp = useMemo(() => new THREE.Matrix4(), []);
  const col = useMemo(() => new THREE.Color(), []);
  const chipCol = useMemo(() => new THREE.Color("#4f5a66"), []);
  // NL, BE, DE, FR, LU, GB: close tones so borders read without a legend
  const landCols = useMemo(
    () => ["#5d7f96", "#7697ad", "#4f7088", "#688aa0", "#465f72", "#6f90a6"].map((c) => new THREE.Color(c)),
    [],
  );
  const seaCol = useMemo(() => new THREE.Color("#0d151d"), []);

  useLayoutEffect(() => {
    const m = cellsRef.current;
    if (!m) return;
    data.cells.forEach((c, i) => {
      m.setMatrixAt(i, setM(tmp, c.x, 0.205, c.z, cell * 0.8, 0.012, cell * 0.8));
      m.setColorAt(i, chipCol);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [data, cell, tmp, chipCol]);

  const lastMorph = useRef(-1);

  useFrame(({ clock }) => {
    const p = progress.get();
    const g = group.current;
    if (!g) return;
    g.visible = p > T.dive[0];
    if (!g.visible) return;
    const t = clock.elapsedTime;
    const morph = reduced ? smooth(T.map[0], T.map[0] + 0.001, p) : range(T.map[0], T.map[0] + 0.07, p);

    // chip activity sparks fade out as the map forms
    const sparks = sparkRef.current;
    if (sparks) {
      data.sparks.forEach((sp, i) => {
        const k = (0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + sp.phase))) * (1 - morph);
        sparks.setMatrixAt(i, setM(tmp, sp.x, 0.214, sp.z, cell * 0.6 * k, 0.008, cell * 0.6 * k));
      });
      sparks.instanceMatrix.needsUpdate = true;
    }

    // cells re-light from the cities outward
    const cells = cellsRef.current;
    if (cells && Math.abs(morph - lastMorph.current) > 1e-4) {
      lastMorph.current = morph;
      data.cells.forEach((c, i) => {
        const k = easeOutCubic(range(c.delay * 0.7, c.delay * 0.7 + 0.3, morph));
        col.copy(chipCol).lerp(c.land >= 0 ? landCols[c.land] : seaCol, k);
        cells.setColorAt(i, col);
      });
      if (cells.instanceColor) cells.instanceColor.needsUpdate = true;
    }

    // locations glow and breathe
    const city = cityRef.current;
    if (city) {
      data.cities.forEach((c, i) => {
        const appear = easeOutBack(range(0.25 + i * 0.03, 0.45 + i * 0.03, morph));
        const pulse = 1 + 0.15 * Math.sin(t * 3 + i);
        const s = cell * 1.5 * appear * pulse;
        city.setMatrixAt(i, setM(tmp, c.x, 0.22 + 0.01 * appear, c.z, s, 0.02 * Math.max(0.01, appear), s));
      });
      city.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={group} position={[MAIN.x, 0, MAIN.z]} visible={false}>
      <mesh position={[0, 0.19, 0]} material={mats.die}>
        <boxGeometry args={[DIE + 0.1, 0.02, DIE + 0.1]} />
      </mesh>
      <instancedMesh ref={cellsRef} args={[unit, mats.cell, data.cells.length]} />
      <instancedMesh ref={sparkRef} args={[unit, mats.spark, data.sparks.length]} frustumCulled={false} />
      <instancedMesh ref={cityRef} args={[unit, mats.city, data.cities.length]} frustumCulled={false} />
    </group>
  );
}

/* ---------------- camera ---------------- */

/** [time, position, lookAt] keyframes; time = scroll progress. */
const KEYS: [number, [number, number, number], [number, number, number]][] = [
  [0.0, [0, 15, 17], [0, 3.2, -2.5]],
  [T.design[0], [-2.5, 17, 11], [0, 0, 0]],
  [T.design[1], [-7.5, 11, 10.5], [0, 0, 0]],
  [T.develop[1], [-6, 6.8, 9], [0, 0, 0]],
  [T.assemble[1], [7.2, 5.8, 9], [0, 0, 0]],
  [T.test[0] + 0.05, [9, 2.6, 5.2], [1, 0.3, 0]],
  [T.test[1], [4.6, 1.15, 2.3], [0.6, 0.3, 0]],
  [at(T.dive, 0.5), [1.8, 1.9, 1.3], [0, 0.25, 0]],
  [T.dive[1], [0.05, 1.25, 0.45], [0, 0.18, 0]],
  [T.map[0] + 0.06, [-0.6, 3.5, 0.28], [-0.6, 0.2, 0]],
  [1.0, [-0.6, 3.6, 0.28], [-0.6, 0.2, 0]],
];
const POS = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[1])), false, "centripetal");
const LOOK = new THREE.CatmullRomCurve3(KEYS.map((k) => new THREE.Vector3(...k[2])), false, "centripetal");

function curveParam(p: number) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i][0];
    const b = KEYS[i + 1][0];
    if (p <= b) {
      const f = b > a ? (p - a) / (b - a) : 0;
      return (i + f) / (KEYS.length - 1);
    }
  }
  return 1;
}

function Rig({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  const { camera, pointer } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const drift = useMemo(() => new THREE.Vector2(), []);
  const target = useMemo(() => new THREE.Vector2(), []);
  const up = useMemo(() => new THREE.Vector3(), []);
  const WORLD_UP = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const NORTH_UP = useMemo(() => new THREE.Vector3(0, 0, -1), []);
  useFrame(() => {
    const p = reduced ? 0 : progress.get();
    const u = curveParam(Math.min(1, Math.max(0, p)));
    POS.getPoint(u, pos);
    LOOK.getPoint(u, look);
    const amount = (1 - smooth(T.test[0], T.dive[0], p)) * 0.35;
    drift.lerp(target.set(pointer.x * amount, pointer.y * amount), 0.04);
    camera.position.set(pos.x + drift.x, pos.y + drift.y * 0.6, pos.z);
    // Looking straight down makes roll unstable; switch "up" to north (−z) as we go overhead.
    camera.up.copy(up.copy(WORLD_UP).lerp(NORTH_UP, smooth(at(T.dive, 1 / 3), T.dive[1], p)).normalize());
    camera.lookAt(look);
  });
  return null;
}

function ChipLight({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<THREE.PointLight>(null);
  useFrame(() => {
    if (ref.current) ref.current.intensity = 2.5 * (1 - smooth(T.dive[1], T.map[0] + 0.04, progress.get()));
  });
  return <pointLight ref={ref} position={[0, 1.2, 0]} intensity={2.5} distance={4} color="#5fd8ff" />;
}

/* ---------------- canvas ---------------- */

/** Calls onReady once the first frames are on screen (shaders compiled, board drawn). */
function FirstFrame({ onReady }: { onReady: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady();
  });
  return null;
}

/** Only points inside the map window can light up on the die. */
const onMap = (c: MapCity) =>
  c.lon >= MAP_WINDOW.lonMin && c.lon <= MAP_WINDOW.lonMax && c.lat >= MAP_WINDOW.latMin && c.lat <= MAP_WINDOW.latMax;

export default function BuildCanvas({
  progress,
  reduced,
  cities = CITIES,
  logoUrl,
  active = true,
}: {
  progress: MotionValue<number>;
  /** False pauses rendering (e.g. the hero is scrolled out of view). */
  active?: boolean;
  reduced: boolean;
  /** Logo printed on the chip (Site → Logo, for dark backgrounds); empty = the built-in one. */
  logoUrl?: string;
  /** Locations that light up on the closing map (default: the cities listed on dekimo.com). */
  cities?: MapCity[];
}) {
  const mapCities = useMemo(() => {
    const visible = cities.filter(onMap);
    return visible.length ? visible : CITIES;
  }, [cities]);
  // Fade the live board in once it is drawn, over the poster picture in hero-build.
  const [ready, setReady] = useState(false);
  return (
    <div
      className="absolute inset-0"
      style={{ opacity: ready ? 1 : 0, transition: reduced ? undefined : "opacity 400ms ease-out" }}
    >
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      shadows
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, near: 0.01, far: 90, position: [0, 15, 17] }}
    >
      <color attach="background" args={[INK]} />
      <fog attach="fog" args={[INK, 18, 46]} />
      <hemisphereLight args={["#cfe3ee", "#06121a", 0.55]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[-7, 12, 6]}
        intensity={2.4}
        color="#fff6ea"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[9, 4, -8]} intensity={0.9} color="#7fdcff" />
      <ChipLight progress={progress} />

      <Board progress={progress} logoUrl={logoUrl} />
      <Pulses progress={progress} reduced={reduced} />
      <DieMap progress={progress} reduced={reduced} cities={mapCities} />
      <Rig progress={progress} reduced={reduced} />
      {!ready && <FirstFrame onReady={() => setReady(true)} />}
    </Canvas>
    </div>
  );
}
