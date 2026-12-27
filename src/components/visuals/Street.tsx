"use client";

import { useEffect, useState } from "react";
import { street } from "@/content/visuals";

const NEEDED = 5;
const houses = [
  { x: 16, w: 104, h: 116, windows: [[24, 26], [62, 26], [24, 66]] },
  { x: 128, w: 86, h: 88, windows: [[18, 24], [50, 24]] },
  { x: 222, w: 112, h: 136, windows: [[22, 24], [66, 24], [22, 62], [66, 62]] },
  { x: 418, w: 96, h: 100, windows: [[20, 26], [56, 26]] },
  { x: 522, w: 102, h: 126, windows: [[22, 26], [60, 26], [60, 66]] },
];

/** A dark street with a broken lamp. Lit in the HTML, so it also reads without a script. */
export function Street() {
  const [lit, setLit] = useState(NEEDED);
  useEffect(() => setLit(0), []);
  const done = lit >= NEEDED;
  return (
    <div className="street">
      <p className="example">{street.label}</p>
      <h2 className="heading">{street.heading}</h2>
      <svg className="street__picture" viewBox="0 0 640 260" aria-hidden="true" focusable="false" data-done={done}>
        <rect width="640" height="260" rx="10" className="street__sky" />
        {houses.map(({ x, w, h, windows }, i) => (
          <g key={x} transform={`translate(${x} ${226 - h})`} data-lit={i < lit}>
            <path className="street__house" d={`M0 ${h} V12 L${w / 2} -10 L${w} 12 V${h}Z`} />
            {windows.map(([wx, wy]) => (
              <rect key={`${wx}-${wy}`} className="street__window" x={wx} y={wy} width="22" height="24" rx="2" />
            ))}
            <rect className="street__door" x={w - 34} y={h - 34} width="20" height="34" rx="2" />
          </g>
        ))}
        <path className="street__ground" d="M0 226 H640" />
        <path className="street__glow" d="M376 96 L326 226 H430Z" />
        <path className="street__lamp" d="M352 226 V84 H376 V94" />
        <circle className="street__bulb" cx="376" cy="97" r="7" />
      </svg>
      <p className="street__line" role="status">
        {done ? street.done : `${lit} of ${NEEDED} neighbours have joined.`}
      </p>
      <button type="button" className="btn btn--secondary js-only" onClick={() => setLit((n) => (n >= NEEDED ? 0 : n + 1))}>
        {done ? street.again : street.button}
      </button>
    </div>
  );
}
