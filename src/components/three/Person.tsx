"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { Baked } from "./Baked";
import { C, ink, paint, type V3 } from "./kit";

/**
 * The caregiver, Mom and the sample team, drawn like cartoon characters: big heads, painted faces, cel shading and an ink line.
 * The faces are painted on a canvas here, so there are no picture or model files.
 */
export type Mood = "smile" | "happy" | "worried";
export type Kind = "caregiver" | "mom" | "renee" | "daniel" | "marisol";

type Look = { skin: string; shade: string; blush: string; iris: string[]; brow: string; hair: string; shine: string; lip: string; top?: string; legs?: string };
const look: Record<Kind, Look> = {
  renee: { skin: "#84503a", shade: "#633827", blush: "#cf5f4c", iris: ["#2a1410", "#6b3a1f", "#c98a4a"], brow: "#3a2f42", hair: "#6d6378", shine: "#c9c0d2", lip: "#a3302f", top: "#c4472f", legs: "#43243f" },
  daniel: { skin: "#6e4431", shade: "#4d2c20", blush: "#b35443", iris: ["#1f100c", "#5a321c", "#b0763e"], brow: "#150b12", hair: "#2a1c2b", shine: "#5c4660", lip: "#d98a7c", top: "#2f6680", legs: "#264f63" },
  marisol: { skin: "#d39b76", shade: "#a8714f", blush: "#ea8268", iris: ["#2c1a14", "#7a4a2a", "#d9a05e"], brow: "#3a1c14", hair: "#5a2c20", shine: "#b06a48", lip: "#b8433f", top: "#3f7565", legs: "#6d4468" },
  caregiver: { skin: "#9c5f42", shade: "#7a4530", blush: "#d9674f", iris: ["#3a1a12", "#8a4a22", "#e09a4a"], brow: "#1d0f1c", hair: "#43264f", shine: "#a06fb0", lip: "#a63a36" },
  mom: { skin: "#b57a58", shade: "#925a3e", blush: "#e07d62", iris: ["#16352c", "#2f7a62", "#8fd6b4"], brow: "#cfc4d2", hair: "#e3d9e8", shine: "#ffffff", lip: "#b34a45" },
};

/** Turns a ball into a head: full cheeks, a small chin and a flatter face. */
function headShape(x: number, y: number, z: number): V3 {
  const down = Math.max(0, -y);
  const k = 1 - 0.36 * Math.pow(down, 2.2);
  const cheek = 1 + 0.05 * Math.exp(-Math.pow((y + 0.28) / 0.22, 2));
  return [x * k * cheek, y * (y < 0 ? 0.98 : 1.02), z * (z > 0 ? 0.9 : 1) * (1 - 0.2 * Math.pow(down, 2)) + down * 0.05];
}
function bend(g: THREE.BufferGeometry) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setXYZ(i, ...headShape(p.getX(i), p.getY(i), p.getZ(i)));
  g.computeVertexNormals();
  return g;
}
const headGeo = bend(new THREE.SphereGeometry(1, 40, 30));
/** A thin mask over the front of the head that carries the painted face. */
const faceGeo = (() => {
  const g = bend(new THREE.SphereGeometry(1.012, 40, 30, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.16, Math.PI * 0.76));
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 1) / 2, (p.getY(i) + 1) / 2);
  return g;
})();

/** A tapered, slightly flat strand. Used for hair, arms and legs. */
function strand(points: V3[], radii: number[], flat = 1) {
  const curve = new THREE.CatmullRomCurve3(points.map((q) => new THREE.Vector3(...q)));
  const n = 14, m = 10, frames = curve.computeFrenetFrames(n, false);
  const pos: number[] = [], idx: number[] = [], v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) {
    const t = i / n, c = curve.getPoint(t), f = t * (radii.length - 1), j = Math.min(radii.length - 2, Math.floor(f));
    const r = THREE.MathUtils.lerp(radii[j], radii[j + 1], f - j);
    for (let k = 0; k < m; k++) {
      const a = (k / m) * Math.PI * 2;
      v.copy(c).addScaledVector(frames.normals[i], Math.cos(a) * r).addScaledVector(frames.binormals[i], Math.sin(a) * r * flat);
      pos.push(v.x, v.y, v.z);
    }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) {
    const a = i * m + k, b = i * m + ((k + 1) % m);
    idx.push(a, b, a + m, b, b + m, a + m);
  }
  const end = (ring: number, q: V3, flip: boolean) => {
    const at = pos.length / 3;
    pos.push(...q);
    for (let k = 0; k < m; k++) { const a = ring * m + k, b = ring * m + ((k + 1) % m); idx.push(...(flip ? [at, b, a] : [at, a, b])); }
  };
  end(0, points[0], true);
  end(n, points[points.length - 1], false);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const turnShape = (pts: [number, number][]) => new THREE.LatheGeometry(new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p))).getPoints(26), 36);
