"use client";

import { useState } from "react";
import { nightSky } from "@/content/visuals";

const places = [
  [86, 84],
  [206, 40],
  [330, 78],
  [346, 196],
  [214, 250],
  [72, 208],
];
const child = [204, 150];

/** A five-pointed star. */
function star(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.45 : r;
    return `${(cx + d * Math.cos(a)).toFixed(1)},${(cy + d * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export function NightSky() {
  const [chosen, setChosen] = useState<number[]>([]);
  const all = chosen.length === nightSky.people.length;
  const toggle = (i: number) => setChosen((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]));

  return (
    <div className="sky">
      <h2 className="heading">{nightSky.heading}</h2>
      <p className="js-only">{nightSky.help}</p>
      <div className="sky__inner">
        <svg className="sky__picture" viewBox="0 0 420 300" aria-hidden="true" focusable="false">
          <rect width="420" height="300" rx="10" />
          {places.map(([x, y], i) => (
            <line
              key={i}
              className="sky__line"
              pathLength={1}
              x1={x}
              y1={y}
              x2={child[0]}
              y2={child[1]}
              data-on={chosen.includes(i)}
            />
          ))}
          <polygon className="sky__ring" points={places.map((p) => p.join(",")).join(" ")} data-on={all} />
          {places.map(([x, y], i) => (
            <g key={i} className="sky__star" data-on={chosen.includes(i)}>
              <polygon points={star(x, y, 13)} />
              <text x={x} y={y + 30} textAnchor="middle">
                {nightSky.people[i].who}
              </text>
            </g>
          ))}
          <polygon className="sky__child" points={star(child[0], child[1], 9)} />
        </svg>
        <div>
          <ul className="sky__people">
            {nightSky.people.map(({ who, could }, i) => {
              const on = chosen.includes(i);
              return (
                <li key={who}>
                  <button type="button" className="js-only" aria-expanded={on} onClick={() => toggle(i)}>
                    {who}
                  </button>
                  <span className="nojs-show sky__who">{who}: </span>
                  <span className={on ? "sky__could" : "sky__could nojs-show sky__could--off"}>{could}</span>
                </li>
              );
            })}
          </ul>
          <p className="sky__done" role="status">
            {all ? nightSky.done : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
