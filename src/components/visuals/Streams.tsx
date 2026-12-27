import { getBrand } from "@/config/brands";
import { streams } from "@/content/home";
import { initiatives } from "@/content/initiatives";

/* Both drawings use units of 1/1000 of the list's width, so the streams beside the list and the
   river below it line up at every screen size. */
const COLUMN = 200;
const count = initiatives.length;
const laneWidth = 13;
/** Where stream i runs down: the first is on the far left, the last nearest the names. */
const lane = (i: number) => 24 + i * laneWidth;

const RIVER_HEIGHT = 230;
/** Where stream i leaves the river on the right: the lanes fan out into one wide river. */
const mouth = (i: number) => RIVER_HEIGHT - 22 - (i * 128) / (count - 1);

/** Seven Streams, One River: seven changes, each a link, whose streams join into one river below. */
export function Streams() {
  return (
    <div className="streams" data-draw="" style={{ "--n": count } as React.CSSProperties}>
      <div className="streams__top">
        <svg
          className="streams__lanes"
          viewBox={`0 0 ${COLUMN} ${count * 100}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {initiatives.map(({ id }, i) => {
            const y = i * 100 + 50;
            const x = lane(i);
            return (
              <path
                key={id}
                className={`stream stream--${i % 2}`}
                d={`M${COLUMN} ${y} C${x + 60} ${y} ${x} ${y + 10} ${x} ${Math.min(y + 90, count * 100)} V${count * 100}`}
              />
            );
          })}
        </svg>
        <ul className="streams__list">
          {initiatives.map(({ id, shift }) => {
            const brand = getBrand(id);
            return (
              <li key={id}>
                <a href={brand.page}>
                  <span className="streams__name">{brand.name}</span>
                  <span className="streams__line">
                    From {shift.from} to {shift.to}.
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <svg className="streams__river" viewBox={`0 0 1000 ${RIVER_HEIGHT}`} role="img" aria-label={`One river: ${streams.river}`}>
        <defs>
          {/* Each stream keeps its own colour at first, then becomes the colour of the river. */}
          {["#cf6a9d", "#b61c67"].map((colour, i) => (
            <linearGradient key={colour} id={`stream-${i}`} gradientUnits="userSpaceOnUse" x1="60" x2="380">
              <stop stopColor={colour} />
              <stop offset="1" stopColor="#961556" />
            </linearGradient>
          ))}
        </defs>
        <path
          className="streams__water"
          d={`M${lane(0) - 6} 0 C${lane(0)} 150 150 ${RIVER_HEIGHT} 420 ${RIVER_HEIGHT - 6} S800 ${RIVER_HEIGHT - 14} 1000 ${RIVER_HEIGHT - 14}
             V62 C800 62 640 80 420 74 S${lane(count - 1) + 20} 50 ${lane(count - 1) + 6} 0Z`}
        />
        {initiatives.map(({ id }, i) => (
          <path
            key={id}
            className="stream"
            style={{ stroke: `url(#stream-${i % 2})` }}
            d={`M${lane(i)} 0 C${lane(i) + 4} ${mouth(i) - 40} ${220 + i * 10} ${mouth(i)} 460 ${mouth(i)} S800 ${mouth(i) - 6} 1000 ${mouth(i)}`}
          />
        ))}
        <path id="river-line" d="M330 168 C520 172 700 158 960 160" fill="none" />
        <text className="streams__word">
          <textPath href="#river-line">{streams.river}</textPath>
        </text>
      </svg>
    </div>
  );
}
