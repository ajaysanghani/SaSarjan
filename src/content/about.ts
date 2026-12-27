import { joinLink } from "./topics";

/** Copy for /about. How we work, principles and inclusion are in sections.ts; questions in faqs.ts. */

export const aboutPage = {
  heading: "Why we exist",
  text: "Many good people are already working on India's hard problems, but often apart, like fine musicians playing in separate rooms. SaSarjan is the hall where they can play the same piece.",
  tree: {
    heading: "A good life grows like a tree",
    text: "We hope each person can grow in all five, in their own season, and then help solve what is still unsolved.",
  },
  streams: {
    heading: "Seven streams",
    before: "We work through seven initiatives. Each has its own work and its own people. Together they are one effort.",
    link: "See how the seven work together",
  },
  today: {
    heading: "Where we are today",
    text: "We would rather be believed than sound impressive. So here is what runs today, what is being prepared, and what is still a hope.",
  },
  organisations: {
    heading: "If you represent an organisation",
    text: "You could offer real projects for young people, an expert's time, a room, or a problem your own people live with every day.",
    button: { label: "Start a conversation", href: joinLink("organisation") },
  },
  support: {
    heading: "If you would like to support with money",
    text: "We do not collect money on this website. Tell us which question you care about. Before you give anything, you should know who receives it, what it is for, and how you will hear what it did.",
    button: { label: "Start a conversation", href: joinLink("support") },
  },
  end: { button: "Join SaSarjan", href: "/join" },
};

/** The tree of a good life, from the ground up: /about and /kendra/universities. */
export const tree = [
  {
    part: "Roots",
    meaning: "growing within",
    students: "know themselves and choose with clarity",
    faculty: "find renewal and teach from a calm centre",
    university: "becomes a caring place where people listen",
  },
  {
    part: "Trunk",
    meaning: "the skill to begin things",
    students: "spot a need, try an idea, learn from failure",
    faculty: "turn knowledge into research, books or ventures",
    university: "gives new ideas room and support",
  },
  {
    part: "Fruit",
    meaning: "earning well",
    students: "learn to earn, save and stand on their own feet",
    faculty: "explore new and fair ways to earn from their expertise",
    university: "grows stronger, and helps more students study",
  },
  {
    part: "Shade",
    meaning: "serving others",
    students: "lead by solving a problem near home",
    faculty: "guide teams, with their contribution recognised",
    university: "becomes a trusted friend of its neighbourhood",
  },
  {
    part: "Seasons",
    meaning: "time for work, family and self",
    students: "build healthy habits early",
    faculty: "keep time for family and quiet reflection",
    university: "respects rest as much as results",
  },
];
