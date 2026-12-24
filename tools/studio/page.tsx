"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import * as THREE from "three";
import { Armchair, Curtains, Lamp, Mug, Plant, Stool, Table, Window } from "@/components/three/House";
import { Ball, Box, C, Cone, Rod, type V3 } from "@/components/three/kit";
import { Person, type Kind, type Mood } from "@/components/three/Person";

/** The studio where the pictures in public/art are taken. See tools/README.md. */
function P({ k, at = [0, 0, 0], turn = 0, sit, wave, m = "smile" }: { k: Kind; at?: V3; turn?: number; sit?: boolean; wave?: boolean; m?: Mood }) {
  const mood = useRef<Mood>(m), arm = useRef<THREE.Group>(null);
  useFrame(() => { if (arm.current) arm.current.rotation.z = 0.05; });
  return <group position={at} rotation={[0, turn, 0]}><Person kind={k} mood={mood} seated={sit} arm={wave ? arm : undefined} /></group>;
}
const Rug = ({ r = 1.35, color = C.white }: { r?: number; color?: string }) => <group scale={[1, 1, 0.72]}><Rod at={[0, -0.05, 0]} r={r} h={0.1} color={color} /></group>;
const Aid = ({ at }: { at: V3 }) => <group position={at} scale={0.5}><Box at={[0, 0.27, 0]} size={[0.78, 0.54, 0.42]} r={0.1} color={C.brick} /><Box at={[0, 0.29, 0.22]} size={[0.32, 0.1, 0.03]} r={0.01} color={C.white} /><Box at={[0, 0.29, 0.22]} size={[0.1, 0.32, 0.03]} r={0.01} color={C.white} /></group>;
const Paper = ({ at, turn = 0 }: { at: V3; turn?: number }) => <group position={at} rotation={[0, turn, 0]}><Box size={[0.2, 0.012, 0.27]} r={0.004} color={C.white} />{[-0.07, -0.02, 0.03, 0.08].map((z) => <Box key={z} at={[0, 0.008, z]} size={[0.13, 0.006, 0.014]} r={0.002} color={C.soft} />)}</group>;
const Clip = ({ at, turn }: { at: V3; turn: V3 }) => <group position={at} rotation={turn}><Box size={[0.24, 0.32, 0.03]} r={0.02} color={C.wood} /><Box at={[0, -0.01, 0.018]} size={[0.19, 0.25, 0.01]} r={0.004} color={C.white} /><Box at={[0, 0.15, 0.02]} size={[0.1, 0.04, 0.03]} color={C.gold} />{[0.05, 0, -0.05].map((y) => <Box key={y} at={[0, y, 0.026]} size={[0.13, 0.013, 0.006]} r={0.002} color={C.soft} />)}</group>;
const Bag = ({ at, color = C.gold, s = 1 }: { at: V3; color?: string; s?: number }) => <group position={at} scale={s}><Box at={[0, 0.17, 0]} size={[0.44, 0.32, 0.2]} r={0.06} color={color} /><mesh position={[0, 0.33, 0]}><torusGeometry args={[0.1, 0.022, 10, 20, Math.PI]} /><meshBasicMaterial color={C.plum} /></mesh></group>;
const Frame = ({ at, turn = 0 }: { at: V3; turn?: number }) => <group position={at} rotation={[0, turn, 0]} scale={0.8}>{[-1, 1].map((s) => <group key={s}><Rod at={[s * 0.3, 0.42, 0.14]} r={0.03} h={0.84} color={C.gold} /><Rod at={[s * 0.3, 0.42, -0.16]} r={0.03} h={0.84} color={C.gold} /><Box at={[s * 0.3, 0.86, 0]} size={[0.08, 0.08, 0.4]} r={0.04} color={C.plum} /></group>)}<Rod at={[0, 0.62, 0.14]} turn={[0, 0, Math.PI / 2]} r={0.03} h={0.6} color={C.gold} /><Rod at={[0, 0.36, 0.14]} turn={[0, 0, Math.PI / 2]} r={0.03} h={0.6} color={C.gold} /></group>;
const Desk = () => <group position={[0, 0, 0.42]}><Box at={[0, 0.5, 0]} size={[1.5, 0.07, 0.62]} color={C.white} /><Box at={[-0.62, 0.24, 0]} size={[0.1, 0.46, 0.5]} color={C.soft} /><Box at={[0.62, 0.24, 0]} size={[0.1, 0.46, 0.5]} color={C.soft} /><Mug at={[-0.52, 0.54, 0.1]} s={1.3} /><Box at={[0.45, 0.62, 0]} turn={[0, -0.35, 0]} size={[0.24, 0.16, 0.2]} r={0.04} color={C.plum} /><Box at={[0.45, 0.72, 0]} turn={[0, -0.35, 0]} size={[0.32, 0.07, 0.1]} r={0.03} color={C.brick} /><Paper at={[-0.1, 0.545, 0.08]} turn={0.2} /><Box at={[0.12, 0.545, 0.14]} size={[0.02, 0.02, 0.16]} color={C.gold} /></group>;
const Home = ({ at, wall, roof, s = 1 }: { at: V3; wall: string; roof: string; s?: number }) => <group position={at} scale={s}><Box at={[0, 0.17, 0]} size={[0.42, 0.34, 0.36]} r={0.02} color={wall} /><Box at={[-0.13, 0.42, 0]} turn={[0, 0, 0.65]} size={[0.36, 0.06, 0.46]} r={0.02} color={roof} /><Box at={[0.13, 0.42, 0]} turn={[0, 0, -0.65]} size={[0.36, 0.06, 0.46]} r={0.02} color={roof} /><Box at={[0.06, 0.1, 0.18]} size={[0.1, 0.2, 0.02]} r={0.01} color={C.plum} /><Box at={[-0.1, 0.18, 0.18]} size={[0.1, 0.1, 0.02]} r={0.01} color={C.glass} /></group>;
const Pin = ({ at, color = C.brick }: { at: V3; color?: string }) => <group position={at}><Cone at={[0, 0.16, 0]} top={0.13} bottom={0.005} h={0.32} color={color} /><Ball at={[0, 0.38, 0]} size={0.18} color={color} /><Ball at={[0, 0.39, 0.12]} size={0.08} color={C.white} /></group>;
const Tree = ({ at, s = 1 }: { at: V3; s?: number }) => <group position={at} scale={s}><Rod at={[0, 0.1, 0]} r={0.03} h={0.2} color={C.wood} /><Ball at={[0, 0.3, 0]} size={[0.14, 0.18, 0.14]} color={C.leaf} /></group>;
const Set = ({ wall, floor, children }: { wall: string; floor: string; children: ReactNode }) => <group><Box at={[0, 1.4, -1.05]} size={[5.4, 4, 0.1]} r={0.01} color={wall} /><Box at={[0, -0.05, 0.6]} size={[5.4, 0.1, 3.4]} r={0.01} color={floor} />{children}</group>;

