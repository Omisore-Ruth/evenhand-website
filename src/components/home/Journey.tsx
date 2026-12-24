"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Drive } from "@/components/three/HouseWorld";
import { giveUp3D, use3D } from "@/components/three/use3D";
import { Button } from "@/components/ui/button";
import { Hero } from "./Hero";
import { MorningVisit, moments } from "./MorningVisit";

const HouseWorld = dynamic(() => import("@/components/three/HouseWorld"), { ssr: false });

/** The opening scene, then one stop for each moment of the visit. */
function House3D({ region }: { region: string }) {
  const section = useRef<HTMLElement>(null);
  const drive = useRef<Drive>({ progress: 0, spin: 0, nudge: 0, x: 0, y: 0 });
  const drag = useRef<{ x: number; spin: number } | null>(null);
  const [stop, setStop] = useState(0);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const [load, setLoad] = useState(false);

  // Words and buttons first. The 3D starts loading once the browser has a quiet moment.
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(() => setLoad(true), { timeout: 900 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(() => setLoad(true), 200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const read = () => {
      const { top, height } = el.getBoundingClientRect();
      const inner = el.firstElementChild as HTMLElement;
      const stage = inner.offsetHeight, offset = parseFloat(getComputedStyle(inner).top);
      const p = Math.min(1, Math.max(0, (offset - top) / (height - stage))) * moments.length;
      drive.current.progress = p;
      setStop(Math.round(p));
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    const seen = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    seen.observe(el);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); seen.disconnect(); };
  }, []);

  function goTo(i: number) {
    const el = section.current;
    if (el) {
      const inner = el.firstElementChild as HTMLElement;
      const start = scrollY + el.getBoundingClientRect().top - parseFloat(getComputedStyle(inner).top);
      scrollTo({ top: start + ((el.offsetHeight - inner.offsetHeight) * i) / moments.length });
    }
  }

  return (
    <section ref={section} className="jy" data-inside={stop > 0}>
      <div
        className="stage"
        onPointerDown={(e) => {
          if (stop || (e.target as Element).closest("a,button")) return;
          drag.current = { x: e.clientX, spin: drive.current.spin };
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") { drive.current.x = (e.clientX / innerWidth) * 2 - 1; drive.current.y = (e.clientY / innerHeight) * 2 - 1; }
          if (drag.current) drive.current.spin = drag.current.spin + (e.clientX - drag.current.x) * 0.009;
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={() => { drag.current = null; }}
      >
        <div className="cv" data-ready={ready}>{load && <HouseWorld drive={drive} active={active} onReady={() => setReady(true)} onSlow={giveUp3D} />}</div>

        <div className="open" data-on={stop === 0} inert={stop !== 0}>
          <h1>When home gets hard to balance, lean on us</h1>
          <p>Nurses, therapists and caregivers for older adults across {region}, in the home they already love.</p>
          <div className="bs">
            <Button asChild className="b"><a href="#find">Find the right care</a></Button>
            <Button asChild variant="outline" className="b"><Link href="/contact">Ask for a call</Link></Button>
          </div>
        </div>
        <div className="hint" data-on={stop === 0} inert={stop !== 0}>
          <button type="button" onClick={() => { drive.current.nudge += 1; }}>Give it a nudge</button>
          <p>Drag to turn. Scroll inside.</p>
        </div>

        <div className="tour">
          <h2 className="sr-only">A morning visit, from hello to ready for the day</h2>
          {moments.map((m, i) => (
            <div key={m.time} className="mo" data-on={stop === i + 1}>
              <time>{m.time}</time>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
          <nav aria-label="Moments in the visit" inert={stop === 0}>
            {moments.map((m, i) => <button key={m.time} type="button" aria-label={`${m.time}, ${m.title}`} aria-current={stop === i + 1 ? "step" : undefined} onClick={() => goTo(i + 1)} />)}
            <a href="#find">Skip the tour</a>
          </nav>
        </div>
      </div>
    </section>
  );
}

/** A walk through the house in 3D, or the flat drawings for anyone who needs them. */
export function Journey({ region }: { region: string }) {
  return use3D() ? <House3D region={region} /> : <><Hero region={region} /><MorningVisit /></>;
}
