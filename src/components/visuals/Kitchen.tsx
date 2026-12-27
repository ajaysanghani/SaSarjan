"use client";

import { useEffect, useState } from "react";
import { kitchen } from "@/content/visuals";

/** Stations along the walls, clockwise from the top left. */
const stations = [
  [40, 34],
  [180, 34],
  [320, 34],
  [320, 206],
  [180, 206],
  [40, 206],
];

/** A kitchen seen from above, before and after. Finished in the HTML; the script starts it "before". */
export function Kitchen() {
  const [works, setWorks] = useState(true);
  useEffect(() => setWorks(false), []);
  return (
    <div className="kitchen">
      <h2 className="heading">{kitchen.heading}</h2>
      <label className="kitchen__switch js-only">
        <input type="checkbox" role="switch" checked={works} onChange={(e) => setWorks(e.target.checked)} />
        <span>{kitchen.toggle}</span>
      </label>
      <svg className="kitchen__picture" viewBox="0 0 600 290" aria-hidden="true" focusable="false" data-works={works}>
        <path className="kitchen__wall" d="M20 16 H580 V110 M580 190 V274 H20 V16" />
        <path className="kitchen__door" d="M580 110 L548 128 M580 190 L548 172" />
        <path className="kitchen__run" d="M92 70 L230 190 L228 84 L370 84 L96 214 L366 214 L92 70" />
        {stations.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect className="kitchen__station" width="104" height="50" rx="6" />
            <circle className="kitchen__pot" cx="30" cy="25" r="15" />
            <text className="kitchen__number" x="30" y="31" textAnchor="middle">
              {i + 1}
            </text>
            <circle className="kitchen__helper" cx="74" cy={y < 100 ? 68 : -18} r="11" />
          </g>
        ))}
        <g className="kitchen__counter">
          <rect x="452" y="104" width="22" height="92" rx="4" />
          <path d="M452 24 H486 V46 H452Z M458 31 H480 M458 38 H474" />
        </g>
        <g className="kitchen__cook">
          <circle r="17" />
          <circle className="kitchen__hat" r="8" />
        </g>
      </svg>
      <p className="kitchen__line" role="status">
        {works ? kitchen.after : kitchen.before}
      </p>
      <ol className="kitchen__stations">
        {kitchen.stations.map(({ name, text }) => (
          <li key={name}>
            <strong>{name}:</strong> {text}
          </li>
        ))}
      </ol>
    </div>
  );
}
