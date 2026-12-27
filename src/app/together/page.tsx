import { Fragment } from "react";
import { PageShell } from "@/components/PageShell";
import { CtaLink } from "@/components/CtaLink";
import { EndStep } from "@/components/ui";
import { River } from "@/components/visuals/River";
import { getBrand } from "@/config/brands";
import { initiatives } from "@/content/initiatives";
import { togetherPage as copy } from "@/content/together";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("together");

/** Links to a brand's page, or shows only its name when that page is this one. */
function BrandName({ id }: { id: string }) {
  const { name, page } = getBrand(id);
  return page === "/together" ? <>{name}</> : <a href={page}>{name}</a>;
}

export default function TogetherPage() {
  return (
    <PageShell>
      <section className="container opening opening--essay">
        <h1 className="opening__heading">{copy.heading}</h1>
        {copy.opening.map((p) => (
          <p key={p} className="opening__text">
            {p}
          </p>
        ))}
      </section>

      <section className="container essay" aria-labelledby="see-heading">
        <h2 id="see-heading" className="heading">
          {copy.see.heading}
        </h2>
        {copy.see.text.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <section className="container" aria-labelledby="river-heading">
        <h2 id="river-heading" className="sr-only">
          {copy.river.heading}
        </h2>
        <River />
      </section>

      <section className="container band split split--late" aria-labelledby="meet-heading">
        <div>
          <p className="example">{copy.meet.label}</p>
          <h2 id="meet-heading" className="heading">
            {copy.meet.heading}
          </h2>
          <p className="lead">{copy.meet.text}</p>
        </div>
        <div>
          <ol className="numbered numbered--story">
            {copy.meet.steps.map(({ brand, text }) => (
              <li key={brand}>
                <p className="numbered__who">
                  <BrandName id={brand} />
                </p>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="five__closing">{copy.meet.closing}</p>
        </div>
      </section>

      <section className="tinted band" aria-labelledby="asha-heading">
        <div className="container asha">
          <p className="example">{copy.asha.label}</p>
          <h2 id="asha-heading" className="heading">
            {copy.asha.heading}
          </h2>
          <p className="asha__story">
            {copy.asha.story.split(/\{([\w-]+)\}/).map((part, i) =>
              // Odd parts are the brand ids that were in braces.
              i % 2 ? <BrandName key={i} id={part} /> : <Fragment key={i}>{part}</Fragment>,
            )}
          </p>
        </div>
      </section>

      <section className="container band" aria-labelledby="waters-heading">
        <h2 id="waters-heading" className="heading">
          {copy.waters.heading}
        </h2>
        <ul className="waters">
          {copy.waters.items.map(({ name, text, brands }) => (
            <li key={name}>
              <p className="waters__line">
                <strong>{name}</strong>, {text}
              </p>
              {brands.length > 0 ? (
                <p className="waters__who">
                  {brands.map((id, i) => (
                    <Fragment key={id}>
                      {i > 0 && ", "}
                      <BrandName id={id} />
                    </Fragment>
                  ))}
                </p>
              ) : (
                <div className="waters__who">
                  <p>{copy.waters.open}</p>
                  <CtaLink {...copy.waters.button} variant="secondary" />
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="find-your-place" className="tinted band" aria-labelledby="place-heading">
        <div className="container">
          <h2 id="place-heading" className="heading">
            {copy.place.heading}
          </h2>
          <ul className="lines lines--large">
            {initiatives.map(({ id, findYourPlace }) => (
              <li key={id}>
                <a href={findYourPlace.href ?? getBrand(id).page}>{findYourPlace.text}</a>
                <span className="lines__hint">{getBrand(id).name}</span>
              </li>
            ))}
          </ul>
          <p className="small">{copy.place.note}</p>
        </div>
      </section>

      <EndStep heading={copy.end.text} button={{ label: copy.end.button, href: copy.end.href }} shareId="together" />
    </PageShell>
  );
}
