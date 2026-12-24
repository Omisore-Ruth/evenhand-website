"use client";

import { useState, type CSSProperties } from "react";
import { RoomScene, skies } from "@/components/art/RoomScene";
import { WhoName } from "./who";

export const moments = [
  { time: "8:00", title: "Hello first", text: "Keys down, coat on the hook. Your caregiver asks how the night went before doing anything else." },
  { time: "8:20", title: "Washed and dressed", text: "In the order they like it, with the door closed and the towel warm. They pick the sweater." },
  { time: "9:00", title: "Breakfast, and the pill box", text: "Eggs, tea, and a reminder about the medicine that’s already set out." },
  { time: "9:30", title: "One hand of cards", text: "Or the garden, or the crossword. This is often the part people look forward to." },
  { time: "10:00", title: "Ready for the day", text: "Walker in reach, phone charged, and a note so the family knows how it went." },
];

export function MorningVisit() {
  const [step, setStep] = useState(0);
  const now = moments[step];
  return (
    <section className="visit" style={{ "--sky": skies[step] } as CSSProperties}>
      <div className="w">
        <div className="vh"><h2>A morning with <WhoName /></h2><p>Every plan is different. Drag through one ordinary visit.</p></div>
        <div className="vs">
          <RoomScene step={step} />
          <div className="vt">
            <time>{now.time}</time>
            <h3>{now.title}</h3>
            <p className="vp" aria-live="polite">{now.text}</p>
            <label htmlFor="visit-time">Move through the visit</label>
            <input id="visit-time" type="range" min={0} max={moments.length - 1} step={1} value={step} aria-valuetext={`${now.time}, ${now.title}`} onChange={(e) => setStep(Number(e.target.value))} />
            <div className="hr" aria-hidden="true"><span>8:00</span><span>10:00</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
