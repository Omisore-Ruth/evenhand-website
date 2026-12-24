"use client";

import { Canvas, useFrame, type RootState } from "@react-three/fiber";
import { useRef, type RefObject, useState } from "react";
import * as THREE from "three";
import { Baked } from "./Baked";
import { House } from "./House";
import { Hand, type V3 } from "./kit";
import { Person, type Mood } from "./Person";

/** The page writes to this and the scene reads it every frame, so scrolling never re-renders React. */
export type Drive = { progress: number; spin: number; nudge: number; x: number; y: number };

type Stop = { sky: string; from: V3; look: V3; turn: number; sun: V3; carer: Spot; mom: Spot };
type Spot = { at: V3; turn: number; seated?: boolean };

const chair: Spot = { at: [-0.78, 0.04, -0.38], turn: -0.45, seated: true };
const porch: Spot = { at: [-3.58, 0.05, 0.3], turn: 0.05 };

/** One stop for each panel in Journey.tsx, in order. */
const stops: Stop[] = [
  { sky: "#f5b942", from: [0, 4.2, 23], look: [-0.1, 2.05, 0], turn: 0.42, sun: [-6, 9, 9], carer: porch, mom: chair },
  { sky: "#f7c9a8", from: [-5.4, 1.9, 7.6], look: [-3.1, 1, 0.1], turn: 0, sun: [-9, 5, 6], carer: porch, mom: chair },
  { sky: "#f9dcae", from: [-0.9, 3.9, 7.2], look: [-1.4, 3.12, -0.2], turn: 0, sun: [-6, 8, 8], carer: { at: [-0.85, 2.23, 0.42], turn: -0.6 }, mom: { at: [-1.42, 2.23, 0.3], turn: 0.45 } },
  { sky: "#cfe6ea", from: [2.9, 1.9, 6.7], look: [1.5, 0.92, -0.1], turn: 0, sun: [-2, 9, 9], carer: { at: [2.45, 0.03, -0.2], turn: -0.75 }, mom: { at: [0.84, 0.03, 0.35], turn: 0.95, seated: true } },
  { sky: "#b9deea", from: [-2.6, 1.8, 6.7], look: [-1.55, 0.9, -0.1], turn: 0, sun: [3, 9, 9], carer: { at: [-2.2, 0.03, 0.35], turn: 1, seated: true }, mom: { at: [-1.02, 0.03, 0.5], turn: -0.95, seated: true } },
  { sky: "#a9d5e8", from: [-3, 5, 24], look: [-0.1, 2.1, 0], turn: 0.3, sun: [6, 10, 9], carer: porch, mom: chair },
];

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const a = new THREE.Vector3(), b = new THREE.Vector3(), look = new THREE.Vector3(), sky = new THREE.Color(), sky2 = new THREE.Color();

/** Shrinks away and grows back at the next spot, so nobody walks through a wall. */
function Mover({ kind, live }: { kind: "carer" | "mom"; live: RefObject<{ stop: number }> }) {
  const group = useRef<THREE.Group>(null), sit = useRef<THREE.Group>(null), stand = useRef<THREE.Group>(null), arm = useRef<THREE.Group>(null), hello = useRef<THREE.Group>(null);
  const mood = useRef<Mood>("smile");
  const now = useRef({ stop: 0, size: 1 });
  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g || !sit.current || !stand.current) return;
    const s = now.current;
    const same = stops[s.stop][kind] === stops[live.current.stop][kind];
    if (same) s.stop = live.current.stop;
    s.size = clamp(s.size + (same ? 1 : -1) * Math.min(dt, 0.05) * 5, 0, 1);
    if (s.size === 0) s.stop = live.current.stop;
    const spot = stops[s.stop][kind];
    g.position.set(...spot.at);
    g.rotation.y = spot.turn;
    g.scale.setScalar(Math.max(0.001, ease(s.size)));
    sit.current.visible = !!spot.seated;
    const waving = !!hello.current && spot === porch;
    stand.current.visible = !spot.seated && !waving;
    if (hello.current) hello.current.visible = waving;
    if (arm.current) arm.current.rotation.z = Math.sin(clock.elapsedTime * 7) * 0.22 + 0.12;
    // Laughing over the card game, and when she says hello or goodbye.
    mood.current = kind === "carer" ? (spot === porch ? "happy" : "smile") : s.stop === 4 ? "happy" : "smile";
  });
  const who = kind === "carer" ? "caregiver" : "mom";
  return (
    <group ref={group}>
      <group ref={sit}><Person kind={who} seated mood={mood} /></group>
      {kind === "carer" ? <><group ref={stand}><Person kind={who} mood={mood} /></group><group ref={hello}><Person kind={who} mood={mood} arm={arm} /></group></> : <group ref={stand}><Person kind={who} mood={mood} /></group>}
    </group>
  );
}

