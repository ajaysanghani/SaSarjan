import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { Answers, EndStep, MoreLink, StatusLabel } from "@/components/ui";
import { FloorPlan, Plan, RoomList } from "@/components/visuals/FloorPlan";
import { kendraPage as copy, kendraSizes } from "@/content/kendra";
import { questions } from "@/content/questions";
import { joinLink } from "@/content/topics";
import { pageMetadata } from "@/lib/metadata";
import { getOffer, offerState } from "@/lib/offers";

export const metadata = pageMetadata("kendra");

const feet = (n: number) => n.toLocaleString("en-IN");

export default function KendraPage() {
  const offer = getOffer("kendra-space");
  const button = { label: offer.openLabel, href: joinLink("kendra-space") };
  return (
    <PageShell>
      <section className="container opening">
        <p className="opening__labels">
          <strong>Bharat SaSarjan Kendra</strong> <StatusLabel label={offerState(offer).label} />
        </p>
        <h1 className="opening__heading">{copy.heading}</h1>
        <p className="opening__text">{copy.text}</p>
        <div className="cta-row">
          <CtaLink href="#plan" label={copy.see} />
          <CtaLink {...button} variant="secondary" event="program_button" eventId="kendra-space" />
        </div>
      </section>

      <section id="plan" className="tinted band" aria-labelledby="plan-heading">
        <div className="container">
          <h2 id="plan-heading" className="heading">
            {copy.plan.heading}
          </h2>
          <p className="example">{copy.plan.note}</p>
          <div className="js-only">
            <FloorPlan sizes={kendraSizes} label={copy.plan.slider} />
          </div>
          <noscript>
            <div className="plans">
              {kendraSizes.map((size) => (
                <div key={size.name}>
                  <Plan size={size} area={size.to} />
                  <h3 className="small-heading">
                    {size.name}, {size.meaning}
                  </h3>
                  <RoomList size={size} />
                </div>
              ))}
            </div>
          </noscript>
          <dl className="pairs">
            {kendraSizes.map(({ name, meaning, from, to, suits }) => (
              <div key={name}>
                <dt>
                  {name}, {meaning}
                </dt>
                <dd>
                  {feet(from)} to {feet(to)} square feet. Could suit {suits}.
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container band" aria-labelledby="inside-heading">
        <h2 id="inside-heading" className="heading">
          {copy.inside.heading}
        </h2>
        <dl className="pairs pairs--wide">
          {copy.inside.groups.map(({ who, what, link }) => (
            <div key={who}>
              <dt>{who}</dt>
              <dd>
                {what} {link && <a href={link.href}>{link.label}</a>}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container band" aria-labelledby="museum-heading">
        <h2 id="museum-heading" className="heading">
          {copy.museum.heading}
        </h2>
        <p className="lead">{copy.museum.text}</p>
        <ul className="posters">
          {questions
            .filter((q) => q.poster)
            .map((q) => (
              <li key={q.id}>{q.question}</li>
            ))}
        </ul>
      </section>

      <section className="tinted band" aria-labelledby="day-heading">
        <div className="container">
          <h2 id="day-heading" className="heading">
            {copy.day.heading}
          </h2>
          <ol className="day">
            {copy.day.parts.map(({ when, what }) => (
              <li key={when}>
                <strong>{when}</strong> {what}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container band split" aria-labelledby="who-heading">
        <div>
          <h2 id="who-heading" className="heading">
            {copy.who.heading}
          </h2>
          <p>{copy.who.text}</p>
          <p className="small">{copy.who.university}</p>
          <MoreLink href="/kendra/universities">Read the invitation</MoreLink>
        </div>
        <div>
          <h2 className="heading">{copy.bring.heading}</h2>
          <div className="two-lists">
            {[copy.bring.you, copy.bring.us].map(({ heading, items }) => (
              <div key={heading}>
                <h3 className="small-heading">{heading}</h3>
                <ul className="bullets">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container band split" aria-label="How it begins, and questions people ask">
        <div>
          <h2 className="heading">{copy.begins.heading}</h2>
          <ol className="numbered">
            {copy.begins.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <p className="five__closing">{copy.begins.note}</p>
        </div>
        <div>
          <h2 className="heading">{copy.questions.heading}</h2>
          <Answers items={copy.questions.items} />
        </div>
      </section>

      <EndStep heading={copy.end} button={button} shareId="kendra" />
    </PageShell>
  );
}
