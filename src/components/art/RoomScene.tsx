import { useId } from "react";

/** One morning in five moments: hello, dressed, breakfast, cards, ready for the day. */
export const skies = ["#f7c9a8", "#f9dcae", "#cfe6ea", "#b9deea", "#a9d5e8"];
const sun = [0, -38, -78, -112, -140];

export function RoomScene({ step }: { step: number }) {
  const clip = `window-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 720 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="room h-full w-full">

<path d="M0 398H720V470H0z" fill="#c98f6b"/>
<path className="sky" style={{ fill: skies[step] }} d="M70 60h230v220H70z"/>
<clipPath id={clip}>
<path d="M70 60h230v220H70z"/>
</clipPath>
<g clipPath={`url(#${clip})`}>
<circle className="sun" style={{ transform: `translateY(${sun[step]}px)` }} cx="185" cy="250" r="32" fill="#fff3c4"/>
<path d="M70 250q60-50 120-14t110-20v70H70z" fill="#3f7565"/>
</g>
<path d="M70 60h230v220H70zM185 60v220M70 168h230" fill="none" stroke="#fff" strokeWidth="13"/>
<path d="M56 286h258" stroke="#fff" strokeWidth="18" strokeLinecap="round"/>
<path d="M40 44h62q-4 130-52 250H40zM330 44h-62q4 130 52 250h10z" fill="#c4472f"/>
<path d="M26 44h318" stroke="#43243f" strokeWidth="9" strokeLinecap="round"/>
<path d="M430 118h110" stroke="#43243f" strokeWidth="10" strokeLinecap="round"/>
<path d="M450 118v16M486 118v16M522 118v16" stroke="#43243f" strokeWidth="7" strokeLinecap="round"/>
<g data-on={[0,1,2,3].includes(step)}>
<path d="M432 134q18-12 36 0l12 92h-60z" fill="#f5b942"/>
<path d="M450 130v96" stroke="#43243f" strokeWidth="3"/>
</g>
<path d="M492 258q0-44 44-44h84q44 0 44 44v92H492z" fill="#43243f"/>
<path d="M468 294q0-24 24-24t24 24v44h124v-44q0-24 24-24t24 24v94q0 12-12 12H480q-12 0-12-12z" fill="#5b3556"/>
<path d="M516 326h124v34H516z" fill="#8d6a88"/>
<path d="M492 398v16M664 398v16" stroke="#2f172c" strokeWidth="10" strokeLinecap="round"/>
<g data-on={[0].includes(step)}>
<path d="M520 306q58-24 116 0v26H520z" fill="#a9c8bd"/>
</g>
<g data-on={[1,2,3,4].includes(step)}>
<path d="M528 222q50-16 100 0v44q-50 12-100 0z" fill="#3f7565"/>
<path d="M578 217v52" stroke="#fff" strokeWidth="3" strokeDasharray="3 9"/>
</g>
<path d="M206 342h226" stroke="#fff" strokeWidth="18" strokeLinecap="round"/>
<path d="M236 350l-14 66M402 350l14 66" stroke="#fff" strokeWidth="11" strokeLinecap="round"/>
<g data-on={[0].includes(step)}>
<path d="M250 332h42" stroke="#43243f" strokeWidth="6" strokeLinecap="round"/>
<circle cx="252" cy="324" r="9" fill="none" stroke="#43243f" strokeWidth="6"/>
</g>
<g data-on={[1].includes(step)}>
<path d="M276 312h92v11h-92z" fill="#fff"/>
<path d="M276 300h92v11h-92z" fill="#c4472f"/>
<path d="M276 288h92v11h-92z" fill="#f5b942"/>
<path d="M276 323h92v10h-92z" fill="#a9c8bd"/>
</g>
<g data-on={[2].includes(step)}>
<path d="M206 318h32v15h-32z" fill="#f3d3cb"/>
<path d="M206 314h32v6h-32z" fill="#c4472f"/>
<ellipse cx="292" cy="330" rx="48" ry="6" fill="#43243f"/>
<ellipse cx="292" cy="322" rx="26" ry="8" fill="#fff"/>
<circle cx="292" cy="319" r="7" fill="#f5b942"/>
<path d="M360 296h36v26a10 10 0 0 1-10 10h-16a10 10 0 0 1-10-10z" fill="#c4472f"/>
<path d="M396 304q14 0 14 9t-14 9" fill="none" stroke="#c4472f" strokeWidth="6"/>
</g>
<g data-on={[3].includes(step)}>
<g transform="rotate(-9 290 310)">
<path d="M272 286h34v48h-34z" fill="#fff" stroke="#43243f" strokeWidth="3"/>
<circle cx="289" cy="310" r="7" fill="#c4472f"/>
</g>
<path d="M318 285h34v48h-34z" fill="#fff" stroke="#43243f" strokeWidth="3"/>
<path d="M335 300l8 10-8 10-8-10z" fill="#43243f"/>
<g transform="rotate(9 380 310)">
<path d="M364 286h34v48h-34z" fill="#c4472f" stroke="#43243f" strokeWidth="3"/>
</g>
</g>
<g data-on={[4].includes(step)}>
<path d="M262 284h66v49h-66z" fill="#fff"/>
<path d="M273 298h44M273 309h44M273 320h26" stroke="#43243f" strokeWidth="4"/>
<path d="M362 292h26a5 5 0 0 1 5 5v36h-36v-36a5 5 0 0 1 5-5z" fill="#43243f"/>
<path d="M364 299h22v25h-22z" fill="#a9c8bd"/>
</g>
    </svg>
  );
}
