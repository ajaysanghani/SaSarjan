import { CtaLink } from "@/components/CtaLink";
import { OldAnchors } from "@/components/home/OldAnchors";
import { Wall } from "@/components/home/Wall";
import { PageShell } from "@/components/PageShell";
import { StoryList } from "@/components/StoryList";
import { MoreLink, StatusLabel } from "@/components/ui";
import { Hand } from "@/components/visuals/Hand";
import { Streams } from "@/components/visuals/Streams";
import { siteBrand } from "@/config/brands";
import { siteConfig } from "@/config/site";
import { bring, close, doors, fiveThings, hero, steps, streams, studioTeaser } from "@/content/home";
import { homeIntentions, shareAProblem } from "@/content/intentions";
import { programIds, studio } from "@/content/offers";
import { getOffer, lengthAndPrice, studioToday } from "@/lib/offers";
import { JsonLd, organisationData } from "@/lib/structured-data";

export default function Home() {
  const { facts } = studioToday();
  return (
    <PageShell>
      <OldAnchors />
      <JsonLd data={organisationData()} />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero__inner">
          <div>
            <p className="hero__idea">
              {siteConfig.name} (<span lang="hi">{siteBrand.hindiName}</span>): {siteConfig.idea}
            </p>
            <h1 id="hero-heading">{hero.heading}</h1>
          </div>
          <div>
            <p className="hero__text">{hero.text}</p>
            <p className="hero__who">{hero.who}</p>
            <div className="hero__buttons">
              <a className="btn btn--primary" href="#wall">
                {hero.primary}
              </a>
              <a className="btn btn--secondary" href="#bring">
                {hero.secondary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Wall />

      <section className="container band five" aria-labelledby="five-heading">
        <div className="five__intro">
          <h2 id="five-heading" className="heading">
            {fiveThings.heading}
          </h2>
          <p className="lead">{fiveThings.text}</p>
        </div>
        <Hand threads />
        <div className="five__example">
          <p className="example">{fiveThings.example}</p>
          <dl>
            {fiveThings.items.map(({ name, example }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{example}</dd>
              </div>
            ))}
          </dl>
          <p className="five__closing">{fiveThings.closing}</p>
        </div>
      </section>

      <section className="tinted band" aria-labelledby="streams-heading">
        <div className="container">
          <h2 id="streams-heading" className="heading heading--large">
            {streams.heading}
          </h2>
          <p className="lead">{streams.text}</p>
          <Streams />
          <div className="streams__end">
            <p>{streams.closing}</p>
            <MoreLink href="/together">{streams.link}</MoreLink>
          </div>
        </div>
      </section>

      <StoryList />

      <section className="container band" aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="heading">
          {steps.heading}
        </h2>
        <p className="lead">{steps.text}</p>
        <ol className="descent">
          {programIds.map((id, i) => {
            const offer = getOffer(id);
            return (
              <li key={id} style={{ "--i": i } as React.CSSProperties}>
                <h3>
                  <a href={`/programs#${id}`}>{offer.title}</a>
                </h3>
                <p className="descent__price">{lengthAndPrice(offer)}</p>
                <p>{steps.lines[id]}</p>
              </li>
            );
          })}
        </ol>
        <p className="small">{steps.note}</p>
        <MoreLink href="/programs">{steps.link}</MoreLink>
      </section>

      <section className="plum" aria-labelledby="studio-heading">
        <div className="container plum__inner">
          <div>
            <p className="plum__label">{studioTeaser.label}</p>
            <h2 id="studio-heading" className="heading heading--large">
              {studioTeaser.heading}
            </h2>
            <p className="lead">{studioTeaser.text}</p>
            <div className="cta-row">
              <CtaLink href={studio.url} label={studioTeaser.visit} variant="light" event="program_button" eventId="studio" />
              <a className="plum__link" href="/startups">
                {studioTeaser.more}
              </a>
            </div>
          </div>
          <ul className="plum__facts">
            {[...facts, studioTeaser.fee].map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
            <li>Cohorts: {studio.cohorts.map((c) => c.name).join(", ")}</li>
          </ul>
        </div>
      </section>

      <section className="container band" aria-label="A Bharat SaSarjan Kendra, on a campus or in your space">
        <StatusLabel label="prepared" />
        <div className="doors">
          <div className="doors__letter">
            <h2>{doors.campus.heading}</h2>
            <p>{doors.campus.text}</p>
            <MoreLink href="/kendra/universities">{doors.campus.link}</MoreLink>
          </div>
          <div className="doors__space">
            <ThreeSizes />
            <h2>{doors.space.heading}</h2>
            <p>{doors.space.text}</p>
            <MoreLink href="/kendra">{doors.space.link}</MoreLink>
          </div>
        </div>
      </section>

      <section id="bring" className="tinted band" aria-labelledby="bring-heading">
        <div className="container bring">
          <div>
            <h2 id="bring-heading" className="heading">
              {bring.heading}
            </h2>
            <p className="lead">{bring.text}</p>
          </div>
          <div>
            <ul className="lines lines--large">
              {homeIntentions.map(({ text, href, hint }) => (
                <li key={text}>
                  <a href={href}>{text}</a>
                  {hint && <span className="lines__hint">{hint}</span>}
                </li>
              ))}
            </ul>
            <MoreLink href="/join">{bring.more}</MoreLink>
          </div>
        </div>
      </section>

      <section className="container band close" aria-labelledby="close-heading">
        <div>
          <h2 id="close-heading" className="heading heading--large">
            {close.heading}
          </h2>
          <CtaLink {...shareAProblem} />
        </div>
        <div lang="hi" className="close__hindi">
          <p className="example">{close.hindi.label}</p>
          <h3>{close.hindi.heading}</h3>
          <p>{close.hindi.text}</p>
          <MoreLink href={shareAProblem.href}>{close.hindi.link}</MoreLink>
        </div>
      </section>
    </PageShell>
  );
}

/** One simple room at 1,000, 4,000 and 10,000 square feet, to true relative scale. */
function ThreeSizes() {
  const sizes = [1000, 4000, 10000];
  let x = 1;
  return (
    <svg
      className="three-sizes"
      viewBox="0 0 224 122"
      role="img"
      aria-label="One floor plan drawn at 1,000, 4,000 and 10,000 square feet, to scale"
    >
      {sizes.map((area) => {
        const side = Math.sqrt(area);
        const left = x;
        x += side + 13;
        return (
          <g key={area} transform={`translate(${left} ${101 - side})`}>
            <rect width={side} height={side} />
            <path d={`M${side * 0.58} 0 V${side * 0.62} M0 ${side * 0.62} H${side * 0.4} M${side * 0.58} ${side * 0.32} H${side}`} />
            <text x={side / 2} y={side + 14} textAnchor="middle">
              {area.toLocaleString("en-IN")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
