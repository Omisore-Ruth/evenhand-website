"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import type { CareItem, Cover } from "@/data/payers";
import { Mug } from "./House";
import { Ball, Box, C, Cone, Hand, Pill, Rod, type V3 } from "./kit";

export type Load = Record<CareItem, Cover>;

const order: CareItem[] = ["nursing", "therapy", "washing", "meals", "company"];

/** One object for each kind of care, sitting on y = 0. */
function Item({ kind }: { kind: CareItem }) {
  switch (kind) {
    case "nursing":
      return <><Box at={[0, 0.27, 0]} size={[0.78, 0.54, 0.42]} r={0.1} color={C.brick} /><Box at={[0, 0.29, 0.21]} size={[0.32, 0.1, 0.03]} r={0.01} color={C.white} /><Box at={[0, 0.29, 0.21]} size={[0.1, 0.32, 0.03]} r={0.01} color={C.white} /><mesh castShadow position={[0, 0.54, 0]}><torusGeometry args={[0.15, 0.035, 10, 20, Math.PI]} /><meshStandardMaterial color={C.plum} /></mesh></>;
    case "therapy":
      return <>{[-1, 1].map((s) => <group key={s}><Rod at={[s * 0.3, 0.42, 0.14]} r={0.032} h={0.84} color={C.gold} /><Rod at={[s * 0.3, 0.42, -0.16]} r={0.032} h={0.84} color={C.gold} /><Pill at={[s * 0.3, 0.86, 0]} turn={[Math.PI / 2, 0, 0]} r={0.05} h={0.28} color={C.plum} /><Ball at={[s * 0.3, 0.04, 0.14]} size={0.065} color={C.plum} /><Ball at={[s * 0.3, 0.04, -0.16]} size={0.065} color={C.plum} /></group>)}<Rod at={[0, 0.62, -0.16]} turn={[0, 0, Math.PI / 2]} r={0.03} h={0.6} color={C.gold} /><Rod at={[0, 0.38, -0.16]} turn={[0, 0, Math.PI / 2]} r={0.03} h={0.6} color={C.gold} /></>;
    case "washing":
      return <><Box at={[0, 0.09, 0]} size={[0.74, 0.18, 0.5]} r={0.08} color={C.mint} /><Box at={[0, 0.26, 0]} size={[0.7, 0.18, 0.48]} r={0.08} color={C.white} /><Box at={[0, 0.43, 0]} size={[0.66, 0.18, 0.46]} r={0.08} color={C.leaf} /><Ball at={[0.02, 0.6, 0]} size={[0.17, 0.12, 0.13]} color={C.gold} /><Ball at={[0.14, 0.73, 0]} size={0.09} color={C.gold} /><Cone at={[0.24, 0.72, 0]} turn={[0, 0, -1.57]} top={0.01} bottom={0.04} h={0.08} color={C.brick} /></>;
    case "meals":
      return <><Rod at={[0, 0.24, 0]} r={0.36} h={0.42} color={C.leaf} /><Rod at={[0, 0.47, 0]} r={0.39} h={0.05} color={C.plum} /><Ball at={[0, 0.49, 0]} size={[0.35, 0.12, 0.35]} color={C.leaf} /><Ball at={[0, 0.63, 0]} size={0.06} color={C.gold} /><Box at={[-0.42, 0.36, 0]} size={[0.16, 0.07, 0.16]} color={C.plum} /><Box at={[0.42, 0.36, 0]} size={[0.16, 0.07, 0.16]} color={C.plum} /></>;
    case "company":
      return <><Rod at={[0, 0.03, 0]} r={0.42} h={0.05} color={C.soft} /><Mug at={[-0.17, 0.05, 0.05]} s={2.5} color={C.gold} /><Mug at={[0.2, 0.05, -0.08]} s={2.5} color={C.brick} /></>;
  }
}

type Slot = { pos: V3 };
// Two in front, then up to three on the step behind.
const step = 0.5;
const slots: Slot[] = [{ pos: [-0.68, 0, 0.5] }, { pos: [0.68, 0, 0.5] }, { pos: [0, step, -0.55] }, { pos: [-1.18, step, -0.55] }, { pos: [1.18, step, -0.55] }];
const arm = 2.75;

