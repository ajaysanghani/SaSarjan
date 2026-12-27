import type { LabelId } from "../lib/offers";

/**
 * Page copy for each initiative, and what runs there today. One entry per brand in
 * src/config/brands.ts, in the same order. Each entry is a stream in the river on the home page
 * and on /together; an entry with a `page` also gets /initiatives/<id>, a menu link, a sitemap
 * entry and a share preview.
 *
 * "What is there now" was read from the public websites on the date in `factsChecked`
 * (src/content/offers.ts). Change both together.
 */

export type ThereNow = {
  title: string;
  text: string;
  label: LabelId;
  url?: string;
  /** Take the label and dates from this offer instead of `label`. */
  offerId?: string;
  /** Last day this line is true (YYYY-MM-DD). */
  until?: string;
};

export type InitiativePage = {
  question: string;
  opening: string;
  button: string;
  /** Drawing on the page: a key in src/components/visuals/index.tsx, or null for none. */
  visual: string | null;
  thereNow: ThereNow[];
  whoFor: string;
  thisWeek: string;
  receives: { text: string; from: string[] };
  passesOn: { text: string; to: string[] };
  /** One line about the programs, with links. */
  programs?: { text: string; href: string; label: string }[];
  /** A careful line at the foot of the page. */
  footNote?: string;
};

export type Initiative = {
  /** Brand id. */
  id: string;
  shift: { from: string; to: string };
  /** Two sentences beside the river on /together. */
  river: string;
  /** The line under "Where do you join the river?" */
  findYourPlace: { text: string; href?: string };
  page: InitiativePage | null;
};

