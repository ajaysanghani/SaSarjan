import { type Offer, offers, studio } from "../content/offers";

/** The three honest labels. Always shown as words, never as colour alone. */
export const labels = {
  open: "Open now",
  prepared: "Being prepared",
  hope: "Our hope",
} as const;

export type LabelId = keyof typeof labels;

export type OfferState =
  | { kind: "open"; label: "open" }
  /** Confirmed, but the first day is still ahead. */
  | { kind: "opens-on"; label: "prepared"; date: string }
  | { kind: "soon"; label: "prepared" }
  | { kind: "hidden"; label: "prepared" };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Today's date in India as YYYY-MM-DD, so dates can be compared as text. */
export function todayInIndia(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Decides what a visitor sees for an offer. Anything unconfirmed, wrong or past shows as "soon". */
export function offerState(offer: Offer, today = todayInIndia()): OfferState {
  if (offer.status === "hidden") return { kind: "hidden", label: "prepared" };
  const soon: OfferState = { kind: "soon", label: "prepared" };

  if (offer.status !== "open" || offer.operatorConfirmed !== true) return soon;
  if ([offer.startDate, offer.endDate].some((d) => d && !ISO_DATE.test(d))) return soon;
  if (offer.endDate && today > offer.endDate) return soon;
  if (offer.startDate && today < offer.startDate) {
    return { kind: "opens-on", label: "prepared", date: offer.startDate };
  }
  return { kind: "open", label: "open" };
}

/** Open and paid, but with no page to pay on yet: we reply with how to begin and how to pay. */
export const joinedByReply = (offer: Offer, today = todayInIndia()) =>
  offerState(offer, today).kind === "open" && typeof offer.price === "number" && !offer.actionUrl;

export function getOffer(id: string): Offer {
  const offer = offers.find((o) => o.id === id);
  if (!offer) throw new Error(`No offer with id "${id}" in src/content/offers.ts`);
  return offer;
}

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/** "Free", "₹99" or "₹4,995 for a team of up to 5". Empty when there is no price to show. */
export function priceText(offer: Offer): string {
  if (offer.price === null) return "";
  if (offer.price === "Free") return "Free";
  return rupees(offer.price) + (offer.teamSize ? ` for a team of up to ${offer.teamSize}` : "");
}

/** "15 days, ₹99", or just the price when there is no fixed length. */
export function lengthAndPrice(offer: Offer): string {
  return [offer.days && `${offer.days} days`, priceText(offer)].filter(Boolean).join(", ");
}

/** "2027-01-20" as "20 January 2027", or without the year. */
export function dateText(iso: string, withYear = true): string {
  const text = new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return withYear ? text : text.replace(/ \d{4}$/, "");
}

/** The offer's note for visitors, until the day it stops being useful. */
export function offerNote(offer: Offer, today = todayInIndia()): string | null {
  return offer.note && (!offer.note.hideAfter || today <= offer.note.hideAfter) ? offer.note.text : null;
}

/** What the Studio's facts and buttons should say today. */
export function studioToday(today = todayInIndia()) {
  const offer = getOffer("studio");
  const state = offerState(offer, today);
  const { startDate, endDate } = offer;

  let applications: string | null = null;
  if (endDate && today > endDate) applications = `Applications for ${studio.cohort} have closed`;
  else if (startDate && today < startDate) applications = `Applications open on ${dateText(startDate)}`;
  else if (startDate && endDate) applications = `Applications ${dateText(startDate, false)} to ${dateText(endDate)}`;

  const webinarAhead = today <= studio.webinar.date;
  return {
    canApply: state.kind === "open",
    webinarAhead,
    facts: [
      applications,
      webinarAhead ? `Launch webinar ${dateText(studio.webinar.date)}` : null,
      today <= studio.panels.hideAfter ? studio.panels.text : null,
      today <= studio.demoDay.hideAfter ? studio.demoDay.text : null,
    ].filter((f): f is string => f !== null),
  };
}
