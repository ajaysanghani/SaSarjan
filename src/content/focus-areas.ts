/** `brand` is the initiative this thread leads to; `label` and `href` override its name and page. */
export type AreaLink = { brand: string; label?: string; href?: string };

export type FocusArea = {
  id: string;
  title: string;
  description: string;
  examples: string[];
  /** The question this area asks. */
  question: string;
  /** Who is working on it. Empty means it is still open. */
  links: AreaLink[];
  /** Index into the `--area-*` tint palette in globals.css. */
  tint: number;
};

/**
 * Ten broad, permanent areas of collective responsibility.
 * These are interconnected working areas, not ministries or silos.
 */
export const focusAreas: FocusArea[] = [
  {
    id: "human-development",
    title: "Human Development and Wellbeing",
    description: "Helping every person learn, stay healthy and grow to their full potential.",
    examples: ["Education", "Lifelong learning", "Health", "Nutrition", "Youth development", "Care"],
    question: "How does every person learn, stay well and grow?",
    links: [
      { brand: "nanha-sitara" },
      { brand: "talentexcel" },
      { brand: "inner-technology" },
      { brand: "incubator", label: "Studio Health and Education cohorts", href: "/startups" },
    ],
    tint: 1,
  },
  {
    id: "nature",
    title: "Nature and Ecological Regeneration",
    description: "Restoring the natural systems that all life and livelihoods depend on.",
    examples: ["Water", "Soil", "Forests", "Biodiversity", "Climate", "Waste", "Energy transition"],
    question: "How do we give back to the soil, water and forests that feed us?",
    links: [],
    tint: 2,
  },
  {
    id: "production",
    title: "Production, Livelihoods and Enterprise",
    description: "Creating dignified, meaningful work and enterprise across sectors.",
    examples: ["Agriculture", "Manufacturing", "Services", "Entrepreneurship", "Labour", "Crafts"],
    question: "How can good work be found close to home?",
    links: [{ brand: "incubator" }, { brand: "10xgrowth" }, { brand: "talentexcel" }],
    tint: 3,
  },
  {
    id: "economy",
    title: "Distribution, Economy and Shared Prosperity",
    description: "Making economic opportunity and access to resources fairer and wider.",
    examples: ["Markets", "Finance", "Taxation", "Trade", "Logistics", "Reducing inequalities"],
    question: "How do goods, money and chances reach everyone?",
    links: [{ brand: "incubator" }, { brand: "incubator", label: "Studio Logistics cohort", href: "/startups" }],
    tint: 4,
  },
  {
    id: "governance",
    title: "Governance and Public Institutions",
    description: "Strengthening how public decisions are made, delivered and reviewed.",
    examples: ["Public administration", "Policy design", "Citizen participation", "Decentralisation", "Accountability"],
    question: "How can public systems work the way citizens need?",
    links: [{ brand: "sasarjan" }],
    tint: 5,
  },
  {
    id: "justice",
    title: "Justice, Rights and Social Trust",
    description: "Upholding constitutional values, equal treatment and access to justice.",
    examples: ["Human rights", "Access to justice", "Equal treatment", "Conflict resolution", "Social harmony"],
    question: "How do we learn to trust each other again?",
    links: [],
    tint: 6,
  },
  {
    id: "infrastructure",
    title: "Infrastructure, Habitats and Essential Services",
    description: "Building places and services people can rely on, in cities and villages alike.",
    examples: ["Housing", "Sanitation", "Water supply", "Transport", "Digital connectivity", "Disaster resilience"],
    question: "What would make our ward or village a better place to live?",
    links: [{ brand: "sevapremi" }],
    tint: 7,
  },
  {
    id: "knowledge",
    title: "Knowledge, Science and Innovation",
    description: "Generating and sharing knowledge, and learning continuously from evidence.",
    examples: ["Research", "Technology", "AI and data", "Indigenous knowledge", "Experimentation"],
    question: "How does a good idea leave the notebook?",
    links: [{ brand: "incubator" }, { brand: "10xgrowth" }],
    tint: 8,
  },
  {
    id: "culture",
    title: "Culture, Community and Collective Life",
    description: "Nurturing the languages, relationships and traditions that hold communities together.",
    examples: ["Languages", "Arts", "Heritage", "Families", "Volunteering", "Intergenerational cooperation"],
    question: "What keeps a community close?",
    links: [{ brand: "sevapremi" }, { brand: "inner-technology" }, { brand: "sasarjan", label: "Bharat SaSarjan Kendra", href: "/kendra" }],
    tint: 9,
  },
  {
    id: "security",
    title: "Security, Resilience and Global Cooperation",
    description: "Keeping people safe and preparing society for long-term change.",
    examples: ["Public safety", "Defence", "Cybersecurity", "Emergency preparedness", "International relations"],
    question: "How do we stay ready for what we cannot predict?",
    links: [],
    tint: 10,
  },
];
