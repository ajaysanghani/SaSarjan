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
  /** One thing to do now, while they wait. */
  thisWeek: string;
};

export const topics = {
  "kendra-university": {
    interest: "institution",
    heading: "Invite us for a conversation",
    lead: "Tell us a little about your university or college, and who might like to sit in the circle.",
    about: "a Kendra in our university",
    thanks: "a Kendra in your university",
    thisWeek: "Ask three students and one colleague: what would we love to see our young people do?",
  },
  "kendra-space": {
    interest: "institution",
    heading: "Tell us about your space",
    lead: "Where is it, how big is it, and who lives or works nearby? A few lines are enough.",
    about: "a space that could become a Kendra",
    thanks: "your space",
    thisWeek: "Stand in your space for ten minutes, and notice who walks past.",
  },
  openminds: {
    interest: "learner",
    heading: "Start or join a circle",
    lead: "Tell us where you are, and whether you would like to join a circle or begin one.",
    about: "starting or joining an OpenMinds circle",
    thanks: "an OpenMinds circle",
    thisWeek: "Ask a friend: what did you once love doing that you have stopped?",
  },
  sprint: {
    interest: "learner",
    heading: "Hear when the Sprint opens",
    lead: "Leave your name and email, and one skill you would like to try.",
    about: "the 15-day Sprint",
    thanks: "the Sprint",
    thisWeek: "Choose one small thing you could finish, and give it fifteen minutes today.",
  },
  internship: {
    interest: "learner",
    heading: "Hear when the Internship opens",
    lead: "Leave your name and email, and tell us what you would like to practise.",
    about: "the 60-day Internship",
    thanks: "the Internship",
    thisWeek: "Find one small business near you, and ask what takes up most of their time.",
  },
  "launch-program": {
    interest: "entrepreneur",
    heading: "Hear when the Launch Program opens",
    lead: "Leave your name and email, and tell us about your team and your idea.",
    about: "the 100-day Launch Program",
    thanks: "the Launch Program",
    thisWeek: "Tell your idea to five people who would use it, and write down what they say.",
  },
  startup: {
    interest: "entrepreneur",
    heading: "Tell us about your venture",
    lead: "What problem does it solve, and who has it?",
    about: "our venture",
    thanks: "your venture",
    thisWeek: "Tell your idea to five people who would use it, and write down what they say.",
  },
  "share-a-problem": {
    interest: "cocreator",
    heading: "Share a problem",
    lead: "Tell us about something you see that still needs solving. You do not need to know the answer.",
    about: "a problem that needs solving",
    thanks: "a problem that matters to you",
    thisWeek: "Tell two neighbours about it, and ask what they have noticed.",
  },
  "offer-help": {
    interest: "cocreator",
    heading: "Offer your help",
    lead: "Tell us which question you care about, and what you could bring to it.",
    about: "helping with a question",
    thanks: "the help you could give",
    thisWeek: "Talk to one person who lives with this question every day. Only listen.",
  },
  organisation: {
    interest: "corporate",
    heading: "Start a conversation",
    lead: "Tell us about your organisation, and what you might like to do together.",
    about: "what our organisation could offer",
    thanks: "your organisation",
    thisWeek: "Ask your own people which problem they live with every day.",
  },
  support: {
    interest: "donor",
    heading: "Start a conversation",
    lead: "Tell us which question you care about. We do not collect money on this website.",
    about: "supporting a question with money",
    thanks: "the question you care about",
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
