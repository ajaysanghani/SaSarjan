import { stepwell } from "@/content/visuals";

const levels = stepwell.levels.length;
const inset = (i: number) => 10 + i * 30;

/** A stepwell seen from above. Each level opens one question; the water does not move. */
export function Stepwell() {
  return (
    <div className="well">
      <svg className="well__picture" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
        {stepwell.levels.map(({ name }, i) => {
          const a = inset(i);
          const size = 400 - 2 * a;
          return (
            <g key={name}>
              <rect className={`well__level well__level--${i}`} x={a} y={a} width={size} height={size} />
              <rect className="well__edge" x={a + 11} y={a + 11} width={size - 22} height={size - 22} />
              <rect className="well__edge" x={a + 22} y={a + 22} width={size - 44} height={size - 44} />
            </g>
          );
        })}
        <path className="well__corner" d={`M10 10 L${inset(levels)} ${inset(levels)} M390 10 L${400 - inset(levels)} ${inset(levels)} M10 390 L${inset(levels)} ${400 - inset(levels)} M390 390 L${400 - inset(levels)} ${400 - inset(levels)}`} />
        <rect className="well__water" x={inset(levels)} y={inset(levels)} width={400 - 2 * inset(levels)} height={400 - 2 * inset(levels)} />
      </svg>
      <div>
        <h2 className="heading">{stepwell.heading}</h2>
        <ol className="well__levels">
          {stepwell.levels.map(({ name, question, url }) => (
            <li key={name}>
              <details className="reveal">
                <summary>{name}</summary>
                <p>
                  <a href={url} data-track="initiative_visited" data-track-id="inner-technology">
                    {question}
                  </a>
                </p>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
