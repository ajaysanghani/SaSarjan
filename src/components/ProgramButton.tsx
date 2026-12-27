import { findTopic, joinLink } from "@/content/topics";
import type { Offer } from "@/content/offers";
import { programsPage } from "@/content/programs";
import { dateText, offerState } from "@/lib/offers";
import { CtaLink } from "./CtaLink";
import { StatusLabel } from "./ui";

/** An offer's label, any opening date, and the one button that is true today. */
export function ProgramButton({ offer }: { offer: Offer }) {
  const state = offerState(offer);
  const topic = findTopic(offer.topic);
  const write = topic ? joinLink(topic.id) : "/join";
  const isOpen = state.kind === "open";
  return (
    <div className="program-button">
      <p className="program-button__state">
        <StatusLabel label={state.label} />
        {state.kind === "opens-on" && <span>Opens on {dateText(state.date)}</span>}
        {isOpen && offer.startDate && <span>Starts {dateText(offer.startDate)}</span>}
        {isOpen && offer.seats && <span>{offer.seats} seats</span>}
      </p>
      <CtaLink
        href={(isOpen && offer.actionUrl) || write}
        label={isOpen || offer.alwaysOpenLabel ? offer.openLabel : "Tell me when it opens"}
        event="program_button"
        eventId={offer.id}
      />
      {isOpen && offer.batch && !offer.startDate && <p className="small">{programsPage.howToJoin}</p>}
    </div>
  );
}