const ballGeo = new THREE.SphereGeometry(1, 18, 12);
const capGeo = new THREE.SphereGeometry(1, 40, 28);

function Part({ geo, color, at, turn, size, line = true }: { geo: THREE.BufferGeometry; color: string; at?: V3; turn?: V3; size?: number | V3; line?: boolean }) {
  return (
    <group position={at} rotation={turn} scale={size}>
      <mesh castShadow receiveShadow geometry={geo} material={paint(color)} />
      {line && <mesh geometry={geo} material={ink} />}
    </group>
  );
}

function paintFace(kind: Kind, mood: Mood, shut: boolean) {
  const L = look[kind], S = 1024, el = document.createElement("canvas");
  el.width = el.height = S;
  const c = el.getContext("2d")!;
  const X = (x: number) => ((x + 1) / 2) * S, Y = (y: number) => ((1 - y) / 2) * S, U = S / 2;
  c.lineCap = c.lineJoin = "round";
  // Cheeks
  for (const s of [-1, 1]) {
    const g = c.createRadialGradient(X(s * 0.55), Y(-0.36), 0, X(s * 0.55), Y(-0.36), 0.2 * U);
    g.addColorStop(0, L.blush + "b0"); g.addColorStop(1, L.blush + "00");
    c.fillStyle = g; c.fillRect(X(s * 0.55) - 0.22 * U, Y(-0.36) - 0.2 * U, 0.44 * U, 0.4 * U);
    c.strokeStyle = L.blush; c.lineWidth = 5;
    for (const d of [-0.05, 0.01, 0.07]) { c.beginPath(); c.moveTo(X(s * 0.55 + d), Y(-0.33)); c.lineTo(X(s * 0.55 + d - 0.03), Y(-0.4)); c.stroke(); }
  }
  for (const s of [-1, 1]) {
    const ex = X(s * 0.36), ey = Y(-0.08), w = 0.185 * U, h = (kind === "mom" ? 0.215 : kind === "daniel" ? 0.225 : 0.255) * U;
    if (shut || mood === "happy" && kind === "mom") {
      c.strokeStyle = "#24101f"; c.lineWidth = 15;
      c.beginPath(); c.moveTo(ex - w, ey + (shut ? 4 : 26)); c.quadraticCurveTo(ex, ey + (shut ? 40 : -52), ex + w, ey + (shut ? 4 : 26)); c.stroke();
    } else {
      // White, then the iris clipped inside it
      c.save();
      c.beginPath(); c.moveTo(ex - w, ey + h * 0.05); c.bezierCurveTo(ex - w * 0.95, ey - h * 1.2, ex + w * 0.95, ey - h * 1.2, ex + w, ey + h * 0.05); c.bezierCurveTo(ex + w * 0.75, ey + h * 1.08, ex - w * 0.75, ey + h * 1.08, ex - w, ey + h * 0.05); c.closePath();
      c.fillStyle = "#fff"; c.fill(); c.clip();
      const g = c.createLinearGradient(0, ey - h, 0, ey + h);
      g.addColorStop(0, L.iris[0]); g.addColorStop(0.5, L.iris[1]); g.addColorStop(1, L.iris[2]);
      c.fillStyle = g; c.beginPath(); c.ellipse(ex - s * 5, ey, w * 0.74, h * 0.86, 0, 0, 7); c.fill();
      c.strokeStyle = L.iris[0]; c.lineWidth = 7; c.stroke();
      c.fillStyle = "#160a14"; c.beginPath(); c.ellipse(ex - s * 5, ey - h * 0.04, w * 0.34, h * 0.42, 0, 0, 7); c.fill();
      c.fillStyle = "#1d0f1c55"; c.fillRect(ex - w, ey - h * 1.1, w * 2, h * 0.42);
      c.fillStyle = "#fff";
      c.beginPath(); c.ellipse(ex - w * 0.26, ey - h * 0.36, w * 0.25, h * 0.23, -0.3, 0, 7); c.fill();
      c.beginPath(); c.arc(ex + w * 0.28, ey + h * 0.36, w * 0.13, 0, 7); c.fill();
      c.restore();
      // Lashes
      c.strokeStyle = "#24101f"; c.fillStyle = "#24101f"; c.lineWidth = 17;
      c.beginPath(); c.moveTo(ex - w, ey + h * 0.05); c.bezierCurveTo(ex - w * 0.95, ey - h * 1.2, ex + w * 0.95, ey - h * 1.2, ex + w, ey + h * 0.05); c.stroke();
      c.lineWidth = 11;
      for (const k of kind === "daniel" ? [] : kind === "mom" ? [0] : [0, 1]) { c.beginPath(); c.moveTo(ex + s * w * (0.98 - k * 0.12), ey - h * (0.1 + k * 0.33)); c.lineTo(ex + s * w * (1.28 - k * 0.1), ey - h * (0.3 + k * 0.4)); c.stroke(); }
      c.lineWidth = 5; c.beginPath(); c.arc(ex, ey + h * 0.4, w * 0.62, 0.6, Math.PI - 0.6); c.stroke();
      c.lineWidth = 6; c.strokeStyle = L.shade; c.beginPath(); c.moveTo(ex - w * 0.8, ey - h * 1.06); c.quadraticCurveTo(ex, ey - h * 1.42, ex + w * 0.8, ey - h * 1.06); c.stroke();
    }
    // Brows
    c.strokeStyle = L.brow; c.lineWidth = kind === "mom" ? 14 : kind === "daniel" ? 27 : 17;
    const w1 = mood === "worried" ? 0.4 : 0.27, w2 = mood === "worried" ? 0.2 : 0.27;
    c.beginPath(); c.moveTo(X(s * 0.2), Y(w1)); c.quadraticCurveTo(X(s * 0.38), Y(0.38), X(s * 0.57), Y(w2)); c.stroke();
    if (kind === "mom") { c.strokeStyle = L.shade; c.lineWidth = 6; c.beginPath(); c.moveTo(X(s * 0.27), Y(-0.43)); c.quadraticCurveTo(X(s * 0.36), Y(-0.5), X(s * 0.34), Y(-0.6)); c.stroke(); }
  }
  // Beard
  if (kind === "daniel") {
    c.fillStyle = L.hair;
    c.beginPath(); c.moveTo(X(-0.86), Y(-0.1)); c.bezierCurveTo(X(-0.74), Y(-0.5), X(-0.42), Y(-0.42), X(-0.24), Y(-0.44)); c.quadraticCurveTo(X(0), Y(-0.4), X(0.24), Y(-0.44));
    c.bezierCurveTo(X(0.42), Y(-0.42), X(0.74), Y(-0.5), X(0.86), Y(-0.1)); c.lineTo(X(1), Y(-1)); c.lineTo(X(-1), Y(-1)); c.closePath(); c.fill();
    c.fillStyle = L.skin; c.beginPath(); c.ellipse(X(0), Y(-0.585), 0.2 * U, 0.095 * U, 0, 0, 7); c.fill();
  }
  // Nose and mouth
  c.strokeStyle = L.shade; c.lineWidth = 9;
  c.beginPath(); c.moveTo(X(-0.045), Y(-0.345)); c.quadraticCurveTo(X(0), Y(-0.39), X(0.045), Y(-0.345)); c.stroke();
  if (mood === "happy") {
    c.beginPath(); c.moveTo(X(-0.17), Y(-0.49)); c.quadraticCurveTo(X(0), Y(-0.53), X(0.17), Y(-0.49)); c.quadraticCurveTo(X(0.12), Y(-0.7), X(0), Y(-0.7)); c.quadraticCurveTo(X(-0.12), Y(-0.7), X(-0.17), Y(-0.49)); c.closePath();
    c.save(); c.fillStyle = "#5c1822"; c.fill(); c.clip();
    c.fillStyle = "#fff"; c.fillRect(X(-0.2), Y(-0.47), 0.4 * U, 0.075 * U);
    c.fillStyle = "#ee7f78"; c.beginPath(); c.ellipse(X(0), Y(-0.71), 0.11 * U, 0.08 * U, 0, 0, 7); c.fill();
    c.restore(); c.strokeStyle = "#3d1420"; c.lineWidth = 8; c.stroke();
  } else if (mood === "worried") {
    c.strokeStyle = L.lip; c.lineWidth = 12;
    c.beginPath(); c.moveTo(X(-0.11), Y(-0.62)); c.quadraticCurveTo(X(0), Y(-0.53), X(0.11), Y(-0.62)); c.stroke();
  } else {
    c.strokeStyle = L.lip; c.lineWidth = 12;
    c.beginPath(); c.moveTo(X(-0.15), Y(-0.52)); c.quadraticCurveTo(X(0), Y(-0.65), X(0.15), Y(-0.52)); c.stroke();
  }
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
}
const faces = new Map<string, THREE.Material>();
function face(kind: Kind, mood: Mood, shut: boolean) {
  const key = kind + mood + shut;
  if (!faces.has(key)) faces.set(key, paintFace(kind, mood, shut));
  return faces.get(key)!;
}

