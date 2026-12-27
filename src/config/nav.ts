import { initiativePages } from "@/content/initiatives";
import { getBrand } from "./brands";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & {
  /** Pages under this one. The menu then lists the page itself first, as `ownLabel`. */
  children?: NavLink[];
  ownLabel?: string;
};

/** The main menu, on phones and wide screens. The initiatives come from initiatives.ts. */
export const nav: NavItem[] = [
  { label: "Unsolved", href: "/unsolved" },
  {
    label: "Initiatives",
    href: "/together",
    ownLabel: "How the seven work together",
    children: initiativePages.map(({ id }) => ({ label: getBrand(id).name, href: getBrand(id).page })),
  },
  {
    label: "Programs",
    href: "/programs",
    ownLabel: "The four steps",
    children: [{ label: "OpenMinds Club", href: "/openminds" }],
  },
  {
    label: "Kendra",
    href: "/kendra",
    ownLabel: "In your space",
    children: [{ label: "In a university", href: "/kendra/universities" }],
  },
  { label: "Startups", href: "/startups" },
  { label: "About", href: "/about" },
];
