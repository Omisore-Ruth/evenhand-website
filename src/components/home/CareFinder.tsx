"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/Mark";
import { useWho, type Who } from "./who";

const people: Who[] = [
  { label: "Mom", name: "Mom", careFor: "parent" },
  { label: "Dad", name: "Dad", careFor: "parent" },
  { label: "My spouse", name: "your spouse", careFor: "spouse" },
  { label: "Me", name: "you", careFor: "myself" },
];

/** `days` counts from Monday. `size` is how tall the block is in the example week. */
const needs = [
  { slug: "after-a-hospital-stay", ask: "Just home from the hospital", askMe: "I’m just home from the hospital", name: "Care after a hospital stay", text: "a nurse, a therapist and an aide work from the hospital’s instructions", color: "#c4472f", days: [0, 2, 4], size: 44 },
  { slug: "skilled-nursing", ask: "A doctor wants a nurse to visit", name: "Skilled nursing", text: "a licensed nurse for wound care, injections or close watching", color: "#43243f", days: [1, 3], size: 34 },
  { slug: "physical-therapy", ask: "Worried about falling", name: "Physical therapy", text: "a therapist works on strength and balance, on your own stairs", color: "#3f7565", days: [0, 3], size: 34 },
  { slug: "personal-care", ask: "Washing and dressing is hard", name: "Personal care", text: "an aide helps with washing, dressing and breakfast", color: "#f2a922", days: [0, 1, 2, 3, 4], size: 40 },
  { slug: "companion-care", ask: "Alone too much", name: "Companion care", text: "company, a proper lunch, errands and rides", color: "#d98d7d", days: [1, 3, 5], size: 52 },
  { slug: "respite-care", ask: "I need a break", askMe: "My family needs a break", name: "Respite care", text: "someone takes over so the family caregiver can rest", color: "#8d6a88", days: [5, 6], size: 64 },
];

const timing = {
  "This week": "You said this week, so calling is quickest.",
  "This month": "There’s time for a home visit first.",
  "Just planning ahead": "No rush. A call now makes later easier.",
};
type Timing = keyof typeof timing;

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CareFinder() {
  const { who, setWho } = useWho();
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<string[]>([]);
  const [when, setWhen] = useState<Timing | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Each answer moves focus to the next question, and brings it into view if it has slipped away.
  useEffect(() => {
    const h = heading.current;
    if (!moved.current || !h) return;
    h.focus({ preventScroll: true });
    const { top } = h.getBoundingClientRect();
    if (top < 90 || top > innerHeight * 0.6) scrollTo({ top: scrollY + top - 130 });
  }, [step]);

  const go = (next: number) => { moved.current = true; setStep(next); };
  const me = who?.careFor === "myself";
  const plan = needs.filter((n) => chosen.includes(n.slug));
  const title = [
    "Who needs a hand?",
    me ? "What’s going on at home?" : `What’s going on with ${who?.name}?`,
    "How soon?",
    me ? "A week could look like this" : `A week for ${who?.name} could look like this`,
  ][step];
  const h3 = <h3 ref={heading} tabIndex={-1} className="focus-visible:outline-none">{title}</h3>;

  return (
    <section id="find" className="find on-plum">
      <div className="w fd">
        <div>
          <h2>You don’t need to know what it’s called</h2>
          <p>Tell us what’s going on in three taps. We’ll show you who could come, and what a week might look like.</p>
          <Mark tilt={[-24, -16, -8, 0][step]} />
        </div>
        <div className="q">
          {step === 0 && (
            <>
              {h3}
              <div className="op">
                {people.map((p) => <button key={p.label} type="button" aria-pressed={who?.label === p.label} onClick={() => { setWho(p); go(1); }}>{p.label}</button>)}
              </div>
              <p className="nt">Referring a patient? <Link className="inline-flex min-h-11 items-center underline underline-offset-4" href="/professionals">See how to refer</Link></p>
            </>
          )}
          {step === 1 && (
            <>
              {h3}
              <p>Choose as many as you like.</p>
              <div className="op">
                {needs.map((n) => {
                  const on = chosen.includes(n.slug);
                  return <button key={n.slug} type="button" aria-pressed={on} onClick={() => setChosen(on ? chosen.filter((x) => x !== n.slug) : [...chosen, n.slug])}>{(me && n.askMe) || n.ask}</button>;
                })}
              </div>
              <div className="bs">
                <button type="button" className="bk" onClick={() => go(0)}>Back</button>
                <button type="button" className="b" disabled={!chosen.length} onClick={() => go(2)}>Next</button>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              {h3}
              <div className="op">
                {(Object.keys(timing) as Timing[]).map((t) => <button key={t} type="button" aria-pressed={when === t} onClick={() => { setWhen(t); go(3); }}>{t}</button>)}
              </div>
              <button type="button" className="bk" onClick={() => go(1)}>Back</button>
            </>
          )}
          {step === 3 && when && (
            <div className="wk">
              {h3}
              <div className="dy" role="img" aria-label={`Example week: ${plan.map((n) => `${n.name} on ${n.days.length} days`).join(", ")}`}>
                {week.map((d, i) => (
                  <div key={d}>
                    {plan.filter((n) => n.days.includes(i)).map((n, k) => <i key={n.slug} style={{ background: n.color, flex: `0 1 ${n.size}px`, minHeight: 8, animationDelay: `${i * 60 + k * 90}ms` }} />)}
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <ul className="sv">
                {plan.map((n) => <li key={n.slug}><i style={{ background: n.color }} /><span><Link className="font-bold underline underline-offset-4" href={`/services/${n.slug}`}>{n.name}</Link>: {n.text}.</span></li>)}
              </ul>
              <p className="nt mb-5!">{timing[when]} This is an example. A nurse visits before anything is decided.</p>
              <div className="bs">
                <a className="b" href="#talk">Talk it through with us</a>
                <button type="button" className="bk" onClick={() => go(0)}>Change my answers</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
