import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { MoreLink, StatusLabel } from "@/components/ui";
import { Tree } from "@/components/visuals/Tree";
import { TreeReadings } from "@/components/visuals/TreeReadings";
import { getBrand } from "@/config/brands";
import { siteConfig } from "@/config/site";
import { tree } from "@/content/about";
import { joinLink } from "@/content/topics";
import { universitiesPage as copy } from "@/content/universities";
import { pageMetadata } from "@/lib/metadata";
import { getOffer } from "@/lib/offers";

export const metadata = pageMetadata("universities");

export default function UniversitiesPage() {
  const { contactEmail } = siteConfig;
  const readings = (
    <table className="reading-table">
      <thead>
        <tr>
          <th scope="col">The tree</th>
          <th scope="col">Students</th>
          <th scope="col">Faculty</th>
          <th scope="col">The university</th>
        </tr>
      </thead>
      <tbody>
        {tree.map((t) => (
          <tr key={t.part}>
            <th scope="row">
              {t.part}, {t.meaning}
            </th>
            <td>{t.students}</td>
            <td>{t.faculty}</td>
            <td>{t.university}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <PageShell className="letter">
      <article className="letter__paper">
        <header>
          <p className="example">{copy.label}</p>
          <h1>{copy.heading}</h1>
          <p className="letter__lead">{copy.text}</p>
          <p className="letter__note">{copy.note}</p>
        </header>

        <section>
          <h2>{copy.why.heading}</h2>
          <p>{copy.why.text}</p>
        </section>

        <section>
          <h2>{copy.begin.heading}</h2>
          <p>{copy.begin.text}</p>
          <ul className="letter__lines">
            {copy.begin.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <MoreLink href="/openminds">{copy.begin.link}</MoreLink>
        </section>

        <section className="letter__tree">
          <h2>{copy.tree.heading}</h2>
          <div className="js-only screen-only tree-with-list">
            <Tree />
            <TreeReadings />
          </div>
          {/* The same words as a table, for print and for browsers without JavaScript. */}
          <div className="nojs-show print-only">{readings}</div>
        </section>

        <section>
          <h2>{copy.doors.heading}</h2>
          <p>{copy.doors.text}</p>
          <ul className="letter__doors">
            {copy.doors.items.map(({ title, text, brand }) => (
              <li key={brand}>
                <h3>{title}</h3>
                <p>
                  {text} <a href={getBrand(brand).page}>{getBrand(brand).name}</a>.
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{copy.home.heading}</h2>
          <StatusLabel label="prepared" />
          <p>{copy.home.text}</p>
          <ul className="letter__lines">
            {copy.home.lines.map(({ word, rest }) => (
              <li key={word}>
                <strong>{word}</strong> {rest}
              </li>
            ))}
          </ul>
          <MoreLink href="/kendra">{copy.home.link}</MoreLink>
        </section>

        <section>
          <h2>{copy.gentle.heading}</h2>
          <ol className="numbered">
            {copy.gentle.steps.map(({ title, text }) => (
              <li key={title}>
                <strong>{title}</strong> {text}
              </li>
            ))}
          </ol>
        </section>

        <footer>
          <p className="letter__lead">{copy.close.text}</p>
          <p className="letter__sign">
            {copy.close.signOff}
            <br />
            {copy.close.from}
          </p>
          <div className="end__row">
            <CtaLink
              href={joinLink("kendra-university")}
              label={getOffer("kendra-university").openLabel}
              event="program_button"
              eventId="kendra-university"
            />
            {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
          </div>
        </footer>
      </article>
    </PageShell>
  );
}
