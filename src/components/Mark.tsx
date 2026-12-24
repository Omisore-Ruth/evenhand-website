import type { CSSProperties } from "react";

/** The Evenhand symbol. `tilt` tips the top line, in degrees. */
export function Mark({ tilt, className = "", box = "6 22 84 50", style }: { tilt?: number; className?: string; box?: string; style?: CSSProperties }) {
  return (
    <svg viewBox={box} aria-hidden="true" className={`mk ${className}`} style={{ ...style, ...(tilt === undefined ? {} : { "--a": `${tilt}deg` }) } as CSSProperties}>
      <path className="t" d="M20 34H56" />
      <path className="h" d="M16 62H54C70 62 80 52 80 34" />
    </svg>
  );
}