function World({ drive, onReady, onHeavy, onSlow }: { drive: RefObject<Drive>; onReady: () => void; onHeavy: () => void; onSlow: () => void }) {
  const table = useRef<THREE.Group>(null), hand = useRef<THREE.Group>(null), sun = useRef<THREE.DirectionalLight>(null);
  const live = useRef({ stop: 0 });
  const s = useRef({ p: -1, tilt: -0.2, speed: 0, spin: 0, nudge: 0, frames: 0, time: 0, count: 0, slow: 0, lastStop: 0, moving: 0 });

  useFrame((state: RootState, delta) => {
    const d = drive.current, m = s.current, dt = Math.min(delta, 0.05), { camera, scene, size } = state;
    if (m.p < 0) m.p = d.progress;
    m.p += (d.progress - m.p) * (1 - Math.exp(-dt * 5));
    const i = clamp(Math.floor(m.p), 0, stops.length - 2), t = ease(clamp((m.p - i - 0.18) / 0.64, 0, 1));
    const A = stops[i], B = stops[i + 1];
    live.current.stop = t < 0.5 ? i : i + 1;
    // Far away at both ends, inside in between.
    const out = i === 0 ? 1 - t : i === stops.length - 2 ? t : 0;
    const tall = size.width / size.height;
    const back = 1 + (Math.max(1, 1.5 / tall) - 1) * (0.42 + out * 0.22);

    look.set(...A.look).lerp(b.set(...B.look), t);
    a.set(...A.from).lerp(b.set(...B.from), t).sub(look).multiplyScalar(back).add(look);
    a.x += d.x * (0.25 + out * 0.9);
    a.y += -d.y * (0.12 + out * 0.5);
    camera.position.copy(a);
    camera.lookAt(look);
    // Slides the picture aside to leave room for the words.
    if (camera instanceof THREE.PerspectiveCamera) {
      const wide = size.width > 860;
      const ox = wide ? (i === 0 ? -0.23 + t * 0.05 : -0.18) : 0, oy = wide ? 0 : i === 0 ? -0.17 + t * 0.31 : 0.14;
      camera.setViewOffset(size.width, size.height, ox * size.width, oy * size.height, size.width, size.height);
    }

    scene.background = sky.set(A.sky).lerp(sky2.set(B.sky), t);
    if (sun.current) sun.current.position.set(...A.sun).lerp(b.set(...B.sun), t);

    // The spring: tipped by a nudge, brought back level by the hand.
    if (d.nudge !== m.nudge) { m.nudge = d.nudge; m.speed += (d.nudge % 2 ? 1 : -1) * 1.15; }
    if (m.frames > 6) { m.speed += (-30 * m.tilt - 3.6 * m.speed) * dt; m.tilt += m.speed * dt; }
    m.spin += (d.spin - m.spin) * (1 - Math.exp(-dt * 8));
    const turn = THREE.MathUtils.lerp(A.turn, B.turn, t) + m.spin * out + d.x * 0.12 * out;
    if (table.current && hand.current) {
      table.current.rotation.set(0, turn, m.tilt * out, "YXZ");
      table.current.position.y = Math.abs(m.tilt) * 1.3 * out;
      hand.current.rotation.y = turn;
    }
    if (++m.frames === 3) onReady();

    // Shadows are the costliest part, so they're only redrawn while something is really moving.
    if (live.current.stop !== m.lastStop) { m.lastStop = live.current.stop; m.moving = 40; }
    if (Math.abs(d.progress - m.p) > 0.001 || Math.abs(m.speed) > 0.01) m.moving = Math.max(m.moving, 4);
    state.gl.shadowMap.autoUpdate = false;
    if (m.moving > 0 || m.frames < 10 || m.frames % 8 === 0) state.gl.shadowMap.needsUpdate = true;
    m.moving--;

    // Checks the pace every second and a half. Two slow checks in a row means the device really is struggling,
    // not just busy loading. 30 frames a second is fine: that's what phones do in low power mode.
    if (m.frames > 8) { m.time += Math.min(delta, 0.5); m.count++; }
    if (m.time > 1.5) {
      const pace = m.count / m.time;
      m.slow = pace < 26 ? m.slow + 1 : 0;
      if (m.slow === 2) {
        m.slow = 0;
        if (pace < 9 && m.p < 0.3) onSlow();
        else onHeavy();
      }
      m.time = m.count = 0;
    }
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#f6e0d8", 1.95]} />
      <directionalLight position={[1, 2, 12]} intensity={0.5} />
      <directionalLight ref={sun} intensity={1.75} castShadow shadow-mapSize={[1536, 1536]} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-6} shadow-camera-far={32} />
      <group ref={hand}><Hand from={-4.3} bend={2.1} tip={5} y={-1.35} rise={2.7} r={0.5} /></group>
      <group ref={table}><Baked><House /></Baked><Mover kind="carer" live={live} /><Mover kind="mom" live={live} /></group>
    </>
  );
}

export default function HouseWorld({ drive, active, onReady, onSlow }: { drive: RefObject<Drive>; active: boolean; onReady: () => void; onSlow: () => void }) {
  const [sharpest, setSharpest] = useState(1.75);
  return (
    <Canvas flat shadows="percentage" dpr={[1, sharpest]} frameloop={active ? "always" : "never"} camera={{ fov: 27, near: 0.5, far: 90 }} gl={{ antialias: true, powerPreference: "high-performance" }} onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => { if (gl.domElement.isConnected) onSlow(); })} aria-hidden="true">
      <World drive={drive} onReady={onReady} onHeavy={() => setSharpest((n) => Math.max(1, n * 0.75))} onSlow={onSlow} />
    </Canvas>
  );
}
