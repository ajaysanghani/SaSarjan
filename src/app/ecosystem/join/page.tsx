import { ShieldCheck } from "lucide-react";
import { EcosystemJoinForm } from "@/components/EcosystemJoinForm";
import { PageShell } from "@/components/PageShell";
import { siteConfig } from "@/config/site";
import { under18 } from "@/content/join-form";
import { findQuestion } from "@/content/questions";
import { findTopic } from "@/content/topics";
import { interestLabel } from "@/lib/ecosystem-join";
import { pageMetadata } from "@/lib/metadata";
import { notionConfigured } from "@/lib/notion";

export const metadata = pageMetadata("ecosystem-join");

type Search = Promise<Record<"interest" | "topic" | "q", string | string[] | undefined>>;

export default async function EcosystemJoinPage({ searchParams }: { searchParams: Search }) {
  const { interest, topic: topicId, q } = await searchParams;
  const { contactEmail } = siteConfig;

  // Only our own topics and questions are used. Any other value in the address is ignored.
  const topic = findTopic(topicId);
  const question = topic?.id === "offer-help" ? findQuestion(q) : null;
  const message = question
    ? `I would like to help with this question: ${question.question}\n\n`
    : topic
      ? `About: ${topic.about}\n\n`
      : "";
  const subject = question ? `Helping with: ${question.question}` : topic && `About: ${topic.about}`;
  const mailto = `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  return (
    <PageShell className="join-page">
      <div className="container join-layout">
        <div className="join-main">
          <header className="join-header">
            <h1 className="join-header__heading">{topic?.heading ?? "Tell us how you would like to take part"}</h1>
            {question && <p className="join-header__question">{question.question}</p>}
            <p className="section__lead">
              {topic?.lead ?? "Tell us a little about yourself, and what you would like to do together."}
            </p>
            <p className="join-under18">{under18}</p>
          </header>

          {notionConfigured() ? (
            <EcosystemJoinForm
              contactEmail={contactEmail}
              mailto={mailto}
              initialInterest={interestLabel(typeof interest === "string" ? interest : topic?.interest)}
              initialMessage={message}
              topic={topic && { thanks: topic.thanks, thisWeek: topic.thisWeek }}
            />
          ) : (
            // Without storage the form could not save anything, so it is not shown at all.
            <div className="join-alert" role="note">
              <p className="join-alert__title">This form is being set up.</p>
              {contactEmail && (
                <>
                  <p>
                    In the meantime, please email <a href={mailto}>{contactEmail}</a>. A few lines are enough.
                  </p>
                  <p className="join-alert__action">
                    <a className="btn btn--primary" href={mailto}>
                      Write an email
                    </a>
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        <aside className="join-aside" aria-labelledby="eco-next-heading">
          <h2 id="eco-next-heading" className="join-aside__heading">
            What happens next
          </h2>
          <ol className="join-aside__steps">
            <li>We receive your details.</li>
            <li>We look for the initiative or the people who fit best.</li>
            <li>If there is a good fit, we contact you by email.</li>
          </ol>
          <p className="join-aside__privacy">
            <ShieldCheck aria-hidden="true" focusable="false" />
            <span>
              We ask only for what we need. Only your name, email and interest are required. Read the{" "}
              <a href={siteConfig.links.privacyNoticeUrl}>privacy notice</a>.
            </span>
          </p>
          {contactEmail && (
            <p className="join-aside__contact">
              Or simply write to <a href={mailto}>{contactEmail}</a>
            </p>
          )}
        </aside>
      </div>
    </PageShell>
  );
}
