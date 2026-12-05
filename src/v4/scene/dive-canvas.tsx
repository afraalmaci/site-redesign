"use client";

/**
 * Real-time 3D scene: a procedurally built Dekimo circuit board.
 * Scroll progress (0–1) drives a camera along a spline: wide product shot →
 * low flight between components → straight into the main chip, whose
 * package fades to reveal the die. Signal pulses (the logo's cyan) travel
 * along the copper. Everything is generated, so it stays sharp at any size.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { BOARD, MAIN, PARTS, makePassives, makeTraces, pinsOf, type Trace } from "./layout";

const INK = "#08131d";
const COPPER = "#b98d5c";
const GOLD = "#d8b25a";
const MASK = "#0c3036";
const SIGNAL = new THREE.Color("#00ccff");

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* ---------------- textures ---------------- */

const PX = 120; // canvas px per board unit
const toCanvas = (x: number, z: number) => [(x + BOARD.w / 2) * PX, (z + BOARD.d / 2) * PX] as const;

function useBoardTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = BOARD.w * PX;
    c.height = BOARD.d * PX;
    const g = c.getContext("2d")!;
    g.fillStyle = MASK;
    g.fillRect(0, 0, c.width, c.height);
    // copper pours under the mask (slightly lighter)
    g.fillStyle = "rgba(60,140,140,0.10)";
    const pour = (x: number, z: number, w: number, d: number) => {
      const [cx, cz] = toCanvas(x, z);
      g.beginPath();
      g.roundRect(cx, cz, w * PX, d * PX, 18);
      g.fill();
    };
    pour(-8.6, -5.6, 5.4, 4.2);
    pour(3.4, 1.6, 5.2, 4.0);
    pour(-8.6, 3.8, 6.0, 1.8);
    // fine grain so the mask isn't flat
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`;
      g.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2);
    }
    // silkscreen: outlines + reference designators
    g.strokeStyle = "rgba(235,240,240,0.75)";
    g.fillStyle = "rgba(235,240,240,0.8)";
    g.lineWidth = 3;
    g.font = "600 34px ui-sans-serif, system-ui, sans-serif";
    for (const p of PARTS) {
      const m = p.kind === "qfp" ? 0.45 : 0.25;
      const [x, z] = toCanvas(p.x - p.w / 2 - m, p.z - p.d / 2 - m);
      g.strokeRect(x, z, (p.w + m * 2) * PX, (p.d + m * 2) * PX);
      g.fillText(p.ref, x, z - 12);
      // pin-1 dot
      g.beginPath();
      g.arc(x + 16, z + 16, 6, 0, Math.PI * 2);
      g.fill();
    }
    // board marking
    g.font = "500 64px ui-sans-serif, system-ui, sans-serif";
    const [bx, bz] = toCanvas(-8.3, 5.3);
    g.fillText("dekimo", bx, bz);
    g.font = "500 30px ui-monospace, monospace";
    g.fillText("DK-01  REV B  2026", bx + 250, bz - 4);
    // mounting holes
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
    return tex;
  }, []);
}

function useChipLabel() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, 512, 512);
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
    g.fillStyle = "rgba(150,160,170,0.75)";
    g.font = "500 30px ui-monospace, monospace";
    g.fillText("DK-SoC  2026", 92, 360);
    g.beginPath();
    g.arc(60, 60, 14, 0, Math.PI * 2);
    g.fill();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

/* ---------------- instanced helpers ---------------- */

function Instanced({
  matrices,
  geometry,
  material,
  castShadow,
  receiveShadow,
}: {
  matrices: THREE.Matrix4[];
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    matrices.forEach((mat, i) => m.setMatrixAt(i, mat));
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [matrices]);
  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, matrices.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  );
}

const mtx = (x: number, y: number, z: number, sx: number, sy: number, sz: number, rotY = 0) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY),
    new THREE.Vector3(sx, sy, sz),
  );

/* ---------------- board ---------------- */

function Board({ chipMaterial, labelMaterial }: { chipMaterial: THREE.MeshStandardMaterial; labelMaterial: THREE.MeshBasicMaterial }) {
  const boardTex = useBoardTexture();
  const { traces, vias } = useMemo(makeTraces, []);
  const passives = useMemo(makePassives, []);

  const unitBox = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const viaGeo = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 16), []);
  const mats = useMemo(
    () => ({
      copper: new THREE.MeshStandardMaterial({ color: COPPER, metalness: 0.55, roughness: 0.35, emissive: "#24150a", emissiveIntensity: 0.4 }),
      gold: new THREE.MeshStandardMaterial({ color: GOLD, metalness: 0.6, roughness: 0.3, emissive: "#2b2108", emissiveIntensity: 0.6 }),
      body: new THREE.MeshStandardMaterial({ color: "#16191c", roughness: 0.5, metalness: 0.1 }),
      plastic: new THREE.MeshStandardMaterial({ color: "#0f1113", roughness: 0.65 }),
      cap: new THREE.MeshStandardMaterial({ color: "#b39468", roughness: 0.55 }),
      res: new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: 0.5 }),
      tin: new THREE.MeshStandardMaterial({ color: "#c9ced3", metalness: 0.7, roughness: 0.3, emissive: "#202326" }),
      edge: new THREE.MeshStandardMaterial({ color: "#0a2328", roughness: 0.7 }),
      top: new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.55, metalness: 0.05 }),
    }),
    [boardTex],
  );

  const traceMatrices = useMemo(() => {
    const out: THREE.Matrix4[] = [];
    for (const t of traces) {
      for (let i = 1; i < t.pts.length; i++) {
        const [x1, z1] = t.pts[i - 1];
        const [x2, z2] = t.pts[i];
        const len = Math.hypot(x2 - x1, z2 - z1);
        const ang = Math.atan2(-(z2 - z1), x2 - x1);
        out.push(mtx((x1 + x2) / 2, 0.006, (z1 + z2) / 2, len + t.width, 0.012, t.width, ang));
      }
    }
    return out;
  }, [traces]);

  const padMatrices = useMemo(
    () =>
      PARTS.flatMap((p) =>
        pinsOf(p).map((pin) => mtx(pin.x, p.kind === "qfp" ? 0.04 : 0.015, pin.z, pin.w, p.kind === "qfp" ? 0.04 : 0.03, pin.d)),
      ),
    [],
  );
  const viaMatrices = useMemo(() => vias.map(([x, z]) => mtx(x, 0.012, z, 0.07, 0.024, 0.07)), [vias]);

  const passiveBodies = useMemo(
    () => ({
      cap: passives.filter((p) => p.kind === 0).map((p) => mtx(p.x, 0.07, p.z, 0.2, 0.12, 0.12, p.rot ? Math.PI / 2 : 0)),
      res: passives.filter((p) => p.kind === 1).map((p) => mtx(p.x, 0.05, p.z, 0.2, 0.08, 0.11, p.rot ? Math.PI / 2 : 0)),
      ends: passives.flatMap((p) => {
        const r = p.rot ? Math.PI / 2 : 0;
        const ox = p.rot ? 0 : 0.12;
        const oz = p.rot ? 0.12 : 0;
        return [mtx(p.x - ox, 0.06, p.z - oz, 0.05, 0.13, 0.13, r), mtx(p.x + ox, 0.06, p.z + oz, 0.05, 0.13, 0.13, r)];
      }),
    }),
    [passives],
  );

  const headerPins = useMemo(() => {
    const j = PARTS.find((p) => p.ref === "J1")!;
    const out: THREE.Matrix4[] = [];
    for (let i = 0; i < 20; i++)
      for (let r = 0; r < 2; r++) out.push(mtx(j.x - 2.35 + i * 0.247, j.h + 0.25, j.z - 0.12 + r * 0.24, 0.06, 0.5, 0.06));
    return out;
  }, []);

  return (
    <group>
      {/* PCB slab: textured top, plain sides */}
      <mesh position={[0, -BOARD.t / 2, 0]} receiveShadow material={[mats.edge, mats.edge, mats.top, mats.edge, mats.edge, mats.edge]}>
        <boxGeometry args={[BOARD.w, BOARD.t, BOARD.d]} />
      </mesh>

      <Instanced matrices={traceMatrices} geometry={unitBox} material={mats.copper} receiveShadow />
      <Instanced matrices={padMatrices} geometry={unitBox} material={mats.gold} castShadow />
      <Instanced matrices={viaMatrices} geometry={viaGeo} material={mats.gold} />
      <Instanced matrices={passiveBodies.cap} geometry={unitBox} material={mats.cap} castShadow />
      <Instanced matrices={passiveBodies.res} geometry={unitBox} material={mats.res} castShadow />
      <Instanced matrices={passiveBodies.ends} geometry={unitBox} material={mats.tin} castShadow />
      <Instanced matrices={headerPins} geometry={unitBox} material={mats.gold} castShadow />

      {PARTS.map((p) => {
        if (p.ref === MAIN.ref) return null;
        if (p.kind === "crystal")
          return (
            <mesh key={p.ref} position={[p.x, 0.16, p.z]} rotation={[0, 0, Math.PI / 2]} castShadow material={mats.tin}>
              <capsuleGeometry args={[0.18, 0.55, 8, 16]} />
            </mesh>
          );
        const mat = p.kind === "header" ? mats.plastic : p.kind === "inductor" ? mats.res : mats.body;
        return (
          <mesh key={p.ref} position={[p.x, p.h / 2 + 0.03, p.z]} castShadow receiveShadow material={mat}>
            <boxGeometry args={[p.w, p.h, p.d]} />
          </mesh>
        );
      })}

      {/* Main chip: package fades to reveal the die */}
      <mesh position={[MAIN.x, MAIN.h / 2 + 0.06, MAIN.z]} castShadow material={chipMaterial}>
        <boxGeometry args={[MAIN.w, MAIN.h, MAIN.d]} />
      </mesh>
      <mesh position={[MAIN.x, MAIN.h + 0.062, MAIN.z]} rotation={[-Math.PI / 2, 0, 0]} material={labelMaterial}>
        <planeGeometry args={[MAIN.w * 0.92, MAIN.d * 0.92]} />
      </mesh>
    </group>
  );
}

/* ---------------- die (inside the chip) ---------------- */

function Die({ visible }: { visible: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const lit = useRef<THREE.InstancedMesh>(null);
  const N = 22;
  const size = 1.5;
  const cell = size / N;
  const { base, glow } = useMemo(() => {
    const base: THREE.Matrix4[] = [];
    const glow: { x: number; z: number; phase: number }[] = [];
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const x = -size / 2 + cell * (i + 0.5);
        const z = -size / 2 + cell * (j + 0.5);
        base.push(mtx(x, 0.205, z, cell * 0.78, 0.012, cell * 0.78));
        if (r() < 0.12) glow.push({ x, z, phase: r() * Math.PI * 2 });
      }
    return { base, glow };
  }, [cell]);
  const mats = useMemo(
    () => ({
      die: new THREE.MeshStandardMaterial({ color: "#3a4048", metalness: 0.8, roughness: 0.25, emissive: "#0b1218" }),
      cell: new THREE.MeshStandardMaterial({ color: "#5b6672", metalness: 0.7, roughness: 0.3, emissive: "#111a22" }),
      glow: new THREE.MeshBasicMaterial({ color: SIGNAL, toneMapped: false }),
    }),
    [],
  );
  const unit = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const tmp = useMemo(() => new THREE.Matrix4(), []);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const v = visible.current ?? 0;
    group.current.visible = v > 0.01;
    if (!lit.current || !group.current.visible) return;
    const t = clock.elapsedTime;
    glow.forEach((g, i) => {
      const k = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + g.phase));
      tmp.compose(new THREE.Vector3(g.x, 0.214, g.z), new THREE.Quaternion(), new THREE.Vector3(cell * 0.6 * k, 0.008, cell * 0.6 * k));
      lit.current!.setMatrixAt(i, tmp);
    });
    lit.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} position={[MAIN.x, 0, MAIN.z]}>
      <mesh position={[0, 0.19, 0]} material={mats.die}>
        <boxGeometry args={[size + 0.12, 0.02, size + 0.12]} />
      </mesh>
      <Instanced matrices={base} geometry={unit} material={mats.cell} />
      <instancedMesh ref={lit} args={[unit, mats.glow, glow.length]} />
    </group>
  );
}

/* ---------------- signal pulses ---------------- */

function Pulses({ traces, enabled }: { traces: Trace[]; enabled: boolean }) {
  const chosen = useMemo(() => {
    const withLen = traces
      .map((t) => {
        const segs = t.pts.slice(1).map((p, i) => Math.hypot(p[0] - t.pts[i][0], p[1] - t.pts[i][1]));
        return { t, segs, len: segs.reduce((a, b) => a + b, 0) };
      })
      .filter((x) => x.len > 2);
    return withLen.filter((_, i) => i % 3 === 0).slice(0, 22);
  }, [traces]);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: SIGNAL, toneMapped: false, transparent: true }), []);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    chosen.forEach((c, i) => {
      const m = refs.current[i];
      if (!m) return;
      if (!enabled) {
        m.visible = false;
        return;
      }
      const speed = 1.6 + (i % 5) * 0.3;
      const cycle = c.len + 3;
      let d = (time * speed + i * 1.7) % cycle;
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
        <mesh key={i} ref={(el) => void (refs.current[i] = el)} material={mat}>
          <boxGeometry args={[0.34, 0.012, c.t.width * 1.3]} />
        </mesh>
      ))}
    </>
  );
}

/* ---------------- camera rig ---------------- */

const POS = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 15, 17),
    new THREE.Vector3(9.5, 7.5, 10),
    new THREE.Vector3(9, 1.8, 3.6),
    new THREE.Vector3(4.6, 0.95, 1.9),
    new THREE.Vector3(1.8, 1.9, 1.3),
    new THREE.Vector3(0.3, 1.75, 0.9),
    new THREE.Vector3(0.05, 1.25, 0.45),
  ],
  false,
  "centripetal",
);
const LOOK = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 3.2, -2.5),
    new THREE.Vector3(1, 0.6, -0.5),
    new THREE.Vector3(2.2, 0.2, 0),
    new THREE.Vector3(0.6, 0.3, 0),
    new THREE.Vector3(0, 0.25, 0),
    new THREE.Vector3(0, 0.18, 0),
    new THREE.Vector3(0, 0.2, -0.05),
  ],
  false,
  "centripetal",
);

function Rig({
  progress,
  chipMaterial,
  labelMaterial,
  dieVisible,
  reduced,
}: {
  progress: MotionValue<number>;
  chipMaterial: THREE.MeshStandardMaterial;
  labelMaterial: THREE.MeshBasicMaterial;
  dieVisible: React.RefObject<number>;
  reduced: boolean;
}) {
  const { camera, pointer } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const drift = useMemo(() => new THREE.Vector2(), []);

  useFrame(() => {
    const p = reduced ? 0.12 : progress.get();
    const t = Math.min(1, Math.max(0, p / 0.86));
    POS.getPointAt(t, pos);
    LOOK.getPointAt(t, look);
    // tiny pointer drift for life, fading out as we get close
    const amount = (1 - smooth(0.5, 0.8, p)) * 0.35;
    drift.lerp(new THREE.Vector2(pointer.x * amount, pointer.y * amount), 0.04);
    camera.position.set(pos.x + drift.x, pos.y + drift.y * 0.6, pos.z);
    camera.lookAt(look);

    const fade = 1 - smooth(0.6, 0.74, p);
    chipMaterial.opacity = fade;
    chipMaterial.depthWrite = fade > 0.98;
    labelMaterial.opacity = fade;
    (dieVisible as { current: number }).current = 1 - fade;
  });
  return null;
}

/* ---------------- canvas ---------------- */

export default function DiveCanvas({ progress, reduced }: { progress: MotionValue<number>; reduced: boolean }) {
  const chipMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#15181b", roughness: 0.42, metalness: 0.15, transparent: true }),
    [],
  );
  const label = useChipLabel();
  const labelMaterial = useMemo(() => new THREE.MeshBasicMaterial({ map: label, transparent: true }), [label]);
  const dieVisible = useRef(0);
  const traces = useMemo(() => makeTraces().traces, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, near: 0.01, far: 90, position: [0, 15, 17] }}
      frameloop={reduced ? "demand" : "always"}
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
      <pointLight position={[0, 1.2, 0]} intensity={2.5} distance={4} color="#5fd8ff" />

      <Board chipMaterial={chipMaterial} labelMaterial={labelMaterial} />
      <Die visible={dieVisible} />
      <Pulses traces={traces} enabled={!reduced} />
      <Rig progress={progress} chipMaterial={chipMaterial} labelMaterial={labelMaterial} dieVisible={dieVisible} reduced={reduced} />
    </Canvas>
  );
}
