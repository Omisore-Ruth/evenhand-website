"use client";

import { useEffect, useRef, useState } from "react";
import type { Payer } from "@/data/payers";

type Item = Pick<Payer, "id" | "name" | "yes" | "no">;

/** The two sides tip when the choice changes, then settle level. */
export function WhoPays({ payers }: { payers: Item[] }) {
  const [id, setId] = useState(payers[0].id);
  const [tipped, setTipped] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const payer = payers.find((p) => p.id === id)!;

  function choose(next: string) {
    setId(next);
    setTipped(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTipped(false), 190);
  }

  return (
    <>
      <div className="py" role="group" aria-label="Choose a way to pay">
        {payers.map((p) => <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => choose(p.id)}>{p.name}</button>)}
      </div>
      <div className={`bal${tipped ? " tl" : ""}`} aria-live="polite">
        <div><h3>Can cover</h3><p>{payer.yes}</p></div>
        <div><h3>{id === "private-pay" ? "Good to know" : "Doesn’t cover"}</h3><p>{payer.no}</p></div>
      </div>
    </>
  );
}
