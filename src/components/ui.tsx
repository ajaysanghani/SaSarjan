import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { factsChecked } from "@/content/offers";
import { type LabelId, dateText, labels } from "@/lib/offers";
import { getPage } from "@/content/pages";
import { pageUrl } from "@/lib/metadata";
import { CtaLink } from "./CtaLink";

/** Small shared pieces: labels, text links, the closing step of a page. */

/** "Open now", "Being prepared" or "Our hope". Always words, never colour alone. */
export function StatusLabel({ label }: { label: LabelId }) {
  return <span className={`status status--${label}`}>{labels[label]}</span>;
}

export function FactsChecked() {
  return <p className="checked">Last checked: {dateText(factsChecked)}</p>;
}

/** A quiet text link with an arrow. */
export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="more" href={href}>
      {children}
      <ArrowRight className="more__icon" aria-hidden="true" focusable="false" />
    </a>
  );
}

/** A plain wa.me link with the page's title and address. No script. */
export function ShareOnWhatsApp({ pageId }: { pageId: string }) {
  const { share, path } = getPage(pageId);
  const text = `${share} ${pageUrl(path)}`;
  return (
    <a className="more more--quiet" href={`https://wa.me/?text=${encodeURIComponent(text)}`}>
      Share on WhatsApp
    </a>
  );
}

/** The last section of a page: one next step. */
export function EndStep({
  heading,
  text,
  button,
  shareId,
  showEmail = false,
}: {
  heading?: string;
  text?: string;
  button: { label: string; href: string };
  shareId?: string;
  showEmail?: boolean;
}) {
  const { contactEmail } = siteConfig;
  return (
    <section className="end">
      <div className="container end__inner">
        {heading && <h2 className="end__heading">{heading}</h2>}
        {text && <p className="end__text">{text}</p>}
        <div className="end__row">
          <CtaLink {...button} />
          {showEmail && contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
          {shareId && <ShareOnWhatsApp pageId={shareId} />}
        </div>
      </div>
    </section>
  );
}

/** Questions and answers as readable text. */
export function Answers({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="answers">
      {items.map(({ q, a }) => (
        <div key={q}>
          <dt>{q}</dt>
          <dd>{a}</dd>
        </div>
      ))}
    </dl>
  );
}
