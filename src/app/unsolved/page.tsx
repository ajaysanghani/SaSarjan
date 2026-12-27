import { PageShell } from "@/components/PageShell";
import { EndStep, MoreLink } from "@/components/ui";
import { Seed } from "@/components/visuals/Seeds";
import { Threads } from "@/components/visuals/Threads";
import { getBrand } from "@/config/brands";
import { focusAreas } from "@/content/focus-areas";
import { initiatives } from "@/content/initiatives";
import { shareAProblem } from "@/content/intentions";
import { stillOpen } from "@/content/questions";
import { joinLink } from "@/content/topics";
import { unsolvedPage as copy } from "@/content/unsolved";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("unsolved");

export default function UnsolvedPage() {
  return (
    <PageShell>
      <section className="container opening">
        <h1 className="opening__heading">{copy.heading}</h1>
        <p className="opening__text">{copy.text}</p>
      </section>

      <section className="container threads-section js-only" aria-labelledby="threads-heading">
        <h2 id="threads-heading" className="heading">
          {copy.threads.heading}
        </h2>
        <p>{copy.threads.text}</p>
        <Threads
          areas={focusAreas.map(({ id, title, links }) => ({
            id,
            title,
            brands: [...new Set(links.map((l) => l.brand))],
          }))}
          brands={initiatives.map(({ id }) => ({ id, name: getBrand(id).name }))}
        />
      </section>

      <section className="tinted band" aria-labelledby="areas-heading">
        <div className="container">
          <h2 id="areas-heading" className="heading">
            {copy.areas.heading}
          </h2>
          <ol className="areas">
            {focusAreas.map((area) => (
              <li key={area.id} id={area.id} className={`area area-tint-${area.tint}`}>
                <div>
                  <p className="area__title">{area.title}</p>
                  <h3>{area.question}</h3>
                </div>
                <div>
                  <p>{area.description}</p>
                  <p className="area__examples">{area.examples.join(", ")}</p>
                  {area.links.length > 0 ? (
                    <ul className="area__links">
                      {area.links.map(({ brand, label, href }) => {
                        const { name, page } = getBrand(brand);
                        return (
                          <li key={label ?? name}>
                            <a href={href ?? page}>{label ?? name}</a>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <div className="area__open">
                      <p>
                        <strong>{stillOpen.label}.</strong> {stillOpen.text}
                      </p>
                      <MoreLink href={joinLink("share-a-problem")}>{copy.areas.open}</MoreLink>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container band" aria-labelledby="how-heading">
        <h2 id="how-heading" className="heading">
          {copy.how.heading}
        </h2>
        <ol className="seed-steps">
          {copy.how.steps.map(({ word, rest }, i) => (
            <li key={word}>
              <Seed step={i} />
              <p>
                <strong>{word}</strong> {rest}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <EndStep heading={copy.end} button={shareAProblem} />
    </PageShell>
  );
}
