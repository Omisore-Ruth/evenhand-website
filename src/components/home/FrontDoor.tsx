"use client";

import { useState } from "react";
import { DoorPanel, Doorway } from "@/components/art/DoorArt";
import { useSeen } from "./useSeen";

/** Opens by itself when it comes into view. After that it's the visitor's door to open and close. */
export function FrontDoor() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? seen;
  return (
    <div ref={ref} className={`dw${open ? " op1" : ""}`}>
      <Doorway />
      <button type="button" aria-expanded={open} aria-label="Front door" onClick={() => setChoice(!open)}><DoorPanel /></button>
    </div>
  );
}
