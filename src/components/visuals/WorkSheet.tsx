import { workSheet } from "@/content/visuals";

/** An almost empty certificate that fills with real work as it comes into view. */
export function WorkSheet() {
  return (
    <figure className="sheet" data-draw="">
      <figcaption className="sheet__label">{workSheet.label}</figcaption>
      <h2 className="sheet__heading">{workSheet.heading}</h2>
      <p className="sheet__before">{workSheet.before}</p>
      <ul>
        {workSheet.lines.map((line, i) => (
          <li key={line} style={{ "--i": i } as React.CSSProperties}>
            {line}
          </li>
        ))}
      </ul>
      <p className="sheet__last">{workSheet.last}</p>
    </figure>
  );
}
