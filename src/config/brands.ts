/**
 * The seven initiatives as brands: name, line, website, page on this site and logo.
 * The order follows a life: a child, a self, a skill, a neighbourhood, a venture, an
 * organisation, a society. Every list on the site keeps this order.
 *
 * To replace a logo, see "Replace a logo" in README.md. While `logo` is null, the name is shown
 * in type instead. The browser icon is the one file src/app/icon.png.
 *
 * This file is also read by next.config.ts, so keep it free of imports.
 */

export type BrandLogo = {
  /** Path under /public, e.g. "/brands/sasarjan-logo.svg". */
  src: string;
  /** A PNG copy of an SVG logo, for share images, search data and the old /logo.png address. */
  png?: string;
  width: number;
  height: number;
  alt: string;
};

export type Brand = {
  id: string;
  name: string;
  /** The name in Hindi, if it has one. */
  hindiName?: string;
  line: string;
  website: string;
  /** Its page on this site. */
  page: string;
  logo: BrandLogo | null;
};

export const brands: Brand[] = [
  {
    id: "nanha-sitara",
    name: "Nanha Sitara",
    line: "Every child is a little star. Help them shine.",
    website: "https://nanhasitara.com",
    page: "/initiatives/nanha-sitara",
    logo: null,
  },
  {
    id: "inner-technology",
    name: "Inner Technology",
    line: "Understand yourself. Understand life.",
    website: "https://itvidya.com",
    page: "/initiatives/inner-technology",
    logo: null,
  },
  {
    id: "talentexcel",
    name: "TalentExcel",
    line: "Become excellent at something. In 15 days. At any age.",
    website: "https://talentexcel.com",
    page: "/initiatives/talentexcel",
    logo: null,
  },
  {
    id: "sevapremi",
    name: "SevaPremi",
    line: "Stop scrolling, start solving.",
    website: "https://www.sevapremi.com",
    page: "/initiatives/sevapremi",
    logo: null,
  },
  {
    id: "incubator",
    name: "Incubator.in",
    line: "Every venture starts as an idea.",
    website: "https://incubator.in",
    page: "/initiatives/incubator",
    logo: null,
  },
  {
    id: "10xgrowth",
    name: "10xGrowth",
    line: "Grow with the team you have. We bring the rest.",
    website: "https://10xgrowth.com",
    page: "/initiatives/10xgrowth",
    logo: null,
  },
  {
    id: "sasarjan",
    name: "SaSarjan",
    hindiName: "स सर्जन",
    line: "Reimagining systems for collective prosperity.",
    website: "https://sasarjan.com",
    page: "/together",
    logo: {
      src: "/brands/sasarjan-logo-tagline.svg",
      png: "/brands/sasarjan-logo-tagline.png",
      width: 346,
      height: 100,
      alt: "SaSarjan",
    },
  },
];

/** The brand with this id. Throws on a typing mistake, so the build stops instead of the page. */
export function getBrand(id: string): Brand {
  const brand = brands.find((b) => b.id === id);
  if (!brand) throw new Error(`No brand with id "${id}" in src/config/brands.ts`);
  return brand;
}

/** This site's own brand: header, footer, structured data and share previews all follow it. */
export const siteBrand = getBrand("sasarjan");
