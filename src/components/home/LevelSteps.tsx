"use client";

import { StepIcon } from "@/components/art/StepIcons";
import type { CareStep } from "@/data/steps";
import { useSeen } from "./useSeen";

function Step({ step, index }: { step: CareStep; index: number }) {
  const [ref, seen] = useSeen<HTMLLIElement>();
  return (
    <li ref={ref} className={seen ? "go" : undefined}>
      <StepIcon index={index} />
      <div><h3>{step.title}</h3><p>{step.short}</p></div>
    </li>
  );
}

/** Each drawing arrives tipped and comes level when it scrolls into view. */
export function LevelSteps({ steps }: { steps: CareStep[] }) {
  return <ol className="st4">{steps.map((s, i) => <Step key={s.title} step={s} index={i} />)}</ol>;
}
