import { getOffer, rupees } from "../lib/offers";

/** Copy for /programs. Prices, lengths, dates and status come from offers.ts. */

const launch = getOffer("launch-program");

export const programsPage = {
  heading: "You do not learn to swim by reading about water",
  text: "There are four steps here, from an evening's talk to a real launch. Begin at the bank. Go in as far as you like, and come out whenever you want.",
  runBy: {
    before: "All four are run by the operations teams of our partner firms,",
    brands: ["incubator", "10xgrowth"],
  },
  /** Beside the button of a paid program that has no page of its own to pay on yet. */
  howToJoin:
    "Join by email. We will reply with how to begin and how to pay. Please pay only after that.",
  steps: [
    {
      offerId: "openminds",
      picture: "Sitting by the water",
      heading: "Sit by the water",
      text: "A friendly circle where people think aloud together. Come with a question, or come to find one.",
      leaveWith: "a question worth following, and people to follow it with",
      link: { label: "About the club", href: "/openminds" },
    },
    {
      offerId: "sprint",
      picture: "Dipping a foot",
      heading: "Dip your feet",
      text: "Fifteen days, one small thing, finished. Choose one short task, do a little each day, and hear from a real person what worked and what could be better.",
      leaveWith: "one finished piece you can show a friend",
    },
    {
      offerId: "internship",
      picture: "Swimming",
      heading: "Learn to swim",
      text: "One real project for sixty days, looked at every week by someone who guides you. This is where trying becomes knowing.",
      leaveWith: "work you have done, and the confidence that comes with it",
    },
    {
      offerId: "launch-program",
      picture: "Stepping out on the far side",
      heading: "Cross the river",
      text: "A hundred days for a team to take one idea out of the notebook. You talk to ten people who might need it, build the smallest version, and put it in their hands.",
      leaveWith: "something real that people have used, and a clear next step",
      small:
        typeof launch.price === "number" && launch.teamSize === 5
          ? `With five people, that is ${rupees(launch.price / 5)} each.`
          : undefined,
    },
  ] as {
    offerId: string;
    picture: string;
    heading: string;
    text: string;
    leaveWith: string;
    small?: string;
    link?: { label: string; href: string };
  }[],
  discord: {
    heading: "One room, wherever you live",
    text: "The Sprint, Internship and Launch Program run on Discord, a free app for talking and working in groups. If you can use WhatsApp, you can use Discord.",
    lines: ["Join from a phone or a laptop.", "Find your group's room.", "Say hello."],
  },
  which: {
    heading: "Which step is mine?",
    lines: [
      { text: "I am curious, but not sure about what.", offerId: "openminds" },
      { text: "I have two weeks and want to try something.", offerId: "sprint" },
      { text: "I know the skill I want. I need practice.", offerId: "internship" },
      { text: "We are a team with an idea.", offerId: "launch-program" },
    ],
    note: "You can start at any step. None needs the one before it.",
  },
  after: {
    heading: "After the last step",
    text: "A venture that has taken its first steps may wish to sit with experts at the Venture SaSarjan Studio. Someone who loves solving local problems may find a home in SevaPremi. Someone else may simply go back to work with clearer eyes. All of these count.",
    links: [
      { label: "How we support startups", href: "/startups" },
      { label: "About SevaPremi", href: "/initiatives/sevapremi" },
    ],
  },
  questions: {
    heading: "Questions people ask",
    items: [
      { q: "Do I need experience?", a: "No. Bring curiosity and a little time each day." },
      {
        q: "Can I do it beside college or a job?",
        a: "The three paid programs are virtual, so you can join from anywhere. A Sprint takes roughly 2 hours a day. For the others, ask us about the hours before you pay.",
      },
      {
        q: "Will I get a job or funding?",
        a: "We cannot promise either. We can promise honest work and honest feedback.",
      },
    ],
  },
  end: { heading: "The water is fine. Come and see.", button: "Start free with OpenMinds", href: "/openminds" },
};
