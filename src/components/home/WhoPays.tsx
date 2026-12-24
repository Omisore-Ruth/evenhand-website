"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Load } from "@/components/three/CareScale";
import { use3D } from "@/components/three/use3D";
import { careItems, type CareItem, type Payer } from "@/data/payers";

const CareScale = dynamic(() => import("@/components/three/CareScale"), { ssr: false });

type Item = Pick<Payer, "id" | "name" | "yes" | "no" | "carries">;
const kinds = Object.keys(careItems) as CareItem[];

/** Pull a card from the wallet and the care it pays for hops onto its side of the scale. */
export function WhoPays({ payers }: { payers: Item[] }) {
  const [id, setId] = useState(payers[0].id);
  const payer = payers.find((p) => p.id === id)!;
  const load = useRef<Load>(payer.carries);
  const labels = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const in3D = use3D();

  useEffect(() => { load.current = payer.carries; }, [payer]);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const loads = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); loads.disconnect(); } }, { rootMargin: "700px" });
    const runs = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.15 });
    loads.observe(el);
    runs.observe(el);
    return () => { loads.disconnect(); runs.disconnect(); };
  }, [in3D]);

  const side = (cover: "yes" | "some" | "no") => kinds.filter((k) => payer.carries[k] === cover).map((k) => careItems[k]);
  const lists = [
    { title: id === "private-pay" ? "You choose" : "Can pay for", items: side("yes"), color: "var(--color-marigold)" },
    { title: "Sometimes", items: side("some"), color: "#f9dcae" },
    { title: "Left to you", items: side("no"), color: "#e6d3e2" },
  ].filter((l) => l.items.length);

  return (
    <div className="pay">
      {in3D && (
        <div ref={stage} className="scale">
          {near && <CareScale load={load} labels={labels} active={active} />}
          <div ref={labels} className="tags" aria-hidden="true">{kinds.map((k) => <span key={k} data-cover={payer.carries[k]}>{careItems[k].split(" ")[0]}</span>)}</div>
        </div>
      )}
      <div className="under">
        <div className="wallet" role="group" aria-label="Choose a way to pay">
          {payers.map((p, i) => (
            <button key={p.id} type="button" aria-pressed={p.id === id} style={{ "--i": i } as CSSProperties} onClick={() => setId(p.id)}><span>{p.name}</span></button>
          ))}
          <div className="pocket" aria-hidden="true"><i /></div>
        </div>
        <div className="says" aria-live="polite">
          <h3>{payer.name}</h3>
          <dl>{lists.map((l) => <div key={l.title}><dt><i style={{ background: l.color }} />{l.title}</dt><dd>{l.items.join(", ")}</dd></div>)}</dl>
          <p>{payer.yes} {payer.no}</p>
        </div>
      </div>
    </div>
  );
}
