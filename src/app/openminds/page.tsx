import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { EndStep, MoreLink, StatusLabel } from "@/components/ui";
import { Cushions } from "@/components/visuals/Circles";
import { programAges } from "@/content/offers";
import { openmindsPage as copy } from "@/content/openminds";
import { joinLink } from "@/content/topics";
import { pageMetadata } from "@/lib/metadata";
import { getOffer, offerState, priceText } from "@/lib/offers";

export const metadata = pageMetadata("openminds");

export default function OpenMindsPage() {
  const offer = getOffer("openminds");
  const button = { label: offer.openLabel, href: joinLink("openminds") };
  return (
    <PageShell>
      <section className="container split split--middle opening-split">
        <div>
          <p className="opening__labels">
            <strong>OpenMinds Club</strong> <span>{priceText(offer)}</span> <StatusLabel label={offerState(offer).label} />
          </p>
          <h1 className="opening__heading">{copy.heading}</h1>
          <p className="opening__text">
            SahaChintan (<span lang="hi">सह-चिंतन</span>) {copy.intro}
          </p>
          <CtaLink {...button} event="program_button" eventId="openminds" />
          <p className="opening__small small">{programAges}</p>
        </div>
        <Cushions empty={copy.empty} />
      </section>

      <section className="tinted band" aria-labelledby="potluck-heading">
        <div className="container split">
          <div>
            <h2 id="potluck-heading" className="heading">
              {copy.potluck.heading}
            </h2>
            <p className="lead">{copy.potluck.text}</p>
          </div>
          <dl className="pairs">
            {copy.potluck.items.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container band" aria-labelledby="evening-heading">
        <h2 id="evening-heading" className="heading">
          {copy.evening.heading}
        </h2>
        <p className="small">{copy.evening.note}</p>
        <ol className="evening">
          {copy.evening.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="container band" aria-labelledby="openers-heading">
        <h2 id="openers-heading" className="example">
          {copy.questions.heading}
        </h2>
        <ul className="openers">
          {copy.questions.items.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </section>

      <section className="container band split" aria-label="Start a circle, and where it can lead">
        <div>
          <h2 className="heading">{copy.start.heading}</h2>
          <p>{copy.start.text}</p>
          <p className="link-row">
            <MoreLink href="/kendra/universities">{copy.start.campus}</MoreLink>
            <MoreLink href={button.href}>{copy.start.neighbourhood}</MoreLink>
          </p>
        </div>
        <div>
          <h2 className="heading">{copy.lead.heading}</h2>
          <p>{copy.lead.text}</p>
          <ul className="lines">
            {copy.lead.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <p className="small">
            {copy.lead.note} <a href="/programs">{copy.lead.noteLink}</a>
          </p>
        </div>
      </section>

      <EndStep heading="There is an empty cushion." button={button} shareId="openminds" />
    </PageShell>
  );
}
