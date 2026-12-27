/** The same seed four times: in the hand, in the soil, as a sapling, and dropping new seeds. */
const pictures = [
  <g key="hand">
    <path d="M14 74 C30 92 78 92 100 70 M14 74 C10 66 20 62 28 68 M100 70 C108 60 98 54 90 60 L74 68" />
    <ellipse className="seed" cx="56" cy="62" rx="6" ry="9" />
  </g>,
  <g key="soil">
    <path d="M8 56 H112" />
    <ellipse className="seed" cx="60" cy="78" rx="6" ry="9" />
    <path d="M30 72 h4 M88 70 h4 M40 90 h4 M80 90 h4" />
  </g>,
  <g key="sapling">
    <path d="M8 86 H112 M60 86 V44 M60 60 C44 60 38 50 38 40 C52 40 60 48 60 60 M60 50 C74 50 82 42 82 30 C68 30 60 38 60 50" />
  </g>,
  <g key="plant">
    <path d="M8 90 H112 M60 90 V26 M60 70 C42 70 34 60 32 48 C48 48 60 56 60 70 M60 56 C78 56 86 46 88 34 C72 34 60 42 60 56 M60 40 C50 40 44 32 44 22 C54 22 60 30 60 40" />
    <ellipse className="seed" cx="92" cy="62" rx="4" ry="6" />
    <ellipse className="seed" cx="26" cy="74" rx="4" ry="6" />
    <ellipse className="seed" cx="100" cy="82" rx="4" ry="6" />
  </g>,
];

export function Seed({ step }: { step: number }) {
  return (
    <svg className="seeds" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      {pictures[step]}
    </svg>
  );
}
