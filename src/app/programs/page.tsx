import { Fragment } from "react";
import { PageShell } from "@/components/PageShell";
import { ProgramButton } from "@/components/ProgramButton";
import { Answers, EndStep, MoreLink } from "@/components/ui";
import { Bank } from "@/components/visuals/Bank";
import { getBrand } from "@/config/brands";
import { programAges } from "@/content/offers";
import { programsPage as copy } from "@/content/programs";
import { pageMetadata } from "@/lib/metadata";
import { getOffer, lengthAndPrice, offerNote, priceText } from "@/lib/offers";

export const metadata = pageMetadata("programs");

export default function ProgramsPage() {
  // A program switched to "hidden" in offers.ts disappears from the page.
  const steps = copy.steps.map((s) => ({ ...s, offer: getOffer(s.offerId) })).filter((s) => s.offer.status !== "hidden");
  const shown = new Set(steps.map((s) => s.offerId));

  return (
    <PageShell>
      <section className="container opening">
        <h1 className="opening__heading">{copy.heading}</h1>
        <p className="opening__text">{copy.text}</p>
        <p className="opening__small">
          {copy.runBy.before}{" "}
          {copy.runBy.brands.map(getBrand).map(({ id, name, page }, i) => (
            <Fragment key={id}>
              {i > 0 && " and "}
              <a href={page}>{name}</a>
            </Fragment>
          ))}
          .
        </p>
      </section>

      <nav className="riverbank" aria-label="The four steps">
        <ol>
          {steps.map(({ offerId, offer }) => (
            <li key={offerId}>
              <a href={`#${offerId}`}>
                <Bank step={offerId} />
                <span className="riverbank__text">
                  <span className="riverbank__name">{offer.title}</span>
                  <span>{lengthAndPrice(offer)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {steps.map(({ offerId, offer, ...step }) => {
        const note = offerNote(offer);
        return (
          <section key={offerId} id={offerId} className="program" aria-labelledby={`${offerId}-heading`}>
            <div className="container program__inner">
              <div>
                <p className="program__name">{offer.title}</p>
                <p className="program__facts">
                  {[offer.days && `${offer.days} days. Virtual.`, `${priceText(offer)}.`].filter(Boolean).join(" ")}
                </p>
              </div>
              <div>
                <h2 id={`${offerId}-heading`} className="heading">
                  {step.heading}
                </h2>
                <p className="lead">{step.text}</p>
                <p className="program__leave">
                  You leave with: <strong>{step.leaveWith}</strong>.
                </p>
                {step.small && <p className="small">{step.small}</p>}
                {note && <p className="small">{note}</p>}
                <p className="small">{programAges}</p>
                <ProgramButton offer={offer} />
                {step.link && <MoreLink href={step.link.href}>{step.link.label}</MoreLink>}
              </div>
            </div>
          </section>
        );
      })}

      <section className="tinted band" aria-labelledby="discord-heading">
        <div className="container split">
          <div>
            <h2 id="discord-heading" className="heading">
              {copy.discord.heading}
            </h2>
            <p className="lead">{copy.discord.text}</p>
          </div>
          <ol className="numbered">
            {copy.discord.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container band" aria-labelledby="which-heading">
        <h2 id="which-heading" className="heading">
          {copy.which.heading}
        </h2>
        <ul className="lines lines--large">
          {copy.which.lines
            .filter((l) => shown.has(l.offerId))
            .map(({ text, offerId }) => (
              <li key={offerId}>
                <a href={`#${offerId}`}>{text}</a>
                <span className="lines__hint">{getOffer(offerId).title}</span>
              </li>
            ))}
        </ul>
        <p className="small">{copy.which.note}</p>
      </section>

      <section className="container band split" aria-labelledby="after-heading">
        <div>
          <h2 id="after-heading" className="heading">
            {copy.after.heading}
          </h2>
          <p>{copy.after.text}</p>
          <p className="link-row">
            {copy.after.links.map((l) => (
              <MoreLink key={l.href} href={l.href}>
                {l.label}
              </MoreLink>
            ))}
          </p>
        </div>
        <div>
          <h2 className="heading">{copy.questions.heading}</h2>
          <Answers items={copy.questions.items} />
        </div>
      </section>

      <EndStep heading={copy.end.heading} button={{ label: copy.end.button, href: copy.end.href }} shareId="programs" />
    </PageShell>
  );
}
