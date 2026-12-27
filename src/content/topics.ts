import { programAges } from "./offers";

/**
 * The topics a "write to us" link can carry, e.g. /ecosystem/join?interest=learner&topic=sprint.
 * Any other value is ignored. Build links with `joinLink`, so the interest always matches.
 */

export type Topic = {
  /** Participation interest chosen on the form: an id from @sasarjan/web-core. */
  interest: string;
  /** Heading and opening line of the form page. */
  heading: string;
  lead: string;
  /** What the message is about, as in "About: a Kendra in our university". Also the email subject. */
  about: string;
  /** The same thing in the thank-you line: "Thank you for writing to us about …". */
  thanks: string;
  /** What to include when writing by email, after name and town. */
  details: string[];
  /** Replaces the usual line for people under 18, where a topic has its own rule. */
  under18?: string;
  /** One thing to do now, while they wait. */
  thisWeek: string;
};

const consentLine = "If under 18, a parent's name and consent";
const under18 = `${programAges} Please ask a parent to write to us.`;

export const topics = {
  "kendra-university": {
    interest: "institution",
    heading: "Invite us for a conversation",
    lead: "Tell us a little about your university or college, and who might like to sit in the circle.",
    about: "a Kendra in our university",
    thanks: "a Kendra in your university",
    details: ["University or college", "Who might like to sit in the circle"],
    thisWeek: "Ask three students and one colleague: what would we love to see our young people do?",
  },
  "kendra-space": {
    interest: "institution",
    heading: "Tell us about your space",
    lead: "Where is it, how big is it, and who lives or works nearby? A few lines are enough.",
    about: "a space that could become a Kendra",
    thanks: "your space",
    details: ["Where the space is", "How big it is", "Who lives or works nearby"],
    thisWeek: "Stand in your space for ten minutes, and notice who walks past.",
  },
  openminds: {
    interest: "learner",
    heading: "Start or join a circle",
    lead: "Tell us where you are, and whether you would like to join a circle or begin one.",
    about: "starting or joining an OpenMinds circle",
    thanks: "an OpenMinds circle",
    details: ["Join a circle or begin one", "Age", consentLine],
    under18,
    thisWeek: "Ask a friend: what did you once love doing that you have stopped?",
  },
  sprint: {
    interest: "learner",
    heading: "Join the Sprint",
    lead: "Fifteen days, virtual. Tell us your name, your email and one skill you would like to try.",
    about: "the 15-day Sprint",
    thanks: "the Sprint",
    details: ["One skill I would like to try", "Age", consentLine],
    under18,
    thisWeek: "Choose one small thing you could finish, and give it fifteen minutes today.",
  },
  internship: {
    interest: "learner",
    heading: "Join the Internship",
    lead: "Sixty days, virtual. Tell us your name, your email and what you would like to practise.",
    about: "the 60-day Internship",
    thanks: "the Internship",
    details: ["What I would like to practise", "Age", consentLine],
    under18,
    thisWeek: "Find one small business near you, and ask what takes up most of their time.",
  },
  "launch-program": {
    interest: "entrepreneur",
    heading: "Join the Launch Program",
    lead: "A hundred days, virtual. Tell us your name, your email, who is in your team and what your idea is.",
    about: "the 100-day Launch Program",
    thanks: "the Launch Program",
    details: ["Who is in our team", "Our idea", "Our ages", "For anyone under 18, a parent's name and consent"],
    under18,
    thisWeek: "Tell your idea to five people who would use it, and write down what they say.",
  },
  startup: {
    interest: "entrepreneur",
    heading: "Tell us about your venture",
    lead: "What problem does it solve, and who has it?",
    about: "our venture",
    thanks: "your venture",
    details: ["The problem it solves", "Who has this problem"],
    thisWeek: "Tell your idea to five people who would use it, and write down what they say.",
  },
  "share-a-problem": {
    interest: "cocreator",
    heading: "Share a problem",
    lead: "Tell us about something you see that still needs solving. You do not need to know the answer.",
    about: "a problem that needs solving",
    thanks: "a problem that matters to you",
    details: ["The problem", "Where it happens"],
    thisWeek: "Tell two neighbours about it, and ask what they have noticed.",
  },
  "offer-help": {
    interest: "cocreator",
    heading: "Offer your help",
    lead: "Tell us which question you care about, and what you could bring to it.",
    about: "helping with a question",
    thanks: "the help you could give",
    details: ["What I could bring"],
    thisWeek: "Talk to one person who lives with this question every day. Only listen.",
  },
  organisation: {
    interest: "corporate",
    heading: "Start a conversation",
    lead: "Tell us about your organisation, and what you might like to do together.",
    about: "what our organisation could offer",
    thanks: "your organisation",
    details: ["Organisation", "What we might do together"],
    thisWeek: "Ask your own people which problem they live with every day.",
  },
  support: {
    interest: "donor",
    heading: "Start a conversation",
    lead: "Tell us which question you care about. We do not collect money on this website.",
    about: "supporting a question with money",
    thanks: "the question you care about",
    details: ["The question I care about"],
    thisWeek: "Visit one place that works on the question you care about, and ask what they are short of.",
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;

/** The topic for a `?topic=` value, or null if it is not one of ours. */
export function findTopic(id: unknown): (Topic & { id: TopicId }) | null {
  if (typeof id !== "string" || !Object.hasOwn(topics, id)) return null;
  return { id: id as TopicId, ...topics[id as TopicId] };
}

/** A link to the form, with the matching interest. `questionId` only goes with "offer-help". */
export function joinLink(id: TopicId, questionId?: string): string {
  const params = new URLSearchParams({ interest: topics[id].interest, topic: id });
  if (questionId && id === "offer-help") params.set("q", questionId);
  return `/ecosystem/join?${params}`;
}
