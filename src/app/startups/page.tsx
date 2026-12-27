import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { EndStep, MoreLink, StatusLabel } from "@/components/ui";
import { RoundTable } from "@/components/visuals/Circles";
import { studio } from "@/content/offers";
import { startupsPage as copy } from "@/content/startups";
import { joinLink } from "@/content/topics";
import { pageMetadata } from "@/lib/metadata";
import { getOffer, offerState, studioToday } from "@/lib/offers";

export const metadata = pageMetadata("startups");

export default function StartupsPage() {
  const { canApply, webinarAhead, facts } = studioToday();
  return (
    <PageShell>
      <section className="container opening">
        <p className="opening__labels">
          <strong>{copy.label}</strong>
        </p>
        <h1 className="opening__heading">{copy.heading}</h1>
        <p className="opening__text">{copy.text}</p>
        <div className="cta-row">
          <CtaLink href={studio.url} label={copy.visit} event="program_button" eventId="studio" />
          <CtaLink {...copy.looking} variant="secondary" event="initiative_visited" eventId="incubator" />
        </div>
      </section>

      <section className="plum" aria-labelledby="studio-heading">
        <div className="container studio">
          <div className="studio__top">
            <div>
              <StatusLabel label={offerState(getOffer("studio")).label} />
              <h2 id="studio-heading" className="heading heading--large">
                {copy.studio.heading}
              </h2>
              <p className="lead">{copy.studio.text}</p>
              <ul className="plum__facts">
                {facts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="small">{copy.studio.fee}</p>
              <div className="cta-row">
                {canApply && (
                  <CtaLink href={studio.applyUrl} label="Apply" variant="light" event="program_button" eventId="studio_apply" />
                )}
                {webinarAhead && (
                  <CtaLink
                    href={studio.webinar.url}
                    label="Register for the webinar"
                    variant={canApply ? "quiet" : "light"}
                    event="program_button"
                    eventId="studio_webinar"
                  />
                )}
                <CtaLink
                  href={studio.joinUrl}
                  label={copy.experts.button}
                  variant="quiet"
                  event="program_button"
                  eventId="studio_join"
                />
              </div>
            </div>
            <RoundTable />
          </div>
          <div className="studio__tracks">
            {copy.studio.tracks.map(({ name, text, goal }) => (
              <div key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
                <p>
                  Goal: <strong>{goal}</strong>
                </p>
              </div>
            ))}
            <div>
              <h3>The three cohorts</h3>
              <ul>
                {studio.cohorts.map(({ name, lead, url }) => (
                  <li key={name}>
                    <a href={url}>{name}</a>, led by {lead}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container band" aria-labelledby="gully-heading">
        <h2 id="gully-heading" className="heading">
          {copy.gully.heading}
        </h2>
        <p className="lead">{copy.gully.text}</p>
        <ol className="gully">
          {copy.gully.steps.map(({ name, level, items }, i) => (
            <li key={name} style={{ "--i": i } as React.CSSProperties}>
              <p className="example">{level}</p>
              <h3>{name}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="tinted band" aria-labelledby="today-heading">
        <div className="container">
          <h2 id="today-heading" className="heading">
            {copy.today.heading}
          </h2>
          <dl className="pairs pairs--wide">
            {copy.today.items.map(({ say, text, link }) => (
              <div key={say}>
                <dt>{say}</dt>
                <dd>
                  {text} <a href={link.href}>{link.label}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container band split" aria-label="The Launch Program and the Kendra">
        {[copy.launch, copy.desk].map(({ heading, text, link }) => (
          <div key={heading}>
            <h2 className="heading">{heading}</h2>
            <p>{text}</p>
            <MoreLink href={link.href}>{link.label}</MoreLink>
          </div>
        ))}
      </section>

      <section className="container band" aria-labelledby="experts-heading">
        <h2 id="experts-heading" className="heading">
          {copy.experts.heading}
        </h2>
        <p className="lead">{copy.experts.text}</p>
        <CtaLink
          href={studio.joinUrl}
          label={copy.experts.button}
          variant="secondary"
          event="program_button"
          eventId="studio_join"
        />
      </section>

      <EndStep text={copy.end} button={{ label: "Tell us about your venture", href: joinLink("startup") }} />
    </PageShell>
  );
}
