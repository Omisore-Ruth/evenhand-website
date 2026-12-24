"use client";

import { type ReactNode } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Everything in 3D is built from these few shapes, so there are no model files to download. */
export type V3 = [number, number, number];
export const C = { plum: "#43243f", deep: "#2f172c", soft: "#6d4468", gold: "#f5b942", rose: "#f3d3cb", brick: "#c4472f", leaf: "#3f7565", mint: "#a9c8bd", lilac: "#e6d3e2", wall: "#f8e9e2", wood: "#c98f6b", white: "#ffffff", skin: "#a05a40", skin2: "#8a4b35", glass: "#cfe6ea" };

// Shapes and colours are shared, so a hundred boxes stay cheap to draw.
const boxes = new Map<string, THREE.BufferGeometry>();
const paints = new Map<string, THREE.Material>();
const ball = new THREE.SphereGeometry(1, 24, 18);
const tube = new THREE.CylinderGeometry(1, 1, 1, 24);

export function paint(color: string, glow = 0) {
  const key = color + glow;
  if (!paints.has(key)) paints.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.85, emissive: glow ? color : "#000000", emissiveIntensity: glow }));
  return paints.get(key)!;
}
function boxShape(size: V3, r: number) {
  const key = [...size, r].join();
  if (!boxes.has(key)) boxes.set(key, new RoundedBoxGeometry(...size, 3, Math.min(r, ...size.map((s) => s / 2.01))));
  return boxes.get(key)!;
}

type Base = { at?: V3; turn?: V3; color: string; glow?: number };
export function Box({ at, turn, color, glow, size, r = 0.04 }: Base & { size: V3; r?: number }) {
  return <mesh castShadow receiveShadow position={at} rotation={turn} geometry={boxShape(size, r)} material={paint(color, glow)} />;
}
export function Ball({ at, turn, color, glow, size }: Base & { size: number | V3 }) {
  return <mesh castShadow receiveShadow position={at} rotation={turn} scale={size} geometry={ball} material={paint(color, glow)} />;
}
export function Rod({ at, turn, color, glow, r, h }: Base & { r: number; h: number }) {
  return <mesh castShadow receiveShadow position={at} rotation={turn} scale={[r, h, r]} geometry={tube} material={paint(color, glow)} />;
}
export function Cone({ at, turn, color, glow, top, bottom, h }: Base & { top: number; bottom: number; h: number }) {
  return <mesh castShadow receiveShadow position={at} rotation={turn} material={paint(color, glow)}><cylinderGeometry args={[top, bottom, h, 28]} /></mesh>;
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
      <mesh castShadow receiveShadow material={paint(C.plum)}><tubeGeometry args={[path, 90, r, 24]} /></mesh>
      <Ball at={[from, y, 0]} size={r} color={C.plum} />
      <Ball at={[tip, y + rise, 0]} size={r} color={C.plum} />
    </group>
  );
}

export function Person({ kind, seated = false, wave }: { kind: "caregiver" | "mom"; seated?: boolean; wave?: ReactNode }) {
  const carer = kind === "caregiver";
  const top = carer ? C.plum : C.leaf, skin = carer ? C.skin : C.skin2, hair = carer ? C.deep : C.white;
  const lift = seated ? 0.02 : 0.3;
  return (
    <group>
      {seated ? (
        <><Pill at={[-0.09, 0.32, 0.17]} turn={[Math.PI / 2, 0, 0]} r={0.075} h={0.2} color={C.lilac} /><Pill at={[0.09, 0.32, 0.17]} turn={[Math.PI / 2, 0, 0]} r={0.075} h={0.2} color={C.lilac} /></>
      ) : (
        <><Pill at={[-0.09, 0.2, 0]} r={0.075} h={0.25} color={carer ? C.soft : C.lilac} /><Pill at={[0.09, 0.2, 0]} r={0.075} h={0.25} color={carer ? C.soft : C.lilac} /></>
      )}
      <Cone at={[0, 0.52 + lift - 0.05, 0]} top={0.13} bottom={0.22} h={0.52} color={top} />
      <Ball at={[0, 0.72 + lift, 0]} size={[0.15, 0.09, 0.14]} color={carer ? C.brick : C.gold} />
      <Pill at={[-0.2, 0.52 + lift, 0.07]} turn={[-0.5, 0, -0.25]} r={0.055} h={0.24} color={top} />
      {wave ?? <Pill at={[0.2, 0.52 + lift, 0.07]} turn={[-0.5, 0, 0.25]} r={0.055} h={0.24} color={top} />}
      <group position={[0, 0.98 + lift, 0]}>
        <Ball size={[0.17, 0.19, 0.17]} color={skin} />
        <Ball at={[0, 0.06, -0.035]} size={[0.19, 0.18, 0.18]} color={hair} />
        {carer ? <Ball at={[0, 0.26, -0.05]} size={0.085} color={hair} /> : <Ball at={[0, 0.02, -0.17]} size={0.1} color={hair} />}
        <Ball at={[-0.06, 0, 0.158]} size={0.019} color={C.deep} />
        <Ball at={[0.06, 0, 0.158]} size={0.019} color={C.deep} />
        <mesh position={[0, -0.055, 0.15]} rotation={[0.15, 0, Math.PI]} material={paint(C.white)}><torusGeometry args={[0.045, 0.011, 8, 16, Math.PI]} /></mesh>
      </group>
    </group>
  );
}
