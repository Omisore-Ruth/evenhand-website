"use client";

import * as THREE from "three";
import { Ball, Box, C, Cone, paint, Pill, Rod, type V3 } from "./kit";

const gable = new THREE.Shape([new THREE.Vector2(-3.05, 0), new THREE.Vector2(3.05, 0), new THREE.Vector2(0, 1.42)]);

export function Window({ at, w = 0.9, h = 0.85 }: { at: V3; w?: number; h?: number }) {
  return (
    <group position={at}>
      <Box size={[w, h, 0.05]} color={C.glass} glow={0.35} />
      <Box at={[0, 0, 0.03]} size={[0.05, h, 0.05]} color={C.white} /><Box at={[0, 0, 0.03]} size={[w, 0.05, 0.05]} color={C.white} />
      <Box at={[0, h / 2, 0.03]} size={[w + 0.12, 0.07, 0.08]} color={C.white} /><Box at={[0, -h / 2, 0.06]} size={[w + 0.2, 0.07, 0.16]} color={C.white} />
      <Box at={[-w / 2, 0, 0.03]} size={[0.07, h, 0.08]} color={C.white} /><Box at={[w / 2, 0, 0.03]} size={[0.07, h, 0.08]} color={C.white} />
    </group>
  );
}
export function Curtains({ at, w = 0.9, color = C.brick }: { at: V3; w?: number; color?: string }) {
  return (
    <group position={at}>
      <Rod turn={[0, 0, Math.PI / 2]} r={0.025} h={w + 0.7} color={C.plum} />
      {[-1, 1].map((s) => <group key={s} position={[s * (w / 2 + 0.12), -0.56, 0.02]}><Box at={[-0.08, 0, 0]} size={[0.14, 1.1, 0.09]} r={0.05} color={color} /><Box at={[0.06, 0, 0.02]} size={[0.14, 1.1, 0.09]} r={0.05} color={color} /></group>)}
    </group>
  );
}
export function Lamp({ at, h = 0.9 }: { at: V3; h?: number }) {
  return <group position={at}><Rod at={[0, 0.02, 0]} r={0.13} h={0.04} color={C.plum} /><Rod at={[0, h / 2, 0]} r={0.02} h={h} color={C.plum} /><Cone at={[0, h, 0]} top={0.12} bottom={0.22} h={0.26} color={C.gold} glow={0.35} /></group>;
}
export function Plant({ at, s = 1 }: { at: V3; s?: number }) {
  return <group position={at} scale={s}><Cone at={[0, 0.12, 0]} top={0.13} bottom={0.09} h={0.24} color={C.brick} />{([[0, 0.45, 0], [-0.12, 0.36, 0.04], [0.12, 0.38, -0.03]] as V3[]).map((p, i) => <Ball key={i} at={p} size={[0.1, 0.2, 0.1]} turn={[0, 0, p[0] * -3]} color={C.leaf} />)}</group>;
}
export function Table({ at, r = 0.5, h = 0.5, color = C.white }: { at: V3; r?: number; h?: number; color?: string }) {
  return <group position={at}><Rod at={[0, h, 0]} r={r} h={0.06} color={color} /><Rod at={[0, h / 2, 0]} r={0.05} h={h} color={color} /><Rod at={[0, 0.02, 0]} r={r * 0.5} h={0.04} color={color} /></group>;
}
export function Mug({ at, color = C.brick, s = 1 }: { at: V3; color?: string; s?: number }) {
  return <group position={at} scale={s}><Cone at={[0, 0.07, 0]} top={0.07} bottom={0.06} h={0.14} color={color} /><mesh castShadow position={[0.08, 0.07, 0]} material={paint(color)}><torusGeometry args={[0.04, 0.014, 8, 16]} /></mesh></group>;
}
export function Armchair({ at, turn }: { at: V3; turn?: V3 }) {
  return (
    <group position={at} rotation={turn}>
      <Box at={[0, 0.2, 0]} size={[0.8, 0.24, 0.72]} r={0.09} color={C.soft} /><Box at={[0, 0.54, -0.28]} size={[0.76, 0.76, 0.2]} r={0.1} color={C.plum} />
      <Box at={[-0.38, 0.36, 0.02]} size={[0.17, 0.42, 0.7]} r={0.08} color={C.plum} /><Box at={[0.38, 0.36, 0.02]} size={[0.17, 0.42, 0.7]} r={0.08} color={C.plum} />
      <Box at={[0.1, 0.62, -0.13]} turn={[-0.2, 0, 0.15]} size={[0.32, 0.32, 0.1]} r={0.05} color={C.gold} />
    </group>
  );
}
export function Stool({ at }: { at: V3 }) {
  return <group position={at}><Rod at={[0, 0.27, 0]} r={0.19} h={0.07} color={C.gold} />{[-1, 1].map((x) => [-1, 1].map((z) => <Rod key={`${x}${z}`} at={[x * 0.11, 0.13, z * 0.11]} r={0.02} h={0.26} color={C.wood} />))}</group>;
}

