"use client";

import type { CSSProperties } from "react";
import { Mark } from "@/components/Mark";
import type { CareStep } from "@/data/steps";
import { useSeen } from "./useSeen";

const tilts = [-20, -13, -6, 0];

function Step({ step, tilt }: { step: CareStep; tilt: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>();
  return (
    <li ref={ref} className={seen ? "go" : undefined}>
      <Mark box="6 16 84 56" style={{ "--e": `${tilt}deg` } as CSSProperties} />
      <div><h3>{step.title}</h3><p>{step.short}</p></div>
    </li>
  );
}

/** Each step brings the mark closer to level. */
export function LevelSteps({ steps }: { steps: CareStep[] }) {
  return <ol className="st4">{steps.map((s, i) => <Step key={s.title} step={s} tilt={tilts[i] ?? 0} />)}</ol>;
}
