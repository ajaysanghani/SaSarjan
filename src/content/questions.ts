/**
 * The questions on the Wall of the Unsolved (home page) and the posters on /kendra.
 * Add a question here and it appears on the wall. Keep `id` short, and never change it later:
 * it travels in links ("I can help with this").
 */

export type Theme = "People" | "Organisations" | "Communities" | "Nature";

export type Question = {
  id: string;
  theme: Theme;
  question: string;
  /** Who is working on it, and the page about them. Null means it is still open. */
  who: { name: string; href: string } | null;
  /** What a visitor can do this month. */
  youCan?: string;
  /** Shown as a poster on /kendra. */
  poster?: boolean;
};

export const questions: Question[] = [
  {
    id: "raise-a-child",
    theme: "People",
    question: "Who raises a child when every grown-up is busy?",
    who: { name: "Nanha Sitara", href: "/initiatives/nanha-sitara" },
    youCan: "join as a parent, teacher or neighbour.",
    poster: true,
  },
  {
    id: "left-to-understand",
    theme: "People",
    question: "When machines can answer everything, what is left for us to understand?",
    who: { name: "Inner Technology", href: "/initiatives/inner-technology" },
    youCan: "live with one question for one week.",
    poster: true,
  },
  {
    id: "get-experience",
    theme: "People",
    question: "How do you get experience when every job asks for experience?",
    who: { name: "TalentExcel", href: "/initiatives/talentexcel" },
    youCan: "take up real work, or offer some.",
  },
  {
    id: "fix-our-street",
    theme: "Communities",
    question: "Who fixes the small problem on our street that everyone walks past?",
    who: { name: "SevaPremi", href: "/initiatives/sevapremi" },
    youCan: "gather three neighbours and name the problem.",
    poster: true,
  },
  {
    id: "ideas-in-notebooks",
    theme: "Organisations",
    question: "How many good ideas never leave the notebook?",
    who: { name: "Incubator.in", href: "/initiatives/incubator" },
    youCan: "share one idea.",
  },
  {
    id: "founder-holiday",
    theme: "Organisations",
    question: "Why does a good organisation struggle when its founder takes a holiday?",
    who: { name: "10xGrowth", href: "/initiatives/10xgrowth" },
    youCan: "share the challenge you face.",
  },
  {
    id: "public-systems",
    theme: "Communities",
    question: "How can public systems work the way citizens need them to?",
    who: { name: "SaSarjan", href: "/together" },
    youCan: "tell us about one public service you know well.",
  },
  {
    id: "fresh-on-the-way",
    theme: "Organisations",
    question: "How do vegetables, milk and medicines stay fresh on the way to a small town?",
    who: { name: "Venture SaSarjan Studio, with Incubator.in", href: "/startups" },
    youCan: "bring a team, or guide one.",
  },
  {
    id: "every-age-together",
    theme: "Communities",
    question: "Where can every age in a neighbourhood sit, learn and build together?",
    who: { name: "Bharat SaSarjan Kendra", href: "/kendra" },
    youCan: "offer a space.",
  },
  {
    id: "dying-lake",
    theme: "Nature",
    question: "How do we bring a dying lake back to life?",
    who: null,
    poster: true,
  },
  {
    id: "tired-soil",
    theme: "Nature",
    question: "How can tired soil become living soil again?",
    who: null,
  },
];

export const stillOpen = {
  label: "Still open",
  text: "No initiative is working on this yet. It could begin with you.",
};

export function findQuestion(id: unknown): Question | null {
  return questions.find((q) => q.id === id) ?? null;
}
