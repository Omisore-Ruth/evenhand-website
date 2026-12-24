"use client";

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Everything in 3D is built from these few shapes, so there are no model files to download. */
export type V3 = [number, number, number];
export const C = { plum: "#43243f", plumLit: "#6a3a72", cream: "#fff3dc", deep: "#2f172c", soft: "#6d4468", gold: "#f5b942", rose: "#f3d3cb", brick: "#c4472f", leaf: "#3f7565", mint: "#a9c8bd", lilac: "#e6d3e2", wall: "#f8e9e2", wood: "#c98f6b", white: "#ffffff", skin: "#a05a40", skin2: "#8a4b35", glass: "#cfe6ea" };

// Cel shading: light falls in three flat steps, as in a cartoon.
const tones = new THREE.DataTexture(new Uint8Array([120, 200, 255]), 3, 1, THREE.RedFormat);
tones.minFilter = tones.magFilter = THREE.NearestFilter;
tones.needsUpdate = true;

/** The ink line: the same shape, a hair bigger, seen only from behind. It keeps one width at any scale. */
export const ink = new THREE.MeshBasicMaterial({ color: "#2a1428", side: THREE.BackSide });
ink.onBeforeCompile = (shader) => {
  shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    vec3 outward = normalize(normalMatrix * normal);
    mvPosition.xyz += outward * clamp(-mvPosition.z * 0.0014, 0.006, 0.022);
    gl_Position = projectionMatrix * mvPosition;`);
};

// Shapes and colours are shared, so a hundred boxes stay cheap to draw.
const boxes = new Map<string, THREE.BufferGeometry>();
const paints = new Map<string, THREE.Material>();
const ball = new THREE.SphereGeometry(1, 20, 14);
const tube = new THREE.CylinderGeometry(1, 1, 1, 24);

export function paint(color: string, glow = 0) {
  const key = color + glow;
  if (!paints.has(key)) paints.set(key, new THREE.MeshToonMaterial({ color, gradientMap: tones, emissive: glow ? color : "#000000", emissiveIntensity: glow }));
  return paints.get(key)!;
}
function boxShape(size: V3, r: number) {
  const key = [...size, r].join();
  if (!boxes.has(key)) boxes.set(key, new RoundedBoxGeometry(...size, Math.max(...size) > 0.3 ? 2 : 1, Math.min(r, ...size.map((s) => s / 2.01))));
  return boxes.get(key)!;
}

type Base = { at?: V3; turn?: V3; color: string; glow?: number };
/** Small details skip the ink line so they stay clean and cheap to draw. */
export function Box({ at, turn, color, glow, size, r = 0.04 }: Base & { size: V3; r?: number }) {
  const geo = boxShape(size, r);
  return <group position={at} rotation={turn}><mesh castShadow receiveShadow geometry={geo} material={paint(color, glow)} />{Math.max(...size) > 0.3 && <mesh geometry={geo} material={ink} />}</group>;
}
export function Ball({ at, turn, color, glow, size }: Base & { size: number | V3 }) {
  return <group position={at} rotation={turn} scale={size}><mesh castShadow receiveShadow geometry={ball} material={paint(color, glow)} />{Math.max(...[size].flat()) > 0.08 && <mesh geometry={ball} material={ink} />}</group>;
}
export function Rod({ at, turn, color, glow, r, h }: Base & { r: number; h: number }) {
  return <group position={at} rotation={turn} scale={[r, h, r]}><mesh castShadow receiveShadow geometry={tube} material={paint(color, glow)} />{r > 0.1 && <mesh geometry={tube} material={ink} />}</group>;
}
export function Cone({ at, turn, color, glow, top, bottom, h }: Base & { top: number; bottom: number; h: number }) {
  return <group position={at} rotation={turn}><mesh castShadow receiveShadow material={paint(color, glow)}><cylinderGeometry args={[top, bottom, h, 28]} /></mesh>{h > 0.15 && <mesh material={ink}><cylinderGeometry args={[top, bottom, h, 28]} /></mesh>}</group>;
}
export function Pill({ at, turn, color, r, h }: Base & { r: number; h: number }) {
  return <mesh castShadow receiveShadow position={at} rotation={turn} material={paint(color)}><capsuleGeometry args={[r, h, 8, 18]} /></mesh>;
}

/** The hand from the logo: a line that turns up at the end. */
export function Hand({ from, bend, tip, y, rise, r }: { from: number; bend: number; tip: number; y: number; rise: number; r: number }) {
  const path = new THREE.CurvePath<THREE.Vector3>();
  path.add(new THREE.LineCurve3(new THREE.Vector3(from, y, 0), new THREE.Vector3(bend, y, 0)));
  path.add(new THREE.CubicBezierCurve3(new THREE.Vector3(bend, y, 0), new THREE.Vector3(bend + (tip - bend) * 0.62, y, 0), new THREE.Vector3(tip, y + rise * 0.38, 0), new THREE.Vector3(tip, y + rise, 0)));
  return (
    <group>
      <mesh castShadow receiveShadow material={paint(C.plum)}><tubeGeometry args={[path, 60, r, 18]} /></mesh>
      <Ball at={[from, y, 0]} size={r} color={C.plum} />
      <Ball at={[tip, y + rise, 0]} size={r} color={C.plum} />
    </group>
  );
}