export const initiatives: Initiative[] = [
  {
    id: "nanha-sitara",
    shift: { from: "two tired parents", to: "a whole village" },
    river:
      "Everything begins with a child. When parents, teachers and neighbours each know one small thing they can do, no child grows up alone.",
    findYourPlace: { text: "I want the children around me to do well." },
    page: {
      question: "Who raises a child when every grown-up is busy?",
      opening:
        "It used to be everyone. A grandmother's story, a neighbour's watchful eye, a teacher who came home for tea. Nanha Sitara brings that circle back, with one small, clear thing for each of us to do.",
      button: "Visit Nanha Sitara",
      visual: "night-sky",
      thereNow: [
        { label: "open", title: "Seven stages", text: "simple guidance for every age, from before birth to eighteen." },
        {
          label: "open",
          title: "A list for your role",
          text: "what a parent, school, village, locality, donor or public leader could do.",
        },
        {
          label: "open",
          title: "Five programs to read and use",
          text: "nutrition for mothers, a calm pregnancy, a childhood with less screen time, early reading and counting, and mindful parenting.",
        },
        { label: "open", title: "Ways to join in", text: "volunteer, or ask about a parent circle near you." },
      ],
      whoFor: "Parents, grandparents, teachers, and anyone who lives near a child.",
      thisWeek: "Ask a child what the best part of their day was. Then only listen.",
      receives: { text: "Calmer grown-ups, from Inner Technology.", from: ["inner-technology"] },
      passesOn: { text: "Curious young people, to TalentExcel.", to: ["talentexcel"] },
    },
  },
  {
    id: "inner-technology",
    shift: { from: "more answers", to: "deeper understanding" },
    river:
      "Machines can answer almost anything now. Knowing ourselves is still our own work. People who understand themselves choose better, and lead more gently.",
    findYourPlace: { text: "I want to understand myself better." },
    page: {
      question: "When machines can answer everything, what is left for us to understand?",
      opening:
        "Ourselves. A machine can tell you what to eat, where to work and how to reply. It cannot tell you what is enough. Inner Technology is a quiet place to sit with the questions that only you can answer.",
      button: "Begin with one question",
      visual: "stepwell",
      thereNow: [
        { label: "open", title: "Five questions", text: "one a week, from the outside in." },
        { label: "open", title: "Seven small days", text: "something to notice each day in your own life." },
        { label: "open", title: "Someone close", text: "one question to ask a person who knows you well." },
        { label: "open", title: "Study circles", text: "write and ask about one." },
      ],
      whoFor: "Anyone who has done well, or is trying to, and still wonders what it is all for.",
      thisWeek: "Each night, write down three things you chose that day, and how long the good feeling lasted.",
      receives: { text: "People from every other stream, whenever they need to pause.", from: [] },
      passesOn: { text: "Clearer minds and kinder leaders, to all of them.", to: [] },
      footNote: "If a question feels too heavy, put it down and talk to someone you trust.",
    },
  },
  {
    id: "talentexcel",
    shift: { from: "marks on paper", to: "work you can show" },
    river:
      "A young person learns a skill, uses it on something real, and leaves with proof. Confidence comes from having done it.",
    findYourPlace: { text: "I want to learn a skill by using it." },
    page: {
      question: "How do you get experience when every job asks for experience?",
      opening:
        "By doing something real. Nobody learned cricket from the rule book. At TalentExcel, you pick one skill, use it on real work, and leave with something you can show.",
      button: "Visit TalentExcel",
      visual: "work-sheet",
      thereNow: [
        { label: "open", title: "Join free", text: "choose a skill and find people learning it beside you." },
        { label: "open", title: "Work on something real", text: "apply to small projects posted by organisations." },
        { label: "open", title: "Offer real work", text: "a business or an NGO can post a project." },
        {
          label: "open",
          title: "Nominate someone",
          text: "name a person of any age whose work has helped others.",
        },
        {
          label: "open",
          offerId: "sprint",
          title: "The first Sprint",
          text: "one skill in 15 days, planned for 1 to 15 February 2027, for ages 18 and over.",
          until: "2027-02-01",
        },
        {
          label: "prepared",
          title: "What comes after",
          text: "use the skill on live projects, earn from it, then guide the next group.",
        },
      ],
      whoFor:
        "Students, recent graduates, people changing direction, and anyone who wants to become good at one thing.",
      thisWeek:
        "Find one small business near you and ask what takes up most of their time. Try to make one part of it easier.",
      receives: {
        text: "Young people who are beginning to know themselves, from Inner Technology.",
        from: ["inner-technology"],
      },
      passesOn: {
        text: "Capable hands, to SevaPremi, Incubator.in and 10xGrowth.",
        to: ["sevapremi", "incubator", "10xgrowth"],
      },
      programs: [
        { text: "Begin with a Sprint, then practise in an Internship.", href: "/programs", label: "See the programs" },
      ],
    },
  },
  {
    id: "sevapremi",
    shift: { from: "‘someone should’", to: "‘we did’" },
    river: "A few neighbours name one problem and solve it together. A place changes, and so do they.",
    findYourPlace: { text: "I want to fix something near my home." },
    page: {
      question: "Who fixes the small problem on our street that everyone walks past?",
      opening:
        "Usually, the person who finally stops. Then a neighbour joins, and then three more. SevaPremi helps young people and citizens make that first stop, and turn one shared problem into something solved.",
      button: "Visit SevaPremi",
      visual: "street",
      thereNow: [
        {
          label: "open",
          title: "Mission to Movement",
          text: "seven parts and four stages that turn a complaint or a hope into a plan others can join. You can write your own mission today.",
        },
        {
          label: "open",
          title: "Smart Human",
          text: "a guide to read, in English, Hindi, Marathi and Gujarati.",
        },
        {
          label: "open",
          title: "Mobile Mukti",
          text: "a program about phones and growing up, for under-18s and the adults around them.",
        },
        {
          label: "open",
          title: "CoCreation Hub",
          text: "gather 10 to 15 people around the place where you work or study.",
        },
        {
          label: "prepared",
          title: "Stories from the ground",
          text: "none are published yet, because each one will be checked first.",
        },
      ],
      whoFor: "Young people who want to do something, and neighbours who have waited long enough.",
      thisWeek: "Walk down your street with two neighbours. Agree on one thing worth fixing.",
      receives: { text: "Willing hands with real skills, from TalentExcel.", from: ["talentexcel"] },
      passesOn: {
        text: "True problems worth building for, to Incubator.in, and lessons from the ground, to SaSarjan.",
        to: ["incubator", "sasarjan"],
      },
    },
  },
  {
    id: "incubator",
    shift: { from: "looking for work", to: "creating it" },
    river:
      "An idea from anywhere gets a fair chance to become something people need. One venture that stands can feed many families.",
    findYourPlace: { text: "I have an idea." },
    page: {
      question: "How many good ideas never leave the notebook?",
      opening:
        "Most of them. Not because they are bad, but because the next step is hard to see and nobody is near to ask. Incubator.in walks beside you from the first page. You do not need a team, an office or a big city.",
      button: "Visit Incubator.in",
      visual: "seven-frames",
      thereNow: [
        {
          label: "open",
          title: "The Idea Bank",
          text: "200 ideas to start from, ten of them free to read.",
          url: "https://incubator.in/ideabank",
        },
        {
          label: "open",
          title: "Seven stages",
          text: "from idea to income and impact, at your own pace.",
          url: "https://incubator.in/i2ii",
        },
        {
          label: "prepared",
          offerId: "studio",
          title: "Venture SaSarjan Studio",
          text: "a panel of experts who listen, question, guide and back you.",
          url: "https://incubator.in/venture-sasarjan-studio",
        },
      ],
      whoFor:
        "Students, homemakers, professionals, researchers, shopkeepers: anyone with an idea that will not leave them alone.",
      thisWeek:
        "Tell your idea to five people who would use it. Write down what they say, not what you hoped they would say.",
      receives: {
        text: "Real problems, from SevaPremi, and capable people, from TalentExcel.",
        from: ["sevapremi", "talentexcel"],
      },
      passesOn: { text: "Young ventures ready to grow, to 10xGrowth.", to: ["10xgrowth"] },
      programs: [
        { text: "Have a team?", href: "/programs#launch-program", label: "See the 100-day Launch Program." },
        { text: "Building something already?", href: "/startups", label: "See how we support startups." },
      ],
      footNote: "Starting a venture carries risk. Begin small, and learn cheaply.",
    },
  },
  {
    id: "10xgrowth",
    shift: { from: "one person's effort", to: "an organisation that lasts" },
    river:
      "Good work should not stop when its founder is tired. With clear plans, simple systems and the right people, it can go on.",
    findYourPlace: { text: "I run something and want it to grow well." },
    page: {
      question: "Why does a good organisation struggle when its founder takes a holiday?",
      opening:
        "Because the recipe is in one person's head. Think of a wonderful home cook asked to feed a whole wedding. The love is there. What is missing is a kitchen. 10xGrowth helps good organisations build that kitchen.",
      button: "Visit 10xGrowth",
      visual: "kitchen",
      thereNow: [
        {
          label: "open",
          title: "A free first conversation",
          text: "talk through where your organisation is stuck.",
        },
        { label: "open", title: "Experts", text: "experienced people who work beside your own team." },
        { label: "open", title: "Systems", text: "tools set up around the way you already work." },
        { label: "open", title: "AI agents", text: "helpers for the work that repeats." },
        { label: "open", title: "Studio on Demand", text: "four studios, for Vision, Product, Story and Revenue." },
      ],
      whoFor: "Founders, family businesses, NGOs and institutions that do good work and want it to go further.",
      thisWeek: "Write down one task only you can do. Teach it to someone by Friday.",
      receives: { text: "Ventures ready to grow, from Incubator.in.", from: ["incubator"] },
      passesOn: {
        text: "Real projects for young people, to TalentExcel, and experienced guides, to every stream.",
        to: ["talentexcel"],
      },
    },
  },
  {
    id: "sasarjan",
    shift: { from: "systems made for people", to: "systems made with people" },
    river:
      "What the other six learn on the ground reaches the table where larger answers are shaped, with citizens, experts and institutions sitting together.",
    findYourPlace: { text: "I want to help with the bigger picture.", href: "/join" },
    page: null,
  },
];

/** Aims with no date, listed under "Our hope" on /about. */
export const hopes = [
  "an initiative for nature",
  "an open Kendra in many neighbourhoods",
  "public systems shaped together with the people who use them",
];

export const initiativePages = initiatives.filter(
  (i): i is Initiative & { page: InitiativePage } => i.page !== null,
);