const R = 0.275;
const hairLines: Partial<Record<Kind, { shine: THREE.BufferGeometry[]; fringe: THREE.BufferGeometry[] }>> = {
  marisol: {
    shine: [strand([[-0.42, 0.9, 0.86], [-0.62, 0.7, 0.9], [-0.76, 0.46, 0.82]], [0.004, 0.038, 0.004], 0.5), strand([[0.42, 0.9, 0.82], [0.62, 0.7, 0.86], [0.76, 0.46, 0.8]], [0.004, 0.038, 0.004], 0.5)],
    fringe: [
      ...[-1, 1].map((s) => strand([[0, 1.04, 0.38], [s * 0.42, 0.86, 0.76], [s * 0.78, 0.36, 0.7], [s * 0.92, -0.1, 0.42]], [0.1, 0.27, 0.23, 0.05], 0.5)),
      ...[-1, 1].flatMap((s) => [
        strand([[s * 0.84, 0.3, 0.1], [s * 1.02, -0.3, 0.16], [s * 0.92, -0.95, 0.3], [s * 1.02, -1.6, 0.36], [s * 0.8, -2.05, 0.5]], [0.2, 0.26, 0.25, 0.2, 0.02], 0.75),
        strand([[s * 0.6, 0.3, -0.5], [s * 0.86, -0.4, -0.5], [s * 0.8, -1.2, -0.36], [s * 0.88, -1.9, -0.3]], [0.3, 0.42, 0.36, 0.05], 0.8),
      ]),
      strand([[0, 0.3, -0.9], [0, -0.5, -0.95], [0, -1.4, -0.7], [0, -2, -0.6]], [0.4, 0.62, 0.55, 0.08], 0.6),
    ],
  },
  caregiver: {
    // The glossy band that cartoon hair has
    shine: [
      strand([[-0.34, 0.86, 0.86], [-0.52, 0.73, 0.9], [-0.68, 0.56, 0.84]], [0.004, 0.036, 0.004], 0.5),
      strand([[-0.03, 0.84, 0.99], [-0.12, 0.74, 1.04], [-0.2, 0.64, 1.06]], [0.004, 0.03, 0.004], 0.5),
      strand([[0.45, 0.88, 0.78], [0.62, 0.74, 0.82], [0.76, 0.56, 0.78]], [0.004, 0.036, 0.004], 0.5),
    ],
    fringe: [
      strand([[0.12, 0.98, 0.42], [-0.2, 0.86, 0.8], [-0.62, 0.42, 0.76], [-0.8, 0.02, 0.5]], [0.1, 0.27, 0.2, 0.02], 0.5),
      strand([[0.12, 1, 0.4], [0.02, 0.86, 0.86], [-0.3, 0.52, 0.93], [-0.44, 0.3, 0.86]], [0.1, 0.24, 0.15, 0.02], 0.5),
      strand([[0.1, 1, 0.4], [0.4, 0.86, 0.72], [0.72, 0.42, 0.68], [0.84, 0, 0.44]], [0.1, 0.27, 0.2, 0.02], 0.5),
      strand([[-0.88, 0.28, 0.3], [-0.98, -0.2, 0.36], [-0.86, -0.62, 0.42], [-0.96, -0.9, 0.34]], [0.13, 0.14, 0.1, 0.02], 0.7),
      strand([[0.88, 0.28, 0.3], [0.98, -0.2, 0.36], [0.86, -0.62, 0.42], [0.96, -0.9, 0.34]], [0.13, 0.14, 0.1, 0.02], 0.7),
    ],
  },
  mom: {
    shine: [
      strand([[0.2, 0.98, 0.93], [0.42, 0.86, 1], [0.6, 0.7, 1]], [0.004, 0.036, 0.004], 0.5),
      strand([[-0.5, 0.96, 0.76], [-0.66, 0.8, 0.8], [-0.78, 0.62, 0.78]], [0.004, 0.034, 0.004], 0.5),
    ],
    fringe: [
      strand([[-0.25, 1.02, 0.36], [0.12, 0.94, 0.8], [0.55, 0.62, 0.84], [0.88, 0.22, 0.56]], [0.12, 0.3, 0.26, 0.03], 0.55),
      strand([[-0.25, 1.02, 0.36], [-0.5, 0.84, 0.7], [-0.78, 0.46, 0.62], [-0.92, 0.08, 0.42]], [0.12, 0.26, 0.22, 0.03], 0.55),
      ...[-1, 1].flatMap((s) => [
        strand([[s * 0.8, 0.5, 0.2], [s * 1.12, 0.05, 0.22], [s * 1.08, -0.42, 0.26], [s * 0.78, -0.66, 0.42]], [0.2, 0.3, 0.26, 0.04], 0.75),
        strand([[s * 0.7, 0.45, -0.3], [s * 1.1, 0, -0.3], [s * 1.04, -0.5, -0.24], [s * 0.7, -0.76, 0]], [0.2, 0.34, 0.3, 0.05], 0.8),
        strand([[s * 0.3, 0.4, -0.8], [s * 0.5, -0.1, -1], [s * 0.46, -0.6, -0.88], [s * 0.2, -0.8, -0.6]], [0.2, 0.4, 0.34, 0.05], 0.7),
      ]),
    ],
  },
};
const lensGeo = new THREE.TorusGeometry(0.265, 0.026, 10, 36);
// Close curls all over, with a silver streak at the front
const afro: [number, number, number, number, boolean][] = Array.from({ length: 46 }, (_, i) => {
  const y = 1 - (i / 45) * 1.35, r = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.39996;
  return [Math.cos(a) * r * 1.04, y * 1.02 + 0.2, Math.sin(a) * r * 0.98 - 0.2, 0.27 + (i % 3) * 0.03, false] as [number, number, number, number, boolean];
}).filter(([, y, z]) => !(z > 0.42 && y < 0.62)).map((c, i) => [c[0], c[1], c[2], c[3], c[2] > 0.25 && c[0] > 0.05 && c[0] < 0.75 && i > 0] as [number, number, number, number, boolean]);
const curls: [number, number, number, number][] = [[0, 0, 0, 0.42], [0.3, 0.08, 0.1, 0.24], [-0.3, 0.1, 0.1, 0.24], [0.16, 0.32, 0.06, 0.24], [-0.17, 0.32, 0.04, 0.23], [0, 0.12, 0.32, 0.25], [0.26, -0.14, 0.2, 0.2], [-0.27, -0.13, 0.2, 0.2], [0, 0.2, -0.3, 0.26]];

