import { ShieldCheck } from "lucide-react";
import { EcosystemJoinForm } from "@/components/EcosystemJoinForm";
import { PageShell } from "@/components/PageShell";
import { WriteToUs } from "@/components/WriteToUs";
import { siteConfig } from "@/config/site";
import { under18 } from "@/content/join-form";
import { offers } from "@/content/offers";
import { findQuestion } from "@/content/questions";
import { findTopic } from "@/content/topics";
import { interestLabel } from "@/lib/ecosystem-join";
import { mailLink } from "@/lib/mail";
import { pageMetadata } from "@/lib/metadata";
import { notionConfigured } from "@/lib/notion";
import { offerState } from "@/lib/offers";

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
  const chosen = interestLabel(typeof interest === "string" ? interest : topic?.interest);
  const subject = question
    ? `Helping with: ${question.question}`
    : topic
      ? `About: ${topic.about}`
      : `Taking part in SaSarjan${chosen ? `: ${chosen}` : ""}`;
  const mailto = contactEmail ? mailLink(contactEmail, subject) : "";
  const canSave = notionConfigured();
  const program = offers.find((o) => o.topic === topic?.id && o.batch && offerState(o).kind === "open");
  const nextSteps = [
    canSave ? "We receive your details." : "We receive your email.",
    ...(program
      ? ["We reply with the start date, the weekly hours and how to pay.", "You decide. Please pay only after that."]
      : [
          "We look for the initiative or the people who fit best.",
          "If there is a good fit, we contact you by email.",
        ]),
  ];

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

          {canSave ? (
            <EcosystemJoinForm
              contactEmail={contactEmail}
              mailto={mailto}
              initialInterest={chosen}
              initialMessage={message}
              topic={topic && { thanks: topic.thanks, thisWeek: topic.thisWeek }}
            />
          ) : (
            // Without storage the form could not save anything, so an email takes its place.
            contactEmail && (
              <WriteToUs
                email={contactEmail}
                subject={subject}
                details={["Name", "Town or city", ...(topic?.details ?? ["How I would like to take part"])]}
              />
            )
          )}
        </div>

        <aside className="join-aside" aria-labelledby="eco-next-heading">
          <h2 id="eco-next-heading" className="join-aside__heading">
            What happens next
          </h2>
          <ol className="join-aside__steps">
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="join-aside__privacy">
            <ShieldCheck aria-hidden="true" focusable="false" />
            <span>
              We ask only for what we need. {canSave && "Only your name, email and interest are required. "}Read the{" "}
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
