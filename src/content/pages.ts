import { siteConfig } from "@/config/site";
import { getBrand } from "@/config/brands";
import { initiativePages } from "./initiatives";

/**
 * Every page: its title, description and the words on its share preview. The metadata, the sitemap
 * and the share images (/share/<id>) all read this list. The initiative pages are added from
 * initiatives.ts.
 */

export type Page = {
  id: string;
  path: string;
  title: string;
  description: string;
  /** Large words on the share image. English only: the image tool breaks joined Hindi letters. */
  share: string;
  priority: number;
};

const fixedPages: Page[] = [
  {
    id: "home",
    path: "/",
    title: `${siteConfig.name}: ${siteConfig.motto}`,
    description:
      "Some problems are too big for any one of us. SaSarjan brings people, ideas, expertise, organisations and capital together to solve them.",
    share: "Together, let us solve the unsolved.",
    priority: 1,
  },
  {
    id: "unsolved",
    path: "/unsolved",
    title: "Solve the Unsolved",
    description: "Ten questions we care about, who is working on each, and where nobody has begun yet.",
    share: "The questions we are trying to answer",
    priority: 0.8,
  },
  {
    id: "together",
    path: "/together",
    title: "Seven streams, one river",
    description:
      "How seven initiatives, each working on one change, could together move India in a good direction, and where you might join.",
    share: "Seven streams, one river",
    priority: 0.8,
  },
  {
    id: "programs",
    path: "/programs",
    title: "Programs: from curious to launched",
    description: "Four steps, from a free evening's talk to a hundred-day launch. Begin at the bank, and go in as far as you like.",
    share: "You do not learn to swim by reading about water",
    priority: 0.8,
  },
  {
    id: "openminds",
    path: "/openminds",
    title: "OpenMinds Club",
    description: "An informal circle of 15 to 30 people who think aloud together and find what to do next. Free.",
    share: "Come, sit in the circle",
    priority: 0.7,
  },
  {
    id: "kendra",
    path: "/kendra",
    title: "Bharat SaSarjan Kendra",
    description:
      "Do you have 1,000 to 10,000 square feet? See how it could become a place where a neighbourhood reads, learns, meets and builds.",
    share: "Your space could bring a neighbourhood together",
    priority: 0.7,
  },
  {
    id: "universities",
    path: "/kendra/universities",
    title: "An invitation to universities and colleges",
    description: "An open letter to every university and college: let us begin by sitting in a circle.",
    share: "What would we love to see our young people do?",
    priority: 0.7,
  },
  {
    id: "startups",
    path: "/startups",
    title: "Startups, with Incubator.in",
    description:
      "Venture SaSarjan Studio and the other ways Bharat SaSarjan and Incubator.in help you build a venture that solves something real.",
    share: "Build a venture that solves something real",
    priority: 0.7,
  },
  {
    id: "about",
    path: "/about",
    title: "About SaSarjan",
    description: "Why SaSarjan exists, how we work, what runs today, what is being prepared and what is still a hope.",
    share: "Why we exist",
    priority: 0.6,
  },
  {
    id: "join",
    path: "/join",
    title: "Join SaSarjan",
    description: "What would you like to bring? An idea, a skill, some time, a space or support. Find your place in one choice.",
    share: "There is a place for you here",
    priority: 0.8,
  },
  {
    id: "ecosystem-join",
    path: "/ecosystem/join",
    title: "Write to us",
    description:
      "Tell us how you would like to take part: as a learner, volunteer, mentor, entrepreneur, partner, supporter or CoCreator.",
    share: "Tell us how you would like to take part",
    priority: 0.5,
  },
  {
    id: "privacy",
    path: "/privacy",
    title: "Privacy notice",
    description: "What we collect through our forms, why, who can see it, how long we keep it, and your rights.",
    share: "Privacy notice",
    priority: 0.3,
  },
];

export const pages: Page[] = [
  ...fixedPages,
  ...initiativePages.map(({ id, page }) => {
    const brand = getBrand(id);
    return { id, path: brand.page, title: `${brand.name}: ${page.question}`, description: page.opening, share: page.question, priority: 0.7 };
  }),
];

export function getPage(id: string): Page {
  const page = pages.find((p) => p.id === id);
  if (!page) throw new Error(`No page with id "${id}" in src/content/pages.ts`);
  return page;
}
