"use client";

import { useSyncExternalStore } from "react";

let able: boolean | undefined;
function check() {
  if (able === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      able = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      able = false;
    }
  }
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return able && !saving && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function watch(change: () => void) {
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

/** False when a device can't show 3D, is saving data, or asks for less motion. Those visitors get the drawings. */
export const use3D = () => useSyncExternalStore(watch, check, () => true);
