import type { ReactNode } from "react";

/** One drawing for each step in src/data/steps.ts, in the same order. The `move` parts animate once, in home.css. */
const icons: ReactNode[] = [
  // First call: a ringing phone and a reply
  <>
    <path d="M30 26h62a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H62L44 96V80H30a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12z" fill="#f5b942" />
    <path d="M38 46h46M38 61h28" stroke="#43243f" strokeWidth="7" strokeLinecap="round" />
    <g className="move ring">
      <rect x="94" y="42" width="50" height="86" rx="11" fill="#43243f" />
      <rect x="101" y="53" width="36" height="58" rx="4" fill="#f3d3cb" />
      <circle cx="119" cy="75" r="9" fill="#a05a40" />
      <path d="M103 111c0-15 6-22 16-22s16 7 16 22z" fill="#c4472f" />
      <path d="M113 119.5h12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </g>
  </>,
  // Home assessment: the house, with its light coming on
  <>
    <path d="M108 34h16v34h-16z" fill="#43243f" />
    <path d="M36 66h88v62H36z" fill="#f3d3cb" />
    <path d="M22 72L80 24l58 48" fill="none" stroke="#c4472f" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M48 84h28v24H48z" fill="#43243f" />
    <path className="move light" d="M48 84h28v24H48z" fill="#f5b942" />
    <path d="M62 84v24M48 96h28" stroke="#fff" strokeWidth="4" />
    <path d="M88 84h24v44H88z" fill="#3f7565" />
    <circle cx="106" cy="107" r="3" fill="#f5b942" />
    <path d="M20 130h120" stroke="#43243f" strokeWidth="8" strokeLinecap="round" />
  </>,
  // Care plan: a clipboard being ticked off
  <>
    <rect x="34" y="28" width="86" height="104" rx="12" fill="#3f7565" />
    <path d="M44 42h66v80H44z" fill="#fff" />
    <rect x="58" y="19" width="38" height="20" rx="8" fill="#43243f" />
    <path d="M76 60h26M76 81h26M76 102h18" stroke="#43243f" strokeWidth="6" strokeLinecap="round" />
    <path className="move tick" d="M53 60l5 5 9-10" />
    <path className="move tick" d="M53 81l5 5 9-10" />
    <path className="move tick" d="M53 102l5 5 9-10" />
    <g transform="rotate(32 128 92)">
      <path d="M121 56h14v54h-14z" fill="#f5b942" />
      <path d="M121 110h14l-7 15z" fill="#43243f" />
      <path d="M121 50a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v9h-14z" fill="#c4472f" />
    </g>
  </>,
  // First visit: the caregiver, waving
  <>
    <g className="move wave">
      <path d="M112 112L130 72" stroke="#5b3556" strokeWidth="17" strokeLinecap="round" />
      <circle cx="134" cy="59" r="10" fill="#a05a40" />
    </g>
    <path d="M32 132c0-34 16-50 44-50s44 16 44 50z" fill="#43243f" />
    <path d="M67 70h18v17q-9 9-18 0z" fill="#8a4b35" />
    <path d="M55 50c0-17 8-26 21-26s21 9 21 26-8 29-21 29-21-12-21-29z" fill="#a05a40" />
    <path d="M52 53c-4-25 7-36 24-36s28 11 24 36c-4-13-12-20-25-21-11 2-19 9-23 21z" fill="#2f172c" />
    <circle cx="76" cy="15" r="9" fill="#2f172c" />
    <circle cx="68" cy="53" r="2.2" fill="#2f172c" /><circle cx="84" cy="53" r="2.2" fill="#2f172c" />
    <path d="M69 63q7 7 14 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    <path d="M61 86q15 15 30 0l5 7q-20 20-40 0z" fill="#c4472f" />
    <rect x="44" y="108" width="22" height="15" rx="3" fill="#fff" />
    <path d="M49 115.5h12" stroke="#c4472f" strokeWidth="3" strokeLinecap="round" />
  </>,
];

export function StepIcon({ index }: { index: number }) {
  return <svg className="ic" viewBox="10 4 140 134" aria-hidden="true">{icons[index]}</svg>;
}