function Head({ kind, mood, seed }: { kind: Kind; mood: RefObject<Mood>; seed: number }) {
  const mask = useRef<THREE.Mesh>(null), head = useRef<THREE.Group>(null);
  const L = look[kind];
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + seed;
    if (mask.current) mask.current.material = face(kind, mood.current, t % 3.7 < 0.13 || (t % 11 > 5 && t % 11 < 5.13));
    if (head.current) head.current.rotation.set(Math.sin(t * 1.3) * 0.03, Math.sin(t * 0.7) * 0.08, Math.sin(t * 0.9) * 0.05);
  });
  return (
    <group ref={head} position={[0, 0.9, 0]}>
      <group position={[0, R * 0.9, 0.01]} scale={R}>
        <mesh ref={mask} geometry={faceGeo} renderOrder={2} />
        <Baked>
        <Part geo={headGeo} color={L.skin} />
        {[-1, 1].map((s) => <Part key={s} geo={ballGeo} color={L.skin} at={[s * 0.98, -0.14, -0.02]} size={[0.13, 0.2, 0.15]} />)}
        <Part geo={capGeo} color={L.hair} at={kind === "daniel" ? [0, 0.22, -0.2] : [0, 0.27, -0.24]} size={kind === "daniel" ? [1.03, 0.92, 0.97] : [1.06, 0.99, 1.02]} />
        {hairLines[kind]?.fringe.map((g, i) => <Part key={i} geo={g} color={L.hair} />)}
        {hairLines[kind]?.shine.map((g, i) => <mesh key={i} geometry={g} material={paint(L.shine)} />)}
        {kind === "caregiver" ? (
          <>
            <group position={[0, 1.22, -0.3]} scale={1.12}>{curls.map(([x, y, z, r], i) => <Part key={i} geo={ballGeo} color={L.hair} at={[x, y, z]} size={r} />)}<mesh geometry={ballGeo} material={paint(L.shine)} position={[-0.16, 0.38, 0.22]} scale={[0.08, 0.05, 0.05]} /></group>
            <mesh material={paint(C.gold)} position={[0, 0.98, -0.24]} rotation={[1.35, 0, 0]}><torusGeometry args={[0.36, 0.085, 10, 28]} /></mesh>
            {[-1, 1].map((s) => <mesh key={s} geometry={ballGeo} material={paint(C.gold)} position={[s * 1.02, -0.36, 0.02]} scale={0.07} />)}
          </>
        ) : kind === "renee" ? (
          <>
            {afro.map(([x, y, z, r, silver], i) => <Part key={i} geo={ballGeo} color={silver ? L.shine : L.hair} at={[x, y, z]} size={r} />)}
            {[-1, 1].map((s) => <mesh key={s} material={paint(C.gold)} position={[s * 1.03, -0.46, 0.02]}><torusGeometry args={[0.13, 0.03, 10, 24]} /></mesh>)}
          </>
        ) : kind === "daniel" ? null : kind === "marisol" ? (
          <>
            <mesh material={paint(C.plum)} position={[0, 0.06, -0.02]}><torusGeometry args={[1.17, 0.06, 10, 40, Math.PI]} /></mesh>
            {[-1, 1].map((s) => <Part key={s} geo={ballGeo} color={C.gold} at={[s * 1.14, -0.06, 0.02]} size={[0.14, 0.26, 0.24]} />)}
            <Part geo={mic} color={C.plum} line={false} /><Part geo={ballGeo} color={C.gold} at={[-0.36, -0.68, 0.94]} size={0.09} />
          </>
        ) : (
          <group position={[0, -0.09, 0.95]}>
            {[-1, 1].map((s) => <group key={s}><mesh geometry={lensGeo} material={paint(C.brick)} position={[s * 0.36, 0, -0.02]} rotation={[0, s * 0.3, 0]} /></group>)}
            <mesh material={paint(C.brick)} rotation={[0, 0, Math.PI / 2]} position={[0, 0.03, 0.05]}><cylinderGeometry args={[0.024, 0.024, 0.2, 8]} /></mesh>
          </group>
        )}
        </Baked>
      </group>
    </group>
  );
}

