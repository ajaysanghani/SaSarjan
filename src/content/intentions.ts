import { joinLink } from "./topics";

/**
 * "What would you like to bring?" on the home page and on /join: what a person might say, and the
 * page it leads to. Each page explains first. The form comes after.
 */

export type Intention = { text: string; href: string; hint?: string };

const bring: Intention[] = [
  { text: "I have an idea.", href: "/initiatives/incubator" },
  {
    text: "I have a skill or experience to offer.",
    href: "/unsolved",
    hint: "Pick a question and tell us you can help.",
  },
  { text: "I want to give some time to one of the initiatives.", href: "/together#find-your-place" },
  { text: "I have a space.", href: "/kendra" },
  { text: "I would like to support this with money.", href: "/about#support" },
];

const solveWhereILive: Intention = { text: "I want to solve a problem where I live.", href: "/initiatives/sevapremi" };
const organisation: Intention = { text: "I represent an organisation.", href: "/about#organisations" };

export const notSure: Intention = { text: "I am not sure yet.", href: "/openminds" };

export const homeIntentions: Intention[] = [
  ...bring.slice(0, 3),
  solveWhereILive,
  ...bring.slice(3),
  organisation,
  notSure,
];

export const joinGroups: { heading: string; items: Intention[] }[] = [
  { heading: "Bring something", items: bring },
  {
    heading: "Begin something",
    items: [
      solveWhereILive,
      { text: "I want to learn, practise or launch something.", href: "/programs" },
      { text: "I am building a venture.", href: "/startups" },
    ],
  },
  {
    heading: "Speak for others",
    items: [organisation, { text: "I am from a university or college.", href: "/kendra/universities" }],
  },
];

export const shareAProblem = { label: "Share a problem", href: joinLink("share-a-problem") };
