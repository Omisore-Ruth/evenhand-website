"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { handPath, tableBox, tableObjects } from "@/components/art/TableScene";

const help = [
  { title: "A steady walk to bed", text: "Physical therapy for balance, stairs and getting around safely." },
  { title: "Time off for the one who does it all", text: "Respite care for an afternoon, a weekend or a week." },
  { title: "Somebody to have tea with", text: "Companion care: talk, meals, errands and rides." },
  { title: "Medicine on track", text: "Skilled nursing at home, on a doctor’s order." },
];

/** A small spring. The table tips, the hand brings it level, and everything on it slides a little. */
function useBalance() {
  const table = useRef<SVGGElement>(null);
  const spring = useRef({ angle: 0, speed: 0, frame: 0 });

  function tip(angle: number, wait: number) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = spring.current;
    const paint = () => {
      const g = table.current;
      if (!g) return;
      g.setAttribute("transform", `rotate(${s.angle.toFixed(2)} 295 380)`);
      g.querySelectorAll(".ob").forEach((o, i) => o.setAttribute("transform", `translate(${(s.angle * (1.1 + i * 0.18)).toFixed(1)} 0)`));
    };
    cancelAnimationFrame(s.frame);
    s.angle = angle;
    s.speed = 0;
    paint();
    let last = performance.now();
    const release = last + wait;
    const step = (now: number) => {
      const dt = Math.min(0.03, Math.max(0, now - last) / 1000);
      last = now;
      if (now > release) {
        s.speed += (-46 * s.angle - 5.2 * s.speed) * dt;
        s.angle += s.speed * dt;
        if (Math.abs(s.angle) < 0.04 && Math.abs(s.speed) < 0.1) {
          s.angle = 0;
          paint();
          return;
        }
        paint();
      }
      s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  }

  useEffect(() => {
    const s = spring.current;
    // Waits for the opening screen to leave, if this visit shows one.
    const opening = document.documentElement.classList.contains("pl") && performance.now() < 2500;
    tip(opening ? -13 : -9, opening ? 1500 : 400);
    return () => cancelAnimationFrame(s.frame);
  }, []);

  return { table, tip };
}

export function Hero({ region }: { region: string }) {
  const { table, tip } = useBalance();
  const [picked, setPicked] = useState<number | null>(null);
  const [tips, setTips] = useState(0);
  return (
    <section className="hero">
      <div className="w">
        <div>
          <h1>When home gets hard to balance, lean on us</h1>
          <p>Nurses, therapists and caregivers for older adults across {region}, in the home they already love.</p>
          <div className="bs">
            <Button asChild className="b"><a href="#find">Find the right care</a></Button>
            <Button asChild variant="outline" className="b"><Link href="/contact">Ask for a call</Link></Button>
          </div>
        </div>
        <div>
          <svg className="sc" viewBox={tableBox} role="group" aria-label="A tabletop of everyday things, held level by a hand. Choose an object to see the help behind it.">
            <path className="hd" d={handPath} />
            <g ref={table}>
              <path d="M112 342H478" stroke="#fff" strokeWidth="40" strokeLinecap="round" />
              {tableObjects.map((o, i) => (
                <g
                  key={o.name}
                  className={`ob${picked === i ? " on" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${o.name}: ${help[i].title}`}
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    setPicked(i);
                  }}
                >
                  <g className="in">{o.art}</g>
                </g>
              ))}
            </g>
          </svg>
          <div className="cap">
            <p aria-live="polite">
              {picked !== null ? <><b>{help[picked].title}.</b> {help[picked].text}</> : tips ? "It wobbles. It comes back level." : "Everyday life, kept level. Tap something on the table."}
            </p>
            <button type="button" onClick={() => { setPicked(null); setTips(tips + 1); tip(tips % 2 ? -13 : 13, 200); }}>Tip it</button>
          </div>
        </div>
      </div>
    </section>
  );
}