const mic = strand([[-1.14, -0.2, 0.08], [-1.02, -0.6, 0.5], [-0.7, -0.76, 0.84], [-0.38, -0.69, 0.94]], [0.035, 0.035, 0.03]);

const legs = {
  stand: [-1, 1].map((s) => strand([[s * 0.075, 0.46, 0], [s * 0.08, 0.25, 0.012], [s * 0.08, 0.06, 0]], [0.085, 0.07, 0.055])),
  sit: [-1, 1].map((s) => strand([[s * 0.075, 0.4, 0], [s * 0.085, 0.41, 0.2], [s * 0.085, 0.31, 0.29], [s * 0.085, 0.08, 0.28]], [0.085, 0.08, 0.07, 0.05])),
};
const tunic = turnShape([[0.02, 0.36], [0.19, 0.37], [0.185, 0.46], [0.145, 0.62], [0.15, 0.74], [0.115, 0.84], [0.055, 0.88], [0.02, 0.88]]);
const dress = turnShape([[0.02, 0.29], [0.215, 0.3], [0.2, 0.42], [0.155, 0.6], [0.155, 0.74], [0.115, 0.84], [0.055, 0.88], [0.02, 0.88]]);
const rest = [-1, 1].map((s) => strand([[s * 0.07, 0.8, 0], [s * 0.17, 0.74, 0.01], [s * 0.215, 0.6, 0.05], [s * 0.17, 0.49, 0.15]], [0.03, 0.058, 0.053, 0.046]));
const forearm = [-1, 1].map((s) => strand([[s * 0.07, 0.8, 0], [s * 0.17, 0.73, 0.03], [s * 0.19, 0.61, 0.14], [s * 0.1, 0.61, 0.28]], [0.03, 0.058, 0.053, 0.046]));
const waving = strand([[-0.05, 0.01, 0], [0.1, -0.05, 0.03], [0.22, 0.02, 0.06], [0.28, 0.2, 0.09]], [0.03, 0.058, 0.053, 0.046]);
const shoe = new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62);

