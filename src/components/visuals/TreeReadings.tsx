"use client";

import { useState } from "react";
import { tree } from "@/content/about";

const readers = [
  { id: "students", label: "Students" },
  { id: "faculty", label: "Faculty" },
  { id: "university", label: "The university" },
] as const;

/** Buttons that change the text beside the tree. The page shows a table when there is no script. */
export function TreeReadings() {
  const [reader, setReader] = useState<(typeof readers)[number]["id"]>("students");
  return (
    <div className="readings">
      <div className="readings__choice" role="group" aria-label="Read the tree for">
        {readers.map((r) => (
          <button key={r.id} type="button" aria-pressed={reader === r.id} onClick={() => setReader(r.id)}>
            {r.label}
          </button>
        ))}
      </div>
      <dl className="tree-list" aria-live="polite">
        {tree.map((t) => (
          <div key={t.part}>
            <dt>
              {t.part} <span>{t.meaning}</span>
            </dt>
            <dd>{t[reader]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
