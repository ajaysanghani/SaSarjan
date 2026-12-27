import { joinLink } from "@/content/topics";

const round = (n: number) => Math.round(n * 10) / 10;

/** Points around a circle. Index 0 is at the foot. */
function around(count: number, radius: number, centre = 200) {
  return Array.from({ length: count }, (_, i) => {
    const turn = (i / count) * 2 * Math.PI + Math.PI / 2;
    return {
      x: round(centre + radius * Math.cos(turn)),
      y: round(centre + radius * Math.sin(turn)),
      degrees: round((i / count) * 360),
    };
  });
}

/** A circle of 20 cushions seen from above. One is empty, and it is a link. */
export function Cushions({ empty }: { empty: string }) {
  // 22 places, with the two beside yours left out, so that there is room to sit down.
  const [yours, ...rest] = around(22, 158);
  const others = rest.slice(1, -1);
  return (
    <svg className="cushions" viewBox="0 0 400 420" role="group" aria-label="A circle of cushions seen from above, with one left empty">
      {others.map(({ x, y, degrees }, i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${degrees})`} aria-hidden="true">
          <rect className={`cushions__one cushions__one--${i % 3}`} x="-17" y="-17" width="34" height="34" rx="10" />
          <circle className="cushions__button" r="2.5" />
        </g>
      ))}
      <a href={joinLink("openminds")} className="cushions__yours" aria-label={`${empty}: start or join a circle`}>
        <rect x={yours.x - 38} y={yours.y - 26} width="76" height="60" rx="14" />
        <text x={yours.x} y={yours.y + 11} textAnchor="middle">
          {empty}
        </text>
      </a>
    </svg>
  );
}

/** A shared round table seen from above: one lead expert, four open seats, a founder team arriving. */
export function RoundTable() {
  const person = (x: number, y: number, degrees: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${degrees})`}>
      <ellipse className="table__shoulders" rx="30" ry="15" />
      <circle className="table__head" cy="2" r="12" />
    </g>
  );
  return (
    <svg
      className="table"
      viewBox="0 0 400 410"
      role="img"
      aria-label="A round table seen from above, with one lead expert seated, four open seats, and a founder team pulling up chairs"
    >
      <circle className="table__top" cx="200" cy="190" r="104" />
      <circle className="table__ring" cx="200" cy="190" r="88" />
      <rect className="table__paper" x="176" y="232" width="48" height="34" rx="2" />
      <path className="table__ring" d="M184 243 h32 M184 251 h24" />
      {person(200, 58, 0, "lead")}
      {[
        [86, 112, -56],
        [314, 112, 56],
        [66, 218, -100],
        [334, 218, 100],
      ].map(([x, y, d]) => (
        <ellipse key={x} className="table__seat" cx={x} cy={y} rx="26" ry="17" transform={`rotate(${d} ${x} ${y})`} />
      ))}
      {person(128, 338, 28, "one")}
      {person(200, 360, 0, "two")}
      {person(272, 338, -28, "three")}
      <text x="200" y="26" textAnchor="middle">
        Lead expert
      </text>
      <text x="200" y="402" textAnchor="middle">
        Your team
      </text>
    </svg>
  );
}