function HandShape({ at, turn, color, open = false }: { at: V3; turn?: V3; color: string; open?: boolean }) {
  return (
    <group position={at} rotation={turn}>
      <Part geo={ballGeo} color={color} size={[0.045, 0.05, 0.032]} />
      {open ? [-0.032, -0.011, 0.011, 0.032].map((x, i) => <Part key={x} geo={ballGeo} color={color} at={[x * 1.15, 0.06 - Math.abs(x) * 0.25, 0]} turn={[0, 0, -x * 9]} size={[0.0125, i === 1 || i === 2 ? 0.036 : 0.031, 0.0125]} />) : null}
      <Part geo={ballGeo} color={color} at={[-0.045, open ? 0.012 : 0.005, 0.01]} turn={[0, 0, 0.8]} size={[0.013, 0.03, 0.014]} />
    </group>
  );
}

/** `arm` is the waving arm. The scene swings it. */
export function Person({ kind, seated = false, mood, arm }: { kind: Kind; seated?: boolean; mood: RefObject<Mood>; arm?: RefObject<THREE.Group | null> }) {
  const chest = useRef<THREE.Group>(null);
  const seed = { caregiver: 0, mom: 1.7, renee: 0.9, daniel: 2.3, marisol: 3.1 }[kind];
  const carer = kind === "caregiver", L = look[kind];
  const top = L.top ?? (carer ? C.plumLit : C.leaf), sleeve = top;
  useFrame(({ clock }) => { if (chest.current) chest.current.scale.y = 1 + Math.sin(clock.elapsedTime * 2 + seed) * 0.008; });
  const pose = useMemo(() => (seated ? "sit" : "stand"), [seated]);
  const arms = seated ? forearm : rest;
  const hand: V3[] = seated ? [[-0.085, 0.61, 0.32], [0.085, 0.61, 0.32]] : [[-0.16, 0.465, 0.185], [0.16, 0.465, 0.185]];
  const foot = seated ? 0.31 : 0.03;
  return (
    <group ref={chest} position={[0, seated ? -0.02 : 0, 0]}>
      <Baked>
      {legs[pose].map((g, i) => <Part key={i} geo={g} color={L.legs ?? (carer ? "#5a3a63" : C.lilac)} />)}
      {[-1, 1].map((s) => <group key={s}><Part geo={shoe} color={kind === "mom" ? C.brick : kind === "renee" ? C.deep : C.white} at={[s * 0.082, 0.035, foot]} size={[0.062, 0.062, 0.1]} />{kind !== "mom" && kind !== "renee" && <mesh material={paint(C.gold)} position={[s * 0.082, 0.02, foot]} scale={[0.066, 0.03, 0.106]} geometry={ballGeo} />}</group>)}
      <Part geo={kind === "mom" ? dress : tunic} color={top} />
      <mesh material={paint(L.skin)} position={[0, 0.89, 0]}><cylinderGeometry args={[0.052, 0.06, 0.1, 16]} /></mesh>
      {carer ? (
        <>
          {/* A knotted scarf, a pocket and a name badge */}
          <mesh material={paint(C.brick)} position={[0, 0.862, 0.005]} rotation={[Math.PI / 2 - 0.12, 0, 0]}><torusGeometry args={[0.078, 0.036, 12, 28]} /></mesh>
          <Part geo={ballGeo} color={C.brick} at={[0.03, 0.835, 0.1]} size={[0.035, 0.03, 0.028]} /><Part geo={ballGeo} color={C.brick} at={[0.055, 0.775, 0.125]} turn={[0.2, 0, 0.35]} size={[0.024, 0.055, 0.014]} /><Part geo={ballGeo} color={C.brick} at={[0.015, 0.77, 0.135]} turn={[0.2, 0, -0.2]} size={[0.024, 0.05, 0.014]} />
          <mesh material={paint(C.white)} position={[-0.075, 0.71, 0.137]} rotation={[-0.05, -0.5, 0]}><boxGeometry args={[0.07, 0.045, 0.012]} /></mesh>
          <mesh material={paint(C.gold)} position={[-0.078, 0.71, 0.144]} rotation={[-0.05, -0.5, 0]}><boxGeometry args={[0.045, 0.01, 0.01]} /></mesh>
          <mesh material={paint("#59306a")} position={[0, 0.5, 0.172]} rotation={[-0.2, 0, 0]}><boxGeometry args={[0.16, 0.1, 0.02]} /></mesh>
        </>
      ) : kind !== "mom" ? (
        <>
          <mesh material={paint(kind === "daniel" ? C.gold : C.cream)} position={[0, 0.852, 0.012]} rotation={[Math.PI / 2 - 0.2, 0, 0]}><torusGeometry args={[0.076, 0.026, 12, 28]} /></mesh>
          {kind === "renee" ? (
            <>{[0.72, 0.63].map((y) => <mesh key={y} geometry={ballGeo} material={paint(C.gold)} position={[0, y, 0.152]} scale={[0.017, 0.017, 0.01]} />)}<Part geo={ballGeo} color={C.gold} at={[0.085, 0.75, 0.125]} size={[0.024, 0.024, 0.012]} line={false} /></>
          ) : (
            <><mesh material={paint(C.white)} position={[-0.075, 0.71, 0.137]} rotation={[-0.05, -0.5, 0]}><boxGeometry args={[0.07, 0.045, 0.012]} /></mesh><mesh material={paint(C.brick)} position={[-0.078, 0.71, 0.144]} rotation={[-0.05, -0.5, 0]}><boxGeometry args={[0.045, 0.01, 0.01]} /></mesh></>
          )}
        </>
      ) : (
        <>
          <mesh material={paint(C.cream)} position={[0, 0.848, 0.02]} rotation={[Math.PI / 2 - 0.2, 0, 0]}><torusGeometry args={[0.078, 0.032, 12, 28]} /></mesh>
          {[0.76, 0.67, 0.57].map((y, i) => <mesh key={y} geometry={ballGeo} material={paint(C.gold)} position={[0, y, 0.15 + i * 0.006]} scale={[0.017, 0.017, 0.01]} />)}
          <mesh material={paint(C.gold)} position={[0, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.208, 0.014, 10, 36]} /></mesh>
        </>
      )}
      <Part geo={arms[0]} color={sleeve} /><HandShape at={hand[0]} color={L.skin} />
      {!arm && <><Part geo={arms[1]} color={sleeve} /><HandShape at={hand[1]} color={L.skin} /></>}
      </Baked>
      {arm && (
        <group ref={arm} position={[0.12, 0.79, 0]}><Part geo={waving} color={sleeve} /><HandShape at={[0.29, 0.255, 0.095]} turn={[0, 0, -0.15]} color={L.skin} open /></group>
      )}
      <Head kind={kind} mood={mood} seed={seed} />
    </group>
  );
}
