import { getOffer, rupees } from "../lib/offers";

/** Copy for the home page. The wall, the river and the offers come from their own files. */

export const hero = {
  heading: "Together, let us solve the unsolved.",
  text: "A child with no one to talk to. A street nobody repairs. A good idea no one backs. A dying lake. Some problems are too big for any one of us. SaSarjan brings us together to solve them.",
  who: "Students, parents, professionals, institutions, founders and funders: bring an idea, a skill, a space or an hour.",
  primary: "Find a question you care about",
  secondary: "See how you can help",
};

export const wall = {
  heading: "Which of these keeps you thinking?",
  help: "I can help with this",
  last: "What would you add?",
  all: "See all the areas we care about",
};

/** The five things SaSarjan brings to one table. Always these five, in this order. */
export const fiveThings = {
  heading: "Five things, one hand",
  text: "Each is useful alone. Like five fingers, they can lift something only when they work together.",
  example: "An imagined example",
  /** The note above the hand: a question id from questions.ts. */
  questionId: "dying-lake",
  items: [
    { name: "People", example: "A fisherman notices that the water has changed.", about: "who care enough to begin" },
    {
      name: "Ideas",
      example: "A student asks what the lake looked like thirty years ago.",
      about: "from anyone, at any age",
    },
    {
      name: "Expertise",
      example: "A scientist finds where the dirty water enters.",
      about: "earned in work and in life",
    },
    {
      name: "Organisations",
      example: "A school and a housing society agree to look after one bank.",
      about: "that give an idea reach",
    },
    {
      name: "Capital",
      example: "A local business pays for the first filter.",
      about: "money, rooms, tools and time",
    },
  ],
  closing: "Take away any one, and the lake stays as it is.",
};

export const streams = {
  heading: "Seven streams, one river",
  text: "No single effort can change the course of a country. But small streams, flowing the same way, become a river. Here is the change each of ours is working towards.",
  river: "Collective Prosperity",
  closing: "Together: from waiting for a better India to making one.",
  link: "How the seven work together",
};

export const steps = {
  heading: "You do not learn to swim by reading about water",
  text: "Begin at the bank. Go in as far as you like.",
  lines: {
    openminds: "Sit by the water. Listen, talk, and find your question.",
    sprint: "Dip your feet. Try one small thing and finish it.",
    internship: "Learn to swim. Practise on real work.",
    "launch-program": "Cross the river. Launch what you have been building.",
  } as Record<string, string>,
  note: "The Sprint, Internship and Launch Program are virtual and run on Discord, so you can join from any town.",
  link: "Find your step",
};

export const studioTeaser = {
  label: "Bharat SaSarjan startups, with Incubator.in",
  heading: "Venture SaSarjan Studio",
  text: "Bring an idea, or a venture that already has customers. A panel of experts will listen, question, guide and back you, like co-creators, not critics.",
  fee: `Application fee ${rupees(getOffer("studio").price as number)}`,
  visit: "Visit the Studio",
  more: "How we support startups",
};

export const doors = {
  campus: {
    heading: "To every university: what would we love to see our young people do?",
    text: "Let us begin by sitting in a circle. If the circle grows, it may one day want a home on your campus. We call that home a Bharat SaSarjan Kendra.",
    link: "Read the invitation",
  },
  space: {
    heading: "Do you have a space that could bring people together?",
    text: "From 1,000 to 10,000 square feet, a room could become a place to read, learn, meet, eat well and start something new.",
    link: "See what fits in your space",
  },
};

export const bring = {
  heading: "There is a place for you here",
  text: "Choose the line that sounds like you. Read first. There is nothing to sign.",
  more: "More ways to take part",
};

export const close = {
  heading: "The future of India is not a place we will reach. It is something we are making.",
  hindi: {
    label: "हिन्दी में",
    heading: "आइए, मिलकर उन सवालों के जवाब खोजें जिनका जवाब अभी किसी के पास नहीं है।",
    text: "एक बच्चा जिससे बात करने वाला कोई नहीं। एक गली जिसे कोई ठीक नहीं करता। एक सूखती झील। कुछ समस्याएँ किसी एक के बस की नहीं होतीं। स सर्जन हमें साथ लाता है। आप एक विचार, एक हुनर, एक जगह या एक घंटा ला सकते हैं।",
    link: "एक समस्या बताएँ",
  },
};
