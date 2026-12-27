"use client";

import { useState } from "react";
import type { KendraSize } from "@/content/kendra";

const MAX = 10000;

/** One plan at true scale: 10,000 sq ft fills the drawing. Rooms are numbered; the names are listed. */
export function Plan({ size, area }: { size: KendraSize; area: number }) {
  const side = 100 * Math.sqrt(area / MAX);
  const scale = side / 100;
  return (
    <svg className="plan" viewBox="-1 -1 102 102" aria-hidden="true" focusable="false">
      <rect className="plan__field" width="100" height="100" />
      <g transform={`translate(0 ${100 - side})`}>
        {size.rooms.map(({ name, at: [x, y, w, h] }, i) => (
          <g key={name}>
            <rect
              className={`plan__room plan__room--${i % 3}`}
              x={x * scale}
              y={y * scale}
              width={w * scale}
              height={h * scale}
            />
            <text x={(x + w / 2) * scale} y={(y + h / 2) * scale} textAnchor="middle" dominantBaseline="central">
              {i + 1}
            </text>
          </g>
        ))}
        <rect className="plan__wall" width={side} height={side} />
      </g>
    </svg>
  );
}

export function RoomList({ size }: { size: KendraSize }) {
  return (
    <ol className="plan__rooms">
      {size.rooms.map((r) => (
        <li key={r.name}>{r.name}</li>
      ))}
    </ol>
  );
}

/** The floor plan that grows. A native slider, which speaks for example "2,500 square feet, Shakha". */
export function FloorPlan({ sizes, label }: { sizes: KendraSize[]; label: string }) {
  const [area, setArea] = useState(2500);
  const size = sizes.find((s) => area >= s.from && area <= s.to) ?? sizes[sizes.length - 1];
  const feet = `${area.toLocaleString("en-IN")} square feet`;
  return (
    <div className="floor">
      <Plan size={size} area={area} />
      <div className="floor__side">
        <label htmlFor="floor-size" className="floor__label">
          {label}
        </label>
        <output htmlFor="floor-size" className="floor__value">
          {feet}
        </output>
        <input
          id="floor-size"
          type="range"
          min={1000}
          max={MAX}
          step={100}
          value={area}
          aria-valuetext={`${feet}, ${size.name}`}
          onChange={(e) => setArea(Number(e.target.value))}
        />
        <p className="floor__name">
          {size.name}, {size.meaning}
        </p>
        <RoomList size={size} />
      </div>
    </div>
  );
}
