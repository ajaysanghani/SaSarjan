/** The tree of a good life, in five bands of equal height, so five lines of text can sit beside it. */

const leaves = [
  [200, 158, 74],
  [122, 196, 56],
  [278, 196, 56],
  [156, 246, 50],
  [244, 246, 50],
];
const fruit = [
  [112, 226],
  [150, 262],
  [196, 238],
  [244, 266],
  [288, 226],
];

export function Tree() {
  return (
    <svg className="tree" viewBox="0 0 400 500" aria-hidden="true" focusable="false">
      {/* Seasons: the sun's path over the tree, and the moon at its other end. */}
      <path className="tree__sky" d="M36 128 C70 -10 330 -10 364 128" />
      <circle className="tree__sun" cx="82" cy="50" r="15" />
      <path className="tree__sun" d="M322 36 a17 17 0 1 0 12 28 a14 14 0 0 1 -12 -28Z" />
      <path className="tree__line" d="M184 280 C186 330 182 370 164 402 M216 280 C214 330 218 370 236 402" />
      <g className="tree__leaves-outline">
        {leaves.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <g className="tree__leaves">
        {leaves.map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <path className="tree__line" d="M200 300 V232 M200 272 L158 236 M200 258 L246 222" />
      <g className="tree__fruit">
        {fruit.map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="9" />
        ))}
      </g>
      <path className="tree__ground" d="M20 402 H380" />
      <path
        className="tree__line"
        d="M176 402 C160 430 116 432 78 456 M190 402 C184 440 160 460 146 488 M200 402 V492 M210 402 C216 440 240 460 254 488 M224 402 C240 430 284 432 322 456"
      />
    </svg>
  );
}
