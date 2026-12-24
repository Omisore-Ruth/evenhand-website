"use client";

import Image from "next/image";
import { useState } from "react";
import type { TeamMember } from "@/data/team";

const grounds = ["bg-marigold", "bg-mint", "bg-rose"];

/** Hover, tap or press a card and the person says hello. */
export function TeamCards({ team }: { team: TeamMember[] }) {
  const [hello, setHello] = useState<string | null>(null);
  return (
    <ul className="grid gap-x-6 gap-y-16 md:grid-cols-3">
      {team.map((t, i) => {
        const hi = hello === t.role;
        return (
          <li key={t.role} className={`relative flex flex-col rounded-[30px] ${grounds[i % 3]}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setHello(t.role); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setHello(null); }}>
            {t.art && (
              <button type="button" aria-pressed={hi} onClick={() => setHello(hi ? null : t.role)} className="relative -mt-10 block w-full cursor-pointer overflow-hidden rounded-b-none">
                <span className="sr-only">Say hello to {t.name}</span>
                <span className={`block transition-transform duration-500 ease-(--spring) ${hi ? "translate-y-2 scale-105" : "translate-y-3"} origin-bottom`}>
                  <Image src={`/art/${t.art}.webp`} alt="" width={640} height={680} sizes="(min-width: 768px) 30vw, 80vw" className={`mx-auto h-auto w-[82%] ${hi ? "opacity-0" : ""}`} />
                  <Image src={`/art/${t.art}-hi.webp`} alt="" width={640} height={680} sizes="(min-width: 768px) 30vw, 80vw" className={`absolute inset-0 mx-auto h-auto w-[82%] ${hi ? "" : "opacity-0"}`} />
                </span>
              </button>
            )}
            {t.art &&  <span aria-hidden="true" className={`pointer-events-none absolute top-2 left-4 rounded-[18px] border-3 border-plum-deep bg-white px-3.5 py-1.5 text-lg font-bold text-plum transition-all duration-300 ease-(--spring) ${hi ? "scale-100" : "scale-0"} origin-bottom-right`}>{t.hello}</span>}
            <div className="relative m-3 mt-0 grow rounded-[22px] bg-white p-5 sm:p-6">
              <h3>{t.name}</h3>
              <p className="mt-1 font-bold text-brick">{t.role}</p>
              <p className="mt-3">{t.does}</p>
              <p className="mt-2">{t.bio}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