function Scale({ load, labels }: { load: RefObject<Load>; labels: RefObject<HTMLDivElement | null> }) {
  const beam = useRef<THREE.Group>(null), hand = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const m = useRef({ tilt: 0, speed: 0, at: order.map(() => ({ from: new THREE.Vector3(), to: new THREE.Vector3(), t: 1, key: "" })) });
  const point = useRef(new THREE.Vector3());

  useFrame(({ camera, size, clock }, delta) => {
    const dt = Math.min(delta, 0.04), s = m.current, l = load.current;
    if (!beam.current) return;
    // "Sometimes" sits on the covered side, because some plans or programs do pay.
    const side = (k: CareItem) => (l[k] === "no" ? 1 : -1);
    const weight = order.reduce((sum, k) => sum + side(k) * (l[k] === "some" ? 0.6 : 1), 0);
    const goal = THREE.MathUtils.clamp(-weight * 0.038, -0.17, 0.17);
    s.speed += ((goal - s.tilt) * 42 - s.speed * 4.4) * dt;
    s.tilt += s.speed * dt;
    beam.current.rotation.z = s.tilt;

    const filled = { "-1": 0, "1": 0 } as Record<string, number>;
    order.forEach((k, i) => {
      const g = items.current[i], a = s.at[i];
      if (!g) return;
      const sd = side(k), slot = filled[sd]++, key = `${sd}.${slot}`;
      if (a.key !== key) {
        const [x, y, z] = slots[slot].pos;
        a.from.copy(a.key ? g.position : new THREE.Vector3(sd * arm + x, 6, z));
        a.to.set(sd * arm + x, y + 0.2, z);
        a.t = -i * 0.12;
        a.key = key;
      }
      const was = a.t;
      a.t = Math.min(1, a.t + dt * 1.35);
      const t = THREE.MathUtils.clamp(a.t, 0, 1), e = t * t * (3 - 2 * t);
      g.position.lerpVectors(a.from, a.to, e);
      g.position.y += Math.sin(t * Math.PI) * 1.5;
      g.rotation.y = (1 - e) * Math.PI * 2 + Math.sin(clock.elapsedTime * 0.7 + i) * 0.05;
      const squash = a.t > 0.86 && a.t < 1 ? 1 - Math.sin(((a.t - 0.86) / 0.14) * Math.PI) * 0.16 : 1;
      g.scale.set(2 - squash, squash, 2 - squash);
      if (was < 0.93 && a.t >= 0.93) s.speed -= sd * 0.3; // each landing jolts the scale

      const tag = labels.current?.children[i] as HTMLElement | undefined;
      if (tag) {
        if (slot < 2) point.current.set(0, -0.42, 0.62);
        else point.current.set(0, k === "therapy" ? 1.16 : 0.96, 0);
        point.current.applyMatrix4(g.matrixWorld).project(camera);
        tag.style.transform = `translate(-50%,-50%) translate(${((point.current.x + 1) / 2) * size.width}px,${((1 - point.current.y) / 2) * size.height}px)`;
        tag.style.opacity = a.t >= 0.9 ? "1" : "0";
      }
    });

    const half = Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360);
    const far = Math.max(10.4, 5 / half / (size.width / size.height));
    camera.position.set(0, far * 0.26, far);
    camera.lookAt(0, -0.02, 0);
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#ecd6cf", 2.2]} />
      <directionalLight position={[-5, 9, 7]} intensity={1.7} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={5} shadow-camera-bottom={-4} />
      <group ref={hand}><Hand from={-2.6} bend={1.3} tip={2.6} y={-2} rise={0.75} r={0.3} /><Cone at={[0, -1.03, 0]} top={0.12} bottom={0.55} h={1.75} color={C.plum} /><Ball at={[0, -0.12, 0]} size={0.24} color={C.brick} /></group>
      <group ref={beam}>
        <Box at={[0, 0, 0]} size={[8.6, 0.2, 0.5]} r={0.1} color={C.white} />
        <Box at={[-arm, 0.06, 0]} size={[3.7, 0.24, 2.3]} r={0.12} color={C.gold} /><Box at={[-arm, 0.42, -0.6]} size={[3.6, 0.52, 0.98]} r={0.1} color={C.gold} />
        <Box at={[arm, 0.06, 0]} size={[3.7, 0.24, 2.3]} r={0.12} color={C.lilac} /><Box at={[arm, 0.42, -0.6]} size={[3.6, 0.52, 0.98]} r={0.1} color={C.lilac} />
        {order.map((k, i) => <group key={k} ref={(g) => { items.current[i] = g; }} position={[0, 9, 0]}><Item kind={k} /></group>)}
      </group>
    </>
  );
}

export default function CareScale({ load, labels, active }: { load: RefObject<Load>; labels: RefObject<HTMLDivElement | null>; active: boolean }) {
  return (
    <Canvas flat shadows="percentage" dpr={[1, 1.75]} frameloop={active ? "always" : "never"} camera={{ fov: 30, near: 0.5, far: 80 }} gl={{ antialias: true, alpha: true }} aria-hidden="true">
      <Scale load={load} labels={labels} />
    </Canvas>
  );
}