function Living() {
  return (
    <group>
      <Window at={[-1.75, 1.32, -1.2]} /><Curtains at={[-1.75, 1.92, -1.1]} />
      <Box at={[-1.55, 0.04, 0.2]} size={[2, 0.03, 1.5]} r={0.01} color={C.lilac} />
      <Armchair at={[-0.75, 0, -0.45]} turn={[0, -0.45, 0]} />
      <Table at={[-1.6, 0, 0.35]} r={0.42} h={0.46} />
      {[-0.16, 0, 0.16].map((x, i) => <Box key={x} at={[-1.6 + x, 0.5, 0.42]} turn={[0, -x * 2, 0]} size={[0.12, 0.012, 0.17]} r={0.004} color={i === 1 ? C.brick : C.gold} />)}
      <Stool at={[-2.2, 0, 0.35]} /><Stool at={[-1.02, 0, 0.5]} />
      <Lamp at={[-0.28, 0, -0.9]} h={1.25} />
      <Box at={[-0.75, 1.42, -1.2]} size={[0.5, 0.4, 0.05]} color={C.plum} /><Box at={[-0.75, 1.42, -1.17]} size={[0.4, 0.3, 0.04]} color={C.rose} /><Ball at={[-0.84, 1.4, -1.14]} size={[0.06, 0.07, 0.03]} color={C.skin2} /><Ball at={[-0.67, 1.4, -1.14]} size={[0.06, 0.07, 0.03]} color={C.skin} />
      <Plant at={[-2.65, 0, -0.95]} s={1.2} />
    </group>
  );
}
function Kitchen() {
  return (
    <group>
      <Box at={[1.35, 0.36, -0.98]} size={[1.9, 0.72, 0.5]} color={C.leaf} /><Box at={[1.35, 0.75, -0.96]} size={[2, 0.07, 0.58]} color={C.white} />
      {[0.7, 1.35, 2].map((x) => <Box key={x} at={[x, 0.38, -0.72]} size={[0.56, 0.56, 0.03]} r={0.02} color="#4d8776" />)}
      {[0.9, 1.55, 2.2].map((x) => <Ball key={x} at={[x, 0.5, -0.69]} size={0.025} color={C.gold} />)}
      <Window at={[1.35, 1.36, -1.2]} w={1} h={0.7} />
      <Box at={[2.62, 0.72, -0.92]} size={[0.56, 1.44, 0.6]} r={0.09} color={C.gold} /><Box at={[2.44, 0.95, -0.6]} size={[0.04, 0.3, 0.05]} color={C.white} /><Box at={[2.62, 0.62, -0.61]} size={[0.5, 0.02, 0.02]} color="#d99c25" />
      <Rod at={[0.75, 0.86, -0.95]} r={0.13} h={0.16} color={C.brick} /><Ball at={[0.75, 0.96, -0.95]} size={[0.12, 0.05, 0.12]} color={C.brick} /><Ball at={[0.75, 1.02, -0.95]} size={0.03} color={C.plum} />
      <Table at={[1.5, 0, 0.3]} r={0.56} h={0.52} />
      <Rod at={[1.42, 0.57, 0.42]} r={0.17} h={0.025} color={C.lilac} /><Ball at={[1.42, 0.585, 0.42]} size={[0.1, 0.018, 0.09]} color={C.white} /><Ball at={[1.42, 0.6, 0.42]} size={[0.035, 0.022, 0.035]} color={C.gold} />
      <Mug at={[1.7, 0.55, 0.45]} />
      <Box at={[1.74, 0.58, 0.12]} size={[0.3, 0.07, 0.1]} r={0.015} color={C.rose} />{[-0.1, -0.035, 0.03, 0.095].map((x, i) => <Box key={x} at={[1.74 + x, 0.625, 0.12]} size={[0.055, 0.025, 0.09]} r={0.008} color={i % 2 ? C.plum : C.brick} />)}
      <Stool at={[0.84, 0, 0.35]} /><Stool at={[2.2, 0, 0.35]} />
      <Rod at={[1.5, 1.85, 0.3]} r={0.012} h={0.5} color={C.plum} /><Cone at={[1.5, 1.58, 0.3]} top={0.07} bottom={0.25} h={0.2} color={C.brick} /><Ball at={[1.5, 1.49, 0.3]} size={0.07} color="#fff3c4" glow={0.9} />
    </group>
  );
}
function Bedroom() {
  return (
    <group position={[0, 2.2, 0]}>
      <Window at={[-1.5, 1.2, -1.2]} /><Curtains at={[-1.5, 1.8, -1.1]} color={C.leaf} />
      <Box at={[-2.2, 0.2, -0.35]} size={[1.02, 0.26, 1.55]} r={0.06} color={C.wood} /><Box at={[-2.2, 0.38, -0.35]} size={[0.96, 0.2, 1.48]} r={0.08} color={C.white} /><Box at={[-2.2, 0.42, -0.05]} size={[1.02, 0.2, 0.95]} r={0.08} color={C.gold} />
      <Box at={[-2.2, 0.52, -0.86]} size={[0.68, 0.16, 0.32]} r={0.07} color={C.rose} /><Box at={[-2.2, 0.55, -1.14]} size={[1.08, 0.8, 0.09]} r={0.06} color={C.plum} />
      <Box at={[-1.5, 0.22, -0.95]} size={[0.36, 0.44, 0.36]} color={C.wood} /><group scale={0.6} position={[-1.5, 0.44, -0.95]}><Lamp at={[0, 0, 0]} h={0.5} /></group>
      <Box at={[-0.45, 0.72, -0.95]} size={[0.72, 1.44, 0.46]} r={0.05} color={C.leaf} /><Box at={[-0.45, 0.72, -0.71]} size={[0.02, 1.3, 0.02]} color={C.deep} /><Ball at={[-0.52, 0.75, -0.7]} size={0.028} color={C.gold} /><Ball at={[-0.38, 0.75, -0.7]} size={0.028} color={C.gold} />
      <Box at={[-1.05, 0.015, 0.3]} size={[1.2, 0.03, 1]} r={0.01} color={C.lilac} />
    </group>
  );
}
function Bathroom() {
  return (
    <group position={[0, 2.2, 0]}>
      <Window at={[1.9, 1.3, -1.2]} w={0.7} h={0.65} />
      <Box at={[2.05, 0.3, -0.62]} size={[1.5, 0.5, 0.78]} r={0.2} color={C.white} /><Box at={[2.05, 0.5, -0.62]} size={[1.28, 0.14, 0.56]} r={0.06} color={C.glass} />
      {([[1.7, 0.6, -0.55, 0.09], [1.85, 0.62, -0.7, 0.12], [2.05, 0.6, -0.55, 0.08], [2.2, 0.61, -0.72, 0.1]] as const).map(([x, y, z, r]) => <Ball key={x} at={[x, y, z]} size={r} color={C.white} />)}
      <Rod at={[2.6, 0.72, -0.62]} r={0.025} h={0.4} color={C.gold} /><Rod at={[2.52, 0.9, -0.62]} turn={[0, 0, 1.57]} r={0.025} h={0.2} color={C.gold} />
      <Box at={[0.7, 0.36, -1]} size={[0.72, 0.72, 0.44]} color={C.brick} /><Box at={[0.7, 0.75, -0.98]} size={[0.8, 0.09, 0.52]} color={C.white} /><Rod at={[0.7, 1.32, -1.2]} turn={[1.57, 0, 0]} r={0.3} h={0.05} color={C.gold} /><Rod at={[0.7, 1.32, -1.17]} turn={[1.57, 0, 0]} r={0.25} h={0.04} color={C.glass} glow={0.3} />
      <Box at={[1.75, 0.015, 0.3]} size={[1.1, 0.03, 0.6]} r={0.01} color={C.mint} /><Plant at={[2.7, 0, 0.35]} />
      <Box at={[0.55, 0.06, 0.45]} size={[0.44, 0.12, 0.34]} r={0.05} color={C.rose} /><Box at={[0.55, 0.18, 0.45]} size={[0.42, 0.12, 0.32]} r={0.05} color={C.gold} /><Box at={[0.55, 0.3, 0.45]} size={[0.4, 0.12, 0.3]} r={0.05} color={C.leaf} />
    </group>
  );
}

