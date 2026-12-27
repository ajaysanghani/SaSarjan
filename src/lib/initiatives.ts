import type { InitiativePage, ThereNow } from "../content/initiatives";
import { dateText, getOffer, offerState, todayInIndia } from "./offers";

export type ThereNowToday = ThereNow & { when?: string };

/** "What is there now" as it stands today: past lines drop out, and offers bring their own label. */
export function thereNow(page: InitiativePage, today = todayInIndia()): ThereNowToday[] {
  return page.thereNow
    .filter((t) => !t.until || today <= t.until)
    .map((t) => {
      if (!t.offerId) return t;
      const offer = getOffer(t.offerId);
      const state = offerState(offer, today);
      const when =
        state.kind === "opens-on"
          ? `Applications open on ${dateText(state.date)}.`
          : state.kind === "open" && offer.endDate
            ? `Applications are open until ${dateText(offer.endDate)}.`
            : undefined;
      return { ...t, label: state.label, when };
    });
}
