/** One stretch of the river bank for each program: sitting, dipping a foot, swimming, stepping out. */

const WATER = 178;

const scenes: Record<string, { bank?: string; water?: string; person: React.ReactNode; ripples?: string[] }> = {
  openminds: {
    bank: "M0 116 C90 118 200 126 300 140 V240 H0Z",
    person: (
      <>
        <circle cx="142" cy="56" r="13" />
        <path d="M138 74 Q126 98 130 124 L170 104 L192 130" />
        <path d="M137 84 L170 104" />
      </>
    ),
  },
  sprint: {
    bank: "M0 140 C70 146 130 152 150 164 C176 180 186 210 190 240 H0Z",
    water: `M120 ${WATER} H300 V240 H120Z`,
    person: (
      <>
        <circle cx="112" cy="40" r="13" />
        <path d="M112 58 V104 L104 150" />
        <path d="M112 104 L146 130 L176 176" />
        <path d="M112 70 L80 86 M112 70 L146 80" />
      </>
    ),
    ripples: ["M162 186 q14 -7 28 0 t28 0", "M206 204 q14 -7 28 0 t28 0"],
  },
  internship: {
    water: `M0 ${WATER} H300 V240 H0Z`,
    person: (
      <>
        <circle cx="182" cy="154" r="13" />
        <path d="M166 164 L104 174" />
        <path d="M160 164 Q186 104 222 164" />
      </>
    ),
    ripples: ["M20 194 q14 -7 28 0 t28 0", "M116 200 q14 -7 28 0 t28 0", "M210 188 q14 -7 28 0 t28 0"],
  },
  "launch-program": {
    bank: "M112 240 C116 204 124 180 150 166 C180 152 240 144 300 140 V240Z",
    water: `M0 ${WATER} H190 V240 H0Z`,
    person: (
      <>
        <circle cx="196" cy="36" r="13" />
        <path d="M193 54 L182 102 L212 122 L208 150" />
        <path d="M182 102 L152 132 L136 172" />
        <path d="M191 66 L224 40 M191 66 L162 88" />
      </>
    ),
    ripples: ["M20 192 q14 -7 28 0 t28 0", "M66 208 q14 -7 28 0 t28 0"],
  },
};

export function Bank({ step }: { step: string }) {
  const scene = scenes[step];
  if (!scene) return null;
  return (
    <svg className="bank" viewBox="0 0 300 240" aria-hidden="true" focusable="false">
      {scene.water && <path className="bank__water" d={scene.water} />}
      {scene.bank && <path className="bank__ground" d={scene.bank} />}
      <g className="bank__person">{scene.person}</g>
      <g className="bank__ripples">
        {scene.ripples?.map((d) => <path key={d} d={d} />)}
      </g>
    </svg>
  );
}
