import { Faq } from "@/components/Faq";
import { PageShell } from "@/components/PageShell";
import { Team } from "@/components/Team";
import { CtaLink } from "@/components/CtaLink";
import { EndStep, FactsChecked, MoreLink, StatusLabel } from "@/components/ui";
import { Hand } from "@/components/visuals/Hand";
import { Tree } from "@/components/visuals/Tree";
import { getBrand } from "@/config/brands";
import { aboutPage as copy, tree } from "@/content/about";
import { faqs } from "@/content/faqs";
import { fiveThings } from "@/content/home";
import { hopes, initiativePages } from "@/content/initiatives";
import { offers } from "@/content/offers";
import { inclusion, principles, process } from "@/content/sections";
import { thereNow } from "@/lib/initiatives";
import { pageMetadata } from "@/lib/metadata";
import { type LabelId, offerState } from "@/lib/offers";
import { JsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata("about");

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") },
  })),
};

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={[faqData]} />
      <section className="container opening">
        <h1 className="opening__heading">{copy.heading}</h1>
        <p className="opening__text">{copy.text}</p>
      </section>

      <section className="container band five five--still" aria-labelledby="five-heading">
        <Hand />
        <div>
          <h2 id="five-heading" className="heading">
            {fiveThings.heading}
          </h2>
          <p className="lead">{fiveThings.text}</p>
          <dl className="pairs">
            {fiveThings.items.map(({ name, about }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{about}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="tinted band" aria-labelledby="tree-heading">
        <div className="container">
          <h2 id="tree-heading" className="heading heading--large">
            {copy.tree.heading}
          </h2>
          <p className="lead">{copy.tree.text}</p>
          <div className="tree-with-list">
            <Tree />
            <dl className="tree-list">
              {tree.map(({ part, meaning }) => (
                <div key={part}>
                  <dt>{part}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container band" aria-labelledby="seven-heading">
        <h2 id="seven-heading" className="heading">
          {copy.streams.heading}
        </h2>
        <p className="reading">
          {copy.streams.before} They are{" "}
          {initiativePages.map(({ id }, i) => (
            <span key={id}>
              <a href={getBrand(id).page}>{getBrand(id).name}</a>
              {i < initiativePages.length - 1 ? ", " : " "}
            </span>
          ))}
          and {getBrand("sasarjan").name}.
        </p>
        <MoreLink href="/together">{copy.streams.link}</MoreLink>
      </section>

      <Today />

      <section id="how-we-work" className="container band" aria-labelledby="work-heading">
        <h2 id="work-heading" className="heading">
          {process.heading}
        </h2>
        <p className="lead">{process.lead}</p>
        <ol className="numbered numbered--wide">
          {process.steps.map(({ title, text }) => (
            <li key={title}>
              <h3 className="small-heading">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="small">{process.note}</p>
      </section>

      <section id="principles" className="container band split" aria-labelledby="principles-heading">
        <div>
          <h2 id="principles-heading" className="heading">
            {principles.heading}
          </h2>
          <p className="lead">{principles.lead}</p>
          <p className="small">{principles.note}</p>
        </div>
        <dl className="pairs">
          {principles.items.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="inclusion" className="container band split" aria-labelledby="inclusion-heading">
        <div>
          <h2 id="inclusion-heading" className="heading">
            {inclusion.heading}
          </h2>
          <p>{inclusion.body}</p>
        </div>
        <div>
          <h3 className="small-heading">{inclusion.commitmentsHeading}</h3>
          <ul className="bullets">
            {inclusion.commitments.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="small">{inclusion.note}</p>
        </div>
      </section>

      <div className="tinted band">
        <div className="container split">
          {([["organisations", copy.organisations], ["support", copy.support]] as const).map(([id, part]) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="stand-with">
              <h2 id={`${id}-heading`} className="heading">
                {part.heading}
              </h2>
              <p>{part.text}</p>
              <CtaLink {...part.button} />
            </section>
          ))}
        </div>
      </div>

      <Team />
      <Faq />
      <EndStep button={{ label: copy.end.button, href: copy.end.href }} showEmail />
    </PageShell>
  );
}

/** What is open, being prepared and hoped for, from offers.ts and initiatives.ts. */
function Today() {
  const own = offers
    .filter((o) => o.id !== "studio" && o.status !== "hidden") // the Studio is listed with Incubator.in
    .map((o) => ({ label: offerState(o).label, text: o.title, href: offerPage[o.id] ?? "/programs" }));
  const withLabel = (page: (typeof initiativePages)[number], label: LabelId) =>
    thereNow(page.page)
      .filter((t) => t.label === label)
      .map((t) => t.title)
      .join(", ");
  return (
    <section className="tinted band" id="today" aria-labelledby="today-heading">
      <div className="container">
        <h2 id="today-heading" className="heading">
          {copy.today.heading}
        </h2>
        <p className="lead">{copy.today.text}</p>
        <div className="today">
          {(["open", "prepared", "hope"] as const).map((label) => (
            <div key={label}>
              <h3>
                <StatusLabel label={label} />
              </h3>
              <ul>
                {own
                  .filter((o) => o.label === label)
                  .map(({ text, href }) => (
                    <li key={text}>
                      <a href={href}>{text}</a>
                    </li>
                  ))}
                {initiativePages.map((page) => {
                  const titles = withLabel(page, label);
                  const { name, page: href } = getBrand(page.id);
                  return titles ? (
                    <li key={page.id}>
                      <a href={href}>{name}</a>
                      <span className="today__items">{titles}</span>
                    </li>
                  ) : null;
                })}
                {label === "hope" && hopes.map((text) => <li key={text}>{text}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <FactsChecked />
      </div>
    </section>
  );
}

const offerPage: Record<string, string> = {
  openminds: "/openminds",
  sprint: "/programs#sprint",
  internship: "/programs#internship",
  "launch-program": "/programs#launch-program",
  "kendra-university": "/kendra/universities",
  "kendra-space": "/kendra",
};
