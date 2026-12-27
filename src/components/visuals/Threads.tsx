"use client";

import { useState } from "react";

type Props = {
  areas: { id: string; title: string; brands: string[] }[];
  brands: { id: string; name: string }[];
};

/** Areas and initiatives joined by threads, for wide screens. The full list below says the same. */
export function Threads({ areas, brands }: Props) {
  const [chosen, setChosen] = useState<string | null>(null);
  const y = (i: number, n: number) => ((i + 0.5) / n) * 100;
  const isLinked = (areaId: string, brandId: string) =>
    areas.find((a) => a.id === areaId)?.brands.includes(brandId) ?? false;
  const toggle = (id: string) => setChosen((c) => (c === id ? null : id));
  const areaLit = (id: string) => !chosen || chosen === id || isLinked(id, chosen);
  const brandLit = (id: string) => !chosen || chosen === id || isLinked(chosen, id);

  return (
    <div className="threads js-only">
      <ul className="threads__areas">
        {areas.map((a) => (
          <li key={a.id}>
            <button type="button" aria-pressed={chosen === a.id} data-lit={areaLit(a.id)} onClick={() => toggle(a.id)}>
              {a.title}
              {a.brands.length === 0 && <span className="threads__open">Still open</span>}
            </button>
          </li>
        ))}
      </ul>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {areas.flatMap((a, i) =>
          a.brands.map((b) => {
            const from = y(i, areas.length);
            const to = y(
              brands.findIndex((x) => x.id === b),
              brands.length,
            );
            return (
              <path
                key={a.id + b}
                d={`M0 ${from} C45 ${from} 55 ${to} 100 ${to}`}
                data-lit={chosen === a.id || chosen === b}
                data-faded={Boolean(chosen) && chosen !== a.id && chosen !== b}
              />
            );
          }),
        )}
      </svg>
      <ul className="threads__brands">
        {brands.map((b) => (
          <li key={b.id}>
            <button type="button" aria-pressed={chosen === b.id} data-lit={brandLit(b.id)} onClick={() => toggle(b.id)}>
              {b.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