/** A doll's house with its front off. The floor is at y = 0 and it opens towards +z. */
export function House() {
  return (
    <group>
      <Box at={[-0.55, -0.24, 0]} size={[8.1, 0.46, 3.4]} r={0.23} color={C.white} />
      <Box at={[0, 0, 0]} size={[6.1, 0.06, 2.6]} r={0.02} color={C.wood} />
      <Box at={[-1.5, 1.05, -1.28]} size={[3, 2.1, 0.1]} r={0.01} color={C.wall} /><Box at={[1.5, 1.05, -1.28]} size={[3, 2.1, 0.1]} r={0.01} color={C.mint} />
      <Box at={[-1.5, 3.2, -1.28]} size={[3, 2, 0.1]} r={0.01} color={C.rose} /><Box at={[1.5, 3.2, -1.28]} size={[3, 2, 0.1]} r={0.01} color={C.glass} />
      {/* The left wall leaves a gap for the front door. */}
      <Box at={[-3.05, 1.05, -0.88]} size={[0.12, 2.1, 0.84]} r={0.01} color={C.brick} /><Box at={[-3.05, 1.05, 0.96]} size={[0.12, 2.1, 0.68]} r={0.01} color={C.brick} /><Box at={[-3.05, 1.9, 0.1]} size={[0.12, 0.4, 1.1]} r={0.01} color={C.brick} />
      <Box at={[-3.05, 3.2, 0]} size={[0.12, 2, 2.6]} r={0.01} color={C.brick} /><Box at={[3.05, 2.1, 0]} size={[0.12, 4.2, 2.6]} r={0.01} color={C.brick} />
      <Box at={[0, 2.14, 0]} size={[6.2, 0.13, 2.62]} r={0.02} color={C.white} /><Box at={[0, 4.24, 0]} size={[6.2, 0.13, 2.62]} r={0.02} color={C.white} />
      <Box at={[0, 1.05, -0.5]} size={[0.1, 2.1, 1.5]} r={0.01} color={C.white} /><Box at={[0, 3.2, -0.5]} size={[0.1, 2, 1.5]} r={0.01} color={C.white} />
      <mesh castShadow receiveShadow position={[0, 4.3, -1.3]} material={paint(C.brick)}><extrudeGeometry args={[gable, { depth: 0.12, bevelEnabled: false }]} /></mesh>
      <Window at={[0, 4.78, -1.14]} w={0.5} h={0.5} />
      <Box at={[-1.68, 5.06, 0]} turn={[0, 0, 0.436]} size={[3.75, 0.2, 3]} r={0.09} color={C.plum} /><Box at={[1.68, 5.06, 0]} turn={[0, 0, -0.436]} size={[3.75, 0.2, 3]} r={0.09} color={C.plum} />
      <Box at={[1.8, 5.55, -0.5]} size={[0.5, 1, 0.5]} color={C.brick} /><Box at={[1.8, 6.05, -0.5]} size={[0.6, 0.12, 0.6]} color={C.white} />
      <Box at={[-0.6, 4.5, 0.2]} size={[0.6, 0.4, 0.5]} color={C.wood} /><Box at={[0.15, 4.45, 0]} size={[0.5, 0.3, 0.4]} color={C.gold} />
      {/* Porch */}
      <group position={[-3.06, 0, -0.42]} rotation={[0, 1.2, 0]}><Box at={[0, 0.84, 0.5]} size={[0.08, 1.62, 1]} r={0.03} color={C.leaf} /><Ball at={[-0.07, 0.8, 0.88]} size={0.045} color={C.gold} /><Box at={[-0.03, 1.3, 0.5]} size={[0.06, 0.36, 0.62]} color={C.gold} /></group>
      <Box at={[-3.62, 1.78, 0.1]} turn={[0, 0, 0.18]} size={[1.15, 0.1, 1.5]} color={C.plum} /><Rod at={[-4.12, 0.85, 0.74]} r={0.045} h={1.7} color={C.white} /><Rod at={[-4.12, 0.85, -0.52]} r={0.045} h={1.7} color={C.white} />
      <Box at={[-3.65, 0.02, 0.1]} size={[0.6, 0.04, 0.8]} color={C.gold} /><Plant at={[-3.5, 0, 1.2]} s={0.95} /><Plant at={[-3.45, 0, -0.95]} s={1.4} />
      <Pill at={[3.35, 0.25, 0.8]} r={0.24} h={0.1} color={C.leaf} /><Pill at={[3.35, 0.2, 0.25]} r={0.2} h={0.1} color={C.leaf} />
      <Living /><Kitchen /><Bedroom /><Bathroom />
    </group>
  );
}
