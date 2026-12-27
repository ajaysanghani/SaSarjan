import { sevenFrames } from "@/content/visuals";

/* One small shop, from a pencil sketch to an open door. */
const shop = "M22 88 V44 H98 V88Z M18 44 L26 28 H94 L102 44Z";
const door = "M66 88 V58 H84 V88";
const shopWindow = "M32 54 H56 V72 H32Z";

const pictures = [
  <g key="ideate">
    <path d="M24 18 H96 V86 H24Z M34 18 V86" />
    <path className="frame__sketch" d="M48 70 V48 H82 V70Z M46 48 L52 38 H78 L84 48Z" />
  </g>,
  <g key="investigate">
    <circle cx="36" cy="44" r="8" />
    <path d="M22 78 C22 60 50 60 50 78" />
    <circle cx="84" cy="44" r="8" />
    <path d="M70 78 C70 60 98 60 98 78 M50 24 H72 V36 H62 L56 42 V36 H50Z" />
  </g>,
  <g key="innovate">
    <path className="frame__sketch" d={shop} />
    <path d="M84 18 L96 30 L70 56 L56 60 L60 46Z" />
  </g>,
  <g key="incubate">
    <path d="M30 86 V52 M90 86 V52 M24 58 H96 M24 40 L30 28 H90 L96 40Z M30 52 V40 M90 52 V40" />
    <circle className="frame__fill" cx="48" cy="52" r="5" />
    <circle className="frame__fill" cx="62" cy="52" r="5" />
  </g>,
  <g key="initiate">
    <path d={shop} />
    <path className="frame__fill" d={door} />
    <path d="M66 58 L54 52 V92 L66 88" />
  </g>,
  <g key="institutionalise">
    <path d={shop} />
    <path className="frame__fill" d={shopWindow} />
    <path d={`${door} M50 14 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M59 9 V14 H63`} />
  </g>,
  <g key="impact">
    <path d={shop} />
    <path className="frame__fill" d={shopWindow} />
    <path className="frame__fill" d={door} />
    <path d="M12 92 V78 M108 92 V76 M75 92 V78" />
    <circle cx="12" cy="72" r="5" />
    <circle cx="108" cy="70" r="5" />
    <circle className="frame__person" cx="75" cy="72" r="5" />
  </g>,
];

export function SevenFrames() {
  return (
    <div className="frames">
      <h2 className="heading">{sevenFrames.heading}</h2>
      <ol className="frames__list">
        {sevenFrames.frames.map(({ name, text }, i) => (
          <li key={name}>
            <svg viewBox="0 0 120 100" aria-hidden="true" focusable="false">
              {pictures[i]}
            </svg>
            <div>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
