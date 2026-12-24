import type { ReactNode } from "react";

/** The things on the Evenhand table. The homepage makes them move; other pages show them still. */
export const tableObjects: { name: string; art: ReactNode }[] = [
  { name: "Lamp", art: <>
<path d="M136 322h52l-8-12h-36z" fill="#43243f"/>
<path d="M162 312V190" stroke="#43243f" strokeWidth="9"/>
<path d="M138 128h48l24 66H114z" fill="#c4472f"/>
<path d="M150 194a12 12 0 0 0 24 0z" fill="#fff"/>
</> },
  { name: "Photo frame", art: <>
<path d="M218 208h84a8 8 0 0 1 8 8v98a8 8 0 0 1-8 8h-84a8 8 0 0 1-8-8v-98a8 8 0 0 1 8-8z" fill="#43243f"/>
<path d="M222 220h76v90h-76z" fill="#f3d3cb"/>
<circle cx="246" cy="256" r="13" fill="#8a4b35"/>
<path d="M233 254a13 14 0 0 1 26 0q-13-9-26 0z" fill="#fff"/>
<path d="M224 310c0-26 9-38 22-38s22 12 22 38z" fill="#3f7565"/>
<circle cx="277" cy="262" r="12" fill="#6d3a2a"/>
<path d="M265 262a12 14 0 0 1 24 0q-12-10-24 0z" fill="#2f172c"/>
<path d="M257 310c0-24 8-34 20-34s19 10 19 34z" fill="#c4472f"/>
</> },
  { name: "Mug", art: <>
<path className="steam" d="M345 248q-8-10 0-20t0-20"/>
<path className="steam" style={{ animationDelay: "-1.4s" }} d="M364 248q-8-10 0-20t0-20"/>
<path d="M328 262h54v44a16 16 0 0 1-16 16h-22a16 16 0 0 1-16-16z" fill="#3f7565"/>
<path d="M382 274h8a13 13 0 0 1 0 26h-8" fill="none" stroke="#3f7565" strokeWidth="8"/>
</> },
  { name: "Pill box", art: <>
<path d="M412 288h74v34h-74z" fill="#f3d3cb"/>
<path d="M410 284h11v14h-11zM423 284h11v14h-11zM462 284h11v14h-11zM475 284h11v14h-11z" fill="#c4472f"/>
<path d="M436 284h11v14h-11zM449 284h11v14h-11z" fill="#43243f"/>
<path d="M422 311h54" stroke="#43243f" strokeWidth="4" strokeDasharray="6 7"/>
</> },
];

export const tableBox = "40 40 580 430";
export const handPath = "M86 430H440C540 430 590 372 590 268";

export function TableScene() {
  return (
    <svg viewBox={tableBox} aria-hidden="true" className="h-full w-full">
      <path d={handPath} fill="none" stroke="#43243f" strokeWidth="44" strokeLinecap="round" />
      <path d="M112 342H478" stroke="#fff" strokeWidth="40" strokeLinecap="round" />
      {tableObjects.map((o) => <g key={o.name}>{o.art}</g>)}
    </svg>
  );
}
