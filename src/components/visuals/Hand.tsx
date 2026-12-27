import { fiveThings } from "@/content/home";
import { questions } from "@/content/questions";

/* One open hand. Each finger is a thick round line: drawn once in the outline colour, then again a
   little thinner in the fill colour, so fingers and palm share one clean outline. */
const fingers = [
  { from: [186, 462], tip: [88, 356], width: 44 },
  { from: [192, 380], tip: [160, 232], width: 40 },
  { from: [232, 370], tip: [230, 200], width: 41 },
  { from: [272, 376], tip: [298, 220], width: 39 },
  { from: [306, 396], tip: [360, 280], width: 34 },
];
const palm = "M174 378 Q244 350 322 388 Q330 450 304 492 L296 540 H202 L194 500 Q172 460 174 378Z";

/** Where each word sits, and the thread from it to the note. */
const words = [
  { at: [58, 324], line: "M52 302 C30 210 40 90 100 58" },
  { at: [134, 200], line: "M134 178 C134 150 152 120 166 70" },
  { at: [230, 166], line: "M230 144 V70" },
  { at: [344, 188], line: "M338 166 C334 140 324 112 312 70" },
  { at: [424, 250], line: "M430 228 C446 160 440 80 380 58" },
];

const FINGER_OUTLINE = 5;

/**
 * Five Things, One Hand. With `threads`, a line runs from each fingertip to one question, and the
 * note lifts when the fifth arrives. Without it, only the hand and its five words are drawn.
 */
export function Hand({ threads = false }: { threads?: boolean }) {
  const names = fiveThings.items.map((i) => i.name);
  const note = questions.find((q) => q.id === fiveThings.questionId)?.question ?? "";
  const half = note.indexOf(" ", note.length / 2);
  const label =
    `An open hand with one word at each fingertip: ${names.join(", ")}.` +
    (threads ? ` A line runs from each to a note above the palm: “${note}”` : "");

  return (
    <svg
      className="hand"
      viewBox={threads ? "0 0 480 540" : "0 130 480 410"}
      role="img"
      aria-label={label}
      data-draw={threads ? "" : undefined}
    >
      {threads && (
        <>
          <g className="hand__threads">
            {words.map((w, i) => (
              <path key={names[i]} d={w.line} pathLength={1} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </g>
          <g className="hand__note">
            <rect className="hand__paper" x="92" y="14" width="296" height="86" rx="4" />
            <rect className="hand__paper hand__paper--done" x="92" y="14" width="296" height="86" rx="4" />
            {[note.slice(0, half), note.slice(half + 1)].map((line, i) => (
              <text key={line} x="240" y={50 + i * 29} textAnchor="middle">
                {line}
              </text>
            ))}
          </g>
        </>
      )}
      <g className="hand__outline">
        {fingers.map(({ from, tip, width }, i) => (
          <line key={i} x1={from[0]} y1={from[1]} x2={tip[0]} y2={tip[1]} strokeWidth={width + FINGER_OUTLINE} />
        ))}
        <path d={palm} strokeWidth={FINGER_OUTLINE} />
      </g>
      <g className="hand__fill">
        {fingers.map(({ from, tip, width }, i) => (
          <line key={i} x1={from[0]} y1={from[1]} x2={tip[0]} y2={tip[1]} strokeWidth={width} />
        ))}
        <path d={palm} strokeWidth="0" />
      </g>
      <g className="hand__crease">
        <path d="M196 428 Q240 398 308 418" />
        <path d="M200 446 Q250 432 300 452" />
        <path d="M206 410 Q196 470 232 520" />
      </g>
      <g className="hand__words">
        {words.map((w, i) => (
          <text key={names[i]} x={w.at[0]} y={w.at[1]} textAnchor="middle">
            {names[i]}
          </text>
        ))}
      </g>
    </svg>
  );
}
