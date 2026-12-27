import type { Metadata } from "next";
import { CtaLink } from "@/components/CtaLink";
import { PageShell } from "@/components/PageShell";
import { StoryList } from "@/components/StoryList";
import { FactsChecked, MoreLink, ShareOnWhatsApp, StatusLabel } from "@/components/ui";
import { visuals } from "@/components/visuals";
import { getBrand } from "@/config/brands";
import { initiativePages, initiatives } from "@/content/initiatives";
import { thereNow } from "@/lib/initiatives";
import { pageMetadata } from "@/lib/metadata";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => initiativePages.map(({ id }) => ({ slug: id }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return pageMetadata((await params).slug);
}

export default async function InitiativePage({ params }: Params) {
  const { slug } = await params;
  const { page, shift } = initiativePages.find((i) => i.id === slug)!; // dynamicParams is false
  const brand = getBrand(slug);
  const Visual = page.visual ? visuals[page.visual] : null;
  const now = thereNow(page);
  const index = initiatives.findIndex((i) => i.id === slug);
  const previous = initiatives[index - 1];
  const next = initiatives[index + 1];
  const visit = { href: brand.website, label: page.button, event: "initiative_visited", eventId: slug } as const;

  return (
    <PageShell className={`initiative initiative--${slug}`}>
      <section className="container opening">
        <p className="initiative__name">
          <strong>{brand.name}</strong> {brand.line}
        </p>
        <h1 className="opening__heading">{page.question}</h1>
        <p className="opening__text">{page.opening}</p>
        <CtaLink {...visit} />
      </section>

      {Visual && (
        <div className="container band initiative__visual">
          <Visual />
        </div>
      )}

      <section className="container band" aria-label="The change it works towards">
        <p className="shift shift--large">
          <span className="shift__from">From {shift.from}</span> <span className="shift__to">to {shift.to}</span>
        </p>
      </section>

      <section className="tinted band" aria-labelledby="now-heading">
        <div className="container split">
          <div>
            <h2 id="now-heading" className="heading">
              What is there now
            </h2>
            <FactsChecked />
            <p className="initiative__for">
              <strong>Who it is for.</strong> {page.whoFor}
            </p>
          </div>
          <div>
            {(["open", "prepared", "hope"] as const).map((label) => {
              const items = now.filter((t) => t.label === label);
              if (items.length === 0) return null;
              return (
                <div key={label} className="now">
                  <h3>
                    <StatusLabel label={label} />
                  </h3>
                  <ul>
                    {items.map(({ title, text, url, when }) => (
                      <li key={title}>
                        <strong>{url ? <a href={url}>{title}</a> : title}</strong>: {text} {when}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container band week" aria-labelledby="week-heading">
        <h2 id="week-heading" className="example">
          One thing to do this week
        </h2>
        <p>{page.thisWeek}</p>
      </section>

      <StoryList initiative={slug} />

      <section className="container band" aria-labelledby="place-heading">
        <h2 id="place-heading" className="heading">
          Its place in the river
        </h2>
        <dl className="pairs place">
          <div>
            <dt>Receives</dt>
            <dd>
              <Linked text={page.receives.text} ids={page.receives.from} />
            </dd>
          </div>
          <div>
            <dt>Passes on</dt>
            <dd>
              <Linked text={page.passesOn.text} ids={page.passesOn.to} />
            </dd>
          </div>
        </dl>
        <MoreLink href="/together">See all seven together</MoreLink>
        {page.programs?.map(({ text, href, label }) => (
          <p key={href} className="initiative__program">
            {text} <a href={href}>{label}</a>
          </p>
        ))}
      </section>

      <section className="end">
        <div className="container end__inner">
          <p className="end__heading">{brand.line}</p>
          <div className="end__row">
            <div>
              <CtaLink {...visit} />
              <p className="end__address">{new URL(brand.website).host.replace(/^www\./, "")}</p>
            </div>
            <ShareOnWhatsApp pageId={slug} />
          </div>
          {page.footNote && <p className="end__note">{page.footNote}</p>}
        </div>
      </section>

      <nav className="container neighbours" aria-label="Other initiatives">
        {previous && (
          <a href={getBrand(previous.id).page} rel="prev">
            <span>Before</span> {getBrand(previous.id).name}
          </a>
        )}
        {next && (
          <a href={getBrand(next.id).page} rel="next">
            <span>Next</span> {getBrand(next.id).name}
          </a>
        )}
      </nav>
    </PageShell>
  );
}

/** Turns each named initiative inside a sentence into a link to its page. */
function Linked({ text, ids }: { text: string; ids: string[] }) {
  const targets = ids.map(getBrand);
  if (targets.length === 0) return <>{text}</>;
  const names = targets.map((b) => b.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  return (
    <>
      {text.split(new RegExp(`(${names})`)).map((part, i) => {
        const target = targets.find((b) => b.name === part);
        return target ? (
          <a key={i} href={target.page}>
            {part}
          </a>
        ) : (
          part
        );
      })}
    </>
  );
}
