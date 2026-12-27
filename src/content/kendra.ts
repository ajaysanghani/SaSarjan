/** Copy for /kendra, and the example floor plans. Everything here is planned, so it says "could". */

export type Room = { name: string; /** x, y, width, height as a share of the plan, 0 to 100. */ at: [number, number, number, number] };

export type KendraSize = {
  name: string;
  meaning: string;
  from: number;
  to: number;
  suits: string;
  rooms: Room[];
};

export const kendraSizes: KendraSize[] = [
  {
    name: "Ankur",
    meaning: "the sprout",
    from: 1000,
    to: 1999,
    suits: "a housing society, a school or a shop-front",
    rooms: [
      { name: "A circle room for 15 to 30 people", at: [0, 0, 62, 66] },
      { name: "A poster wall", at: [62, 0, 38, 22] },
      { name: "A bookshelf", at: [62, 22, 38, 22] },
      { name: "4 laptop seats", at: [62, 44, 38, 56] },
      { name: "A weekend table for local makers", at: [0, 66, 62, 34] },
    ],
  },
  {
    name: "Shakha",
    meaning: "the branch",
    from: 2000,
    to: 4999,
    suits: "a college, a community hall or an NGO office",
    rooms: [
      { name: "A workshop room for 30", at: [0, 0, 50, 50] },
      { name: "A poster gallery", at: [50, 0, 50, 18] },
      { name: "A reading corner and bookshop", at: [50, 18, 50, 32] },
      { name: "10 laptop seats", at: [0, 50, 34, 50] },
      { name: "A healthy food counter", at: [34, 50, 32, 26] },
      { name: "Shelves for local makers", at: [34, 76, 32, 24] },
      { name: "Desks for 4 founder teams", at: [66, 50, 34, 50] },
    ],
  },
  {
    name: "Vat",
    meaning: "the banyan",
    from: 5000,
    to: 10000,
    suits: "a university campus or a city centre",
    rooms: [
      { name: "A hall for 100", at: [0, 0, 46, 46] },
      { name: "Two rooms for 25", at: [46, 0, 54, 24] },
      { name: "A library", at: [46, 24, 54, 22] },
      { name: "20 laptop seats", at: [0, 46, 30, 30] },
      { name: "A cafe", at: [30, 46, 34, 30] },
      { name: "A weekly bazaar", at: [0, 76, 64, 24] },
      { name: "Desks for 10 founder teams", at: [64, 46, 36, 32] },
      { name: "A quiet room", at: [64, 78, 36, 22] },
    ],
  },
];

export const kendraPage = {
  heading: "Your space could bring a neighbourhood together",
  text: "We picture a Bharat SaSarjan Kendra as a friendly local centre where children, youth, parents, elders and young founders could read, learn, meet and build together. It could live in any space from 1,000 to 10,000 square feet. We are looking for people who would like to shape it with us.",
  see: "See what fits in your space",
  plan: {
    heading: "What could fit",
    note: "An example. Your Kendra will be shaped with you.",
    slider: "Size of your space",
  },
  inside: {
    heading: "What could happen inside",
    groups: [
      { who: "Children and parents", what: "parents' workshops, reading circles." },
      { who: "Youth", what: "OpenMinds Club, SevaPremi fellowship meet-ups, digital skills." },
      { who: "Elders", what: "smartphone help, storytelling, guiding the young." },
      {
        who: "Founders",
        what: "desks, guidance and a path to Incubator.in.",
        link: { label: "How we support startups", href: "/startups" },
      },
      {
        who: "Everyone",
        what: "the library, healthy food, quiet time, and the Sahayog Bazaar for neighbourhood makers.",
      },
    ] as { who: string; what: string; link?: { label: string; href: string } }[],
  },
  museum: {
    heading: "Walls that ask questions",
    text: "Every Kendra would carry an open museum: 20 posters on what happens there and on ideas worth living by. You could walk in and take five minutes. No ticket needed.",
  },
  day: {
    heading: "How a day could look",
    parts: [
      { when: "Morning", what: "elders and quiet time" },
      { when: "Afternoon", what: "digital skills and reading" },
      { when: "Evening", what: "youth and parents" },
      { when: "Weekend", what: "bazaar and family workshops" },
    ],
  },
  who: {
    heading: "Who could open one",
    text: "Schools, housing societies, trusts and NGOs, companies giving back to their neighbourhood, and people who simply have a space and care.",
    university: "For universities and colleges, there is a separate invitation.",
  },
  bring: {
    heading: "What each of us could bring",
    you: { heading: "You", items: ["a space", "someone who loves the place", "your knowledge of the neighbourhood"] },
    us: {
      heading: "SaSarjan",
      items: [
        "layout ideas",
        "the open museum posters",
        "session guides",
        "training for facilitators",
        "links to our initiatives",
      ],
    },
  },
  begins: {
    heading: "How it begins",
    steps: [
      "We talk.",
      "We hold one open day in your space, just as it is.",
      "We listen to who came, and what they wanted.",
      "We shape the rest together, one step at a time.",
    ],
    note: "Please do not build or spend anything before that first day.",
  },
  questions: {
    heading: "Questions people ask",
    items: [
      {
        q: "Can we begin with less than 1,000 square feet?",
        a: "Yes, begin with an OpenMinds circle. It needs only a quiet room.",
      },
      { q: "Do we need to run everything?", a: "No. Begin with what your neighbourhood needs most." },
      {
        q: "What does it cost?",
        a: "It depends on the space and on what you want in it. We work that out together, openly.",
      },
    ],
  },
  end: "Shall we stand in your space together?",
};