type Shot = { z: number; y: number; x?: number; up?: number; dim?: boolean; scene: ReactNode };
const shots: Record<string, Shot> = {
  team: { z: 7.32, y: 0.72, scene: <><Rug r={1.3} /><P k="daniel" at={[-0.66, 0, -0.1]} turn={0.22} /><P k="renee" at={[0, 0, 0.18]} m="happy" /><P k="marisol" at={[0.66, 0, -0.1]} turn={-0.12} wave m="happy" /></> },
  services: { z: 6.72, y: 0.7, scene: <><Rug r={1.1} /><P k="mom" at={[-0.34, 0, 0]} turn={0.2} m="happy" /><P k="caregiver" at={[0.36, 0, 0]} turn={-0.12} wave m="happy" /></> },
  hospital: { z: 7.08, y: 0.72, scene: <><Rug r={1.2} /><Bag at={[-0.88, 0, 0.2]} color={C.brick} /><P k="mom" at={[-0.28, 0, 0.05]} turn={0.25} /><P k="caregiver" at={[0.36, 0, 0]} turn={-0.45} m="happy" /><Plant at={[0.98, 0, -0.1]} s={1.3} /></> },
  nursing: { z: 7.08, y: 0.72, scene: <><Rug r={1.3} /><Armchair at={[-0.5, 0, -0.2]} turn={[0, 0.4, 0]} /><P k="mom" at={[-0.47, 0.06, -0.12]} turn={0.4} sit /><Table at={[0.24, 0, 0.42]} r={0.27} h={0.4} /><Aid at={[0.24, 0.43, 0.42]} /><P k="daniel" at={[0.72, 0, -0.1]} turn={-0.6} /></> },
  therapy: { z: 6.72, y: 0.7, scene: <><Rug r={1.15} /><P k="mom" at={[-0.25, 0, -0.1]} turn={0.15} /><Frame at={[-0.2, 0, 0.28]} turn={0.15} /><P k="daniel" at={[0.5, 0, -0.1]} turn={-0.45} m="happy" /></> },
  personal: { z: 7.08, y: 0.75, scene: <><Rug r={1.3} /><Box at={[-0.92, 0.62, -0.25]} turn={[0, 0.3, 0]} size={[0.6, 1.24, 0.36]} r={0.05} color={C.leaf} /><Ball at={[-0.8, 0.62, -0.02]} size={0.03} color={C.gold} /><P k="mom" at={[-0.2, 0, 0.12]} turn={0.3} /><P k="caregiver" at={[0.46, 0, 0.05]} turn={-0.5} /><Box at={[1, 0.06, 0.1]} size={[0.42, 0.12, 0.34]} r={0.05} color={C.brick} /><Box at={[1, 0.18, 0.1]} size={[0.4, 0.12, 0.32]} r={0.05} color={C.cream} /><Box at={[1, 0.3, 0.1]} size={[0.38, 0.12, 0.3]} r={0.05} color={C.leaf} /></> },
  companion: { z: 7.08, y: 0.68, scene: <><Rug r={1.3} color={C.lilac} /><Table at={[0, 0, 0.2]} r={0.42} h={0.46} />{[-0.16, 0, 0.16].map((x, i) => <Box key={x} at={[x, 0.5, 0.3]} turn={[0, -x * 2, 0]} size={[0.12, 0.012, 0.17]} r={0.004} color={i === 1 ? C.brick : C.gold} />)}<Stool at={[-0.62, 0, 0.1]} /><Stool at={[0.62, 0, 0.1]} /><P k="caregiver" at={[-0.62, 0.03, 0.1]} turn={0.85} sit m="happy" /><P k="mom" at={[0.62, 0.03, 0.1]} turn={-0.85} sit m="happy" /></> },
  respite: { z: 7.08, y: 0.75, scene: <><Rug r={1.3} color={C.lilac} /><Lamp at={[-1.02, 0, -0.25]} h={1.3} /><Armchair at={[-0.36, 0, -0.15]} turn={[0, 0.3, 0]} /><P k="mom" at={[-0.34, 0.06, -0.06]} turn={0.3} sit m="happy" /><P k="caregiver" at={[0.58, 0, 0.05]} turn={-0.1} wave m="happy" /></> },
  call: { z: 6.36, y: 0.72, scene: <><Rug r={1.15} /><P k="marisol" at={[0, 0.03, 0]} sit m="happy" /><Desk /><Plant at={[-1, 0, 0]} s={1.3} /></> },
  plan: { z: 7.08, y: 0.68, scene: <><Rug r={1.3} /><Table at={[0, 0, 0.2]} r={0.46} h={0.46} /><Paper at={[-0.1, 0.5, 0.3]} turn={0.3} /><Paper at={[0.16, 0.5, 0.24]} turn={-0.2} /><Mug at={[0, 0.49, 0.02]} s={1.2} /><Stool at={[-0.64, 0, 0.1]} /><Stool at={[0.64, 0, 0.1]} /><P k="mom" at={[-0.64, 0.03, 0.1]} turn={0.8} sit /><P k="daniel" at={[0.64, 0.03, 0.1]} turn={-0.8} sit /></> },
  pay: { z: 7.08, y: 0.68, scene: <><Rug r={1.3} /><Table at={[0, 0, 0.2]} r={0.46} h={0.46} /><Paper at={[-0.14, 0.5, 0.26]} turn={0.3} />{[0, 1, 2, 3].map((i) => <Rod key={i} at={[0.14, 0.51 + i * 0.035, 0.3]} r={0.065} h={0.03} color={C.gold} />)}{[0, 1].map((i) => <Rod key={i} at={[0.28, 0.51 + i * 0.035, 0.2]} r={0.065} h={0.03} color={C.gold} />)}<Stool at={[-0.64, 0, 0.1]} /><Stool at={[0.64, 0, 0.1]} /><P k="mom" at={[-0.64, 0.03, 0.1]} turn={0.8} sit /><P k="renee" at={[0.64, 0.03, 0.1]} turn={-0.8} sit m="happy" /></> },
  careers: { z: 6.84, y: 0.75, scene: <><Rug r={1.15} /><P k="caregiver" at={[-0.1, 0, 0.05]} turn={0.05} wave m="happy" /><Bag at={[-0.68, 0, 0.2]} /><Home at={[0.78, 0, -0.35]} wall={C.rose} roof={C.brick} s={1.9} /><Tree at={[-0.85, 0, -0.35]} s={2.4} /></> },
  refer: { z: 6.48, y: 0.74, scene: <><Rug r={1.05} /><P k="daniel" at={[-0.1, 0, 0]} turn={0.1} m="happy" /><Clip at={[-0.02, 0.55, 0.26]} turn={[-0.25, 0.1, 0.06]} /><group position={[0.62, 0, 0.1]} scale={1.5}><Aid at={[0, 0, 0]} /></group><Plant at={[-0.76, 0, -0.1]} s={1.4} /></> },
  town: { z: 6.72, y: 0.34, up: 1.5, scene: <><group scale={[1, 1, 0.8]}><Rod at={[0, -0.05, 0]} r={1.4} h={0.1} color={C.mint} /></group><Box at={[0, 0.005, 0.25]} turn={[0, 0.18, 0]} size={[2.6, 0.02, 0.2]} r={0.01} color={C.white} /><Box at={[0.15, 0.006, -0.1]} turn={[0, 1.4, 0]} size={[1.9, 0.02, 0.17]} r={0.01} color={C.white} /><Home at={[-0.85, 0, -0.1]} wall={C.rose} roof={C.brick} s={1.15} /><Home at={[-0.3, 0, -0.55]} wall={C.cream} roof={C.plum} s={1.1} /><Home at={[0.68, 0, -0.4]} wall={C.gold} roof={C.brick} s={1.2} /><Home at={[0.75, 0, 0.62]} wall={C.lilac} roof={C.plum} s={1.05} /><Home at={[-0.45, 0, 0.72]} wall={C.white} roof={C.leaf} s={1.05} /><Pin at={[-0.85, 0.66, -0.1]} /><Pin at={[0.68, 0.68, -0.4]} color={C.plum} /><Pin at={[-0.45, 0.6, 0.72]} color={C.gold} /><Pin at={[0.75, 0.6, 0.62]} /><Tree at={[-1.12, 0, 0.35]} /><Tree at={[0.28, 0, 0.62]} s={1.1} /><Tree at={[1.14, 0, 0.05]} s={1.1} /><Tree at={[0.15, 0, -0.85]} s={1.2} /></> },
  "story-1": { z: 7.1, y: 1.12, scene: <Set wall="#bcd9d3" floor="#dfe9e6"><Window at={[-1.05, 1.35, -0.96]} /><Box at={[-0.62, 0.3, -0.15]} size={[1.7, 0.2, 0.86]} r={0.06} color={C.white} /><Box at={[-0.4, 0.42, -0.15]} size={[1.25, 0.14, 0.9]} r={0.06} color={C.glass} /><Box at={[-1.5, 0.55, -0.15]} size={[0.09, 0.8, 0.9]} color={C.soft} />{[-1.35, 0.1].map((x) => <Rod key={x} at={[x, 0.1, 0.2]} r={0.04} h={0.2} color={C.soft} />)}<P k="mom" at={[-0.75, 0.12, -0.12]} turn={0.5} sit m="worried" /><Bag at={[0.02, 0, 0.6]} color={C.brick} /><P k="renee" at={[0.92, 0, 0.1]} turn={-0.55} m="worried" /><Clip at={[0.77, 0.56, 0.32]} turn={[-0.25, -0.55, 0]} /></Set> },
  "story-2": { z: 7.1, y: 1.12, dim: true, scene: <Set wall="#6d6488" floor="#574a6b"><Window at={[-1, 1.35, -0.96]} /><Curtains at={[-1, 1.95, -0.86]} color="#7b4a5c" /><Armchair at={[0.35, 0, -0.1]} turn={[0, -0.25, 0]} /><P k="mom" at={[0.33, 0.06, 0]} turn={-0.25} sit m="worried" /><Bag at={[-0.62, 0, 0.45]} color={C.brick} /><Lamp at={[1.4, 0, -0.45]} h={1.3} /><Plant at={[-1.55, 0, -0.4]} s={1.1} /></Set> },
  "story-3": { z: 7.1, y: 1.12, scene: <Set wall="#fbe3b0" floor={C.wood}><Window at={[0, 1.4, -0.96]} w={1.1} /><Curtains at={[0, 2, -0.86]} w={1.1} /><Table at={[0, 0, 0.2]} r={0.46} h={0.46} /><Mug at={[-0.14, 0.49, 0.32]} s={1.3} /><Mug at={[0.16, 0.49, 0.2]} s={1.3} color={C.gold} /><Stool at={[-0.66, 0, 0.1]} /><Stool at={[0.66, 0, 0.1]} /><P k="mom" at={[-0.66, 0.03, 0.1]} turn={0.7} sit m="happy" /><P k="renee" at={[0.66, 0.03, 0.1]} turn={-0.7} sit m="happy" /><Plant at={[1.5, 0, -0.4]} s={1.4} /><Lamp at={[-1.5, 0, -0.4]} h={1.3} /></Set> },
};
for (const k of ["renee", "daniel", "marisol"] as const) {
  shots[k] = { z: 3.3, y: 1.06, scene: <P k={k} turn={0.12} /> };
  shots[`${k}-hi`] = { z: 3.3, y: 1.06, scene: <P k={k} turn={0.12} wave m="happy" /> };
}

export default function Studio() {
  const query = useSyncExternalStore(() => () => {}, () => location.search, () => "");
  const shot = shots[new URLSearchParams(query).get("shot") ?? ""];
  if (!shot) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 99 }}>
      <style>{"html,body{background:transparent!important}body>:not(main):not(script){display:none!important}"}</style>
      <Canvas flat shadows dpr={1} gl={{ alpha: true, preserveDrawingBuffer: true }} camera={{ fov: 20, position: [0, shot.y + (shot.up ?? 0.42), shot.z] }} onCreated={({ camera }) => camera.lookAt(0, shot.y, 0)}>
        <hemisphereLight args={["#ffffff", "#f6e0d8", shot.dim ? 1.3 : 1.95]} />
        <directionalLight position={[1, 2, 12]} intensity={shot.dim ? 0.25 : 0.5} />
        <directionalLight position={[-4, 6, 6]} color={shot.dim ? "#b9c4ff" : "#ffffff"} intensity={shot.dim ? 1.1 : 1.75} castShadow shadow-mapSize={[2048, 2048]} shadow-normalBias={0.03} shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3} />
        {shot.scene}
      </Canvas>
    </div>
  );
}
