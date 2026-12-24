"use client";

import { useSyncExternalStore } from "react";

let able: boolean | undefined;
const listeners = new Set<() => void>();

/** For a device that turns out to be too slow, or loses its graphics. The page switches to the drawings. */
export function giveUp3D() {
  able = false;
  listeners.forEach((l) => l());
}
function check() {
  if (able === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
      able = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      able = false;
    }
  }
  const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return able && !saving && !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function watch(listener: () => void) {
  listeners.add(listener);
  const query = matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", listener);
  return () => { listeners.delete(listener); query.removeEventListener("change", listener); };
}

/** False when a device can't show 3D, is saving data, or asks for less motion. Those visitors get the drawings. */
export const use3D = () => useSyncExternalStore(watch, check, () => true);
