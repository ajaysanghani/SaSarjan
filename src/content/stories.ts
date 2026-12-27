/**
 * Real stories only. A story appears on the home page and on its initiative's page once
 * `permission` is true. Until then nothing is shown, not even a heading.
 */

export type Story = {
  title: string;
  problem: string;
  whatPeopleDid: string;
  whatChanged: string;
  /** Brand id from src/config/brands.ts. */
  initiative: string;
  /** Month or date it happened, in words. Leave empty if not known. */
  date: string;
  link: string;
  permission: boolean;
};

export const stories: Story[] = [
  {
    title: "One place for technologies at AIC Anushakti",
    problem: "Companies looking for a technology had no single place to find one, apply and pay.",
    whatPeopleDid: "10xGrowth worked with AIC Anushakti to build that place.",
    whatChanged: "Companies can now find, apply for and pay for technologies in one place.",
    initiative: "10xgrowth",
    date: "",
    link: "https://www.10xgrowth.com/case-studies/aic-anushakti",
    permission: false,
  },
];

export const visibleStories = (initiative?: string) =>
  stories.filter((s) => s.permission && (!initiative || s.initiative === initiative));
