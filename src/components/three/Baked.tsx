"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ink } from "./kit";

/**
 * Welds everything inside into one shape per color. Hundreds of small pieces become a couple of dozen,
 * which is what keeps phones smooth. Only for parts that never move on their own.
 */
export function Baked({ children }: { children: ReactNode }) {
  const pieces = useRef<THREE.Group>(null), welded = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    const from = pieces.current, to = welded.current;
    if (!from || !to) return;
    from.visible = true;
    from.updateWorldMatrix(true, true);
    const home = from.matrixWorld.clone().invert(), place = new THREE.Matrix4();
    const groups = new Map<THREE.Material, THREE.BufferGeometry[]>();
    from.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || Array.isArray(o.material)) return;
      const source = o.geometry as THREE.BufferGeometry, g = new THREE.BufferGeometry();
      g.setAttribute("position", source.attributes.position.clone());
      g.setAttribute("normal", source.attributes.normal.clone());
      g.setIndex(source.index ? source.index.clone() : [...Array(source.attributes.position.count).keys()]);
      g.applyMatrix4(place.multiplyMatrices(home, o.matrixWorld));
      groups.set(o.material, [...(groups.get(o.material) ?? []), g]);
    });
    const made: THREE.Mesh[] = [];
    for (const [material, parts] of groups) {
      const mesh = new THREE.Mesh(mergeGeometries(parts), material);
      mesh.castShadow = mesh.receiveShadow = material !== ink;
      to.add(mesh);
      made.push(mesh);
    }
    from.visible = false;
    return () => made.forEach((m) => { to.remove(m); m.geometry.dispose(); });
  }, []);

  return <><group ref={pieces}>{children}</group><group ref={welded} /></>;
}
