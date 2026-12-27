import { getBrand } from "@/config/brands";
import { initiatives } from "@/content/initiatives";
import { togetherPage } from "@/content/together";

/* The river runs down one column, in rows. In row k, stream k bends into the river and the river
   grows a little wider, while the streams still to come run past on either side. */
const last = Math.max(initiatives.length - 1, 1);
const offset = (k: number) => (k === 0 ? 0 : (k % 2 ? 1 : -1) * (8 + (37 * k) / last));
const halfWidth = (k: number) => (k < 0 ? 0.8 : 2 + (24 * k) / last);

/** The full river on /together. Drawn in full without a script; each row draws itself as it arrives. */
export function River() {
  return (
    <div className="river">
      <ol className="river__rows">
        {initiatives.map((initiative, k) => {
          const brand = getBrand(initiative.id);
          const before = halfWidth(k - 1);
          const after = halfWidth(k);
          return (
            <li key={brand.id} className="river__row" data-draw="">
              <svg
                className="river__water"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                {initiatives.slice(k + 1).map((later, n) => {
                  const x = 50 + offset(k + 1 + n);
                  return <path key={later.id} className="river__stream" d={`M${x} 0 V100`} />;
                })}
                {k > 0 && (
                  <path className="river__stream" d={`M${50 + offset(k)} 0 C${50 + offset(k)} 34 50 26 50 62`} />
                )}
                <path
                  className="river__body"
                  d={`M${50 - before} 0 C${50 - before} 40 ${50 - after} 36 ${50 - after} 70 V100 H${50 + after} V70
                     C${50 + after} 36 ${50 + before} 40 ${50 + before} 0Z`}
                />
              </svg>
              <div className="river__text">
                <h3 className="river__name">
                  <a href={brand.id === "sasarjan" ? "/about" : brand.page}>{brand.name}</a>
                </h3>
                <p className="shift">
                  <span className="shift__from">From {initiative.shift.from}</span>{" "}
                  <span className="shift__to">to {initiative.shift.to}</span>
                </p>
                <p>{initiative.river}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="river__mouth">
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path className="river__body" d="M0 120 C44 100 57.6 60 57.6 0 H182.4 C182.4 60 300 84 1000 60 V120Z" />
        </svg>
        <div className="river__sea">
          <p className="river__word">{togetherPage.river.name}</p>
          <p className="river__line">{togetherPage.river.line}</p>
        </div>
      </div>
    </div>
  );
}
