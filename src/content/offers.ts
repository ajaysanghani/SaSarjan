/**
 * Every offer: price, length, dates and status. This is the only place they are written.
 *
 * How an offer looks to a visitor is decided by `offerState` in src/lib/offers.ts. It shows as open
 * only when ALL of these are true:
 *   - status is "open"
 *   - operatorConfirmed is true (someone has agreed to run it)
 *   - today, in India, is on or after startDate and on or before endDate, where they are filled in
 *
 * An open program without an actionUrl is joined by writing to us. When a program gets its own page
 * for joining or paying, put that address in actionUrl and every button for it follows.
 *
 * This repository is public: never write an operator's name, a phone number or an invite link here.
 */

export type Offer = {
  id: string;
  title: string;
  /** What a person gives, in one line. */
  give: string;
  /** What they leave with, in one line. */
  get: string;
  /** Price in rupees, or "Free", or null when there is no price to show. */
  price: number | "Free" | null;
  /** For a team price: the largest team it covers. */
  teamSize?: number;
  /** Length in days. */
  days?: number;
  status: "open" | "soon" | "hidden";
  operatorConfirmed: boolean;
  /** Dates as YYYY-MM-DD, India time. */
  startDate: string | null;
  endDate: string | null;
  seats: number | null;
  /** Where to register or pay. While null, the button leads to our "write to us" page. */
  actionUrl: string | null;
  /** Button text once it is open. */
  openLabel: string;
  /** Always show `openLabel`, whatever the status: the offer begins with a conversation. */
  alwaysOpenLabel?: boolean;
  /** Topic for the "write to us" link. See src/content/topics.ts. */
  topic: string;
  /** A short note for visitors. `hideAfter` takes it away after a date. */
  note?: { text: string; hideAfter?: string };
};

export const offers: Offer[] = [
  {
    id: "openminds",
    title: "OpenMinds",
    give: "Give one evening.",
    get: "Leave with a question worth following.",
    price: "Free",
    status: "open",
    operatorConfirmed: true,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Start or join a circle",
    alwaysOpenLabel: true,
    topic: "openminds",
  },
  {
    id: "sprint",
    title: "Sprint",
    give: "Give a little time each day.",
    get: "Leave with one finished piece, and honest words from a real person about it.",
    // ₹99 for the virtual Sprint. talentexcel.com still includes its first Sprint in a ₹365 plan.
    price: 99,
    days: 15,
    status: "open",
    operatorConfirmed: true,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Join the Sprint",
    topic: "sprint",
    note: {
      text: "Start any time after you sign up. It takes about 25 hours in all: roughly 2 hours a day, for 15 days or less.",
    },
  },
  {
    id: "internship",
    title: "Internship",
    give: "Give steady effort to one real project.",
    get: "Leave with work you can show.",
    price: 499,
    days: 60,
    status: "open",
    operatorConfirmed: true,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Join the Internship",
    topic: "internship",
    note: { text: "There is no fixed start date." },
  },
  {
    id: "launch-program",
    title: "Launch Program",
    give: "Give a hundred days as a team.",
    get: "Leave with something real that people have used.",
    price: 4995,
    teamSize: 5,
    days: 100,
    status: "open",
    operatorConfirmed: true,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Join with your team",
    topic: "launch-program",
    note: { text: "There is no fixed start date." },
  },
  {
    // Run by Incubator.in, which has announced these dates.
    id: "studio",
    title: "Bharat SaSarjan",
    give: "Bring an idea, or a venture that already has customers.",
    get: "Sit with a panel of experts who listen, question, guide and back you.",
    price: 499,
    status: "open",
    operatorConfirmed: true,
    startDate: "2027-01-01",
    endDate: "2027-03-31",
    seats: null,
    actionUrl: "https://incubator.in/bharat-sasarjan",
    openLabel: "Visit Bharat SaSarjan",
    alwaysOpenLabel: true,
    topic: "startup",
  },
  {
    id: "kendra-university",
    title: "A Kendra in a university",
    give: "Give one room and two hosts for one evening.",
    get: "See how the circle feels.",
    price: "Free",
    status: "soon",
    operatorConfirmed: false,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Invite us for a conversation",
    alwaysOpenLabel: true,
    topic: "kendra-university",
  },
  {
    id: "kendra-space",
    title: "A Kendra in your space",
    give: "Tell us about your space.",
    get: "Begin with one open day before you change a single wall.",
    price: null,
    status: "soon",
    operatorConfirmed: false,
    startDate: null,
    endDate: null,
    seats: null,
    actionUrl: null,
    openLabel: "Offer a space",
    alwaysOpenLabel: true,
    topic: "kendra-space",
  },
];

/** The age rule for all four programs. */
export const programAges = "For ages 18 and over. If you are under 18, you need a parent's consent.";

/** The four programs on /programs, smallest first. */
export const programIds = ["openminds", "sprint", "internship", "launch-program"];

const studioUrl = "https://incubator.in/bharat-sasarjan";

/**
 * Bharat SaSarjan (formerly Venture SaSarjan Studio), Cohort 1. Application dates and fee are in the "studio" offer above.
 * Checked against incubator.in on 1 January 2027.
 */
export const studio = {
  url: studioUrl,
  cohort: "Cohort 1",
  webinar: { date: "2027-01-20", url: `${studioUrl}/webinar` },
  panels: { text: "Panel sessions and mentoring April to May 2027", hideAfter: "2027-05-31" },
  demoDay: { text: "Demo Day June 2027", hideAfter: "2027-06-30" },
  feeIncludes: "a 30-minute one-to-one, a founder toolkit and the webinar recording",
  applyUrl: `${studioUrl}/apply`,
  joinUrl: `${studioUrl}/join`,
  cohorts: [
    { name: "XR/VR/AR & Gaming", url: `${studioUrl}/xr-gaming` },
    { name: "Cybersecurity", url: `${studioUrl}/cybersecurity` },
    { name: "DeepTech", url: `${studioUrl}/deeptech` },
    { name: "Quantum", url: `${studioUrl}/quantum` },
    { name: "Higher Education", url: `${studioUrl}/higher-education` },
    { name: "Cancer Care", url: `${studioUrl}/cancer-care` },
    { name: "Logistics", url: `${studioUrl}/logistics` },
    { name: "Agriculture", url: `${studioUrl}/agriculture` },
  ],
};

/** The day the facts on this site were last checked. Shown beside the labels. */
export const factsChecked = "2026-12-27";
