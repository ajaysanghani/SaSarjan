import { getOffer, priceText } from "../lib/offers";
import { studio } from "./offers";

/** Copy for /startups. Studio dates, fee and links come from offers.ts. */

const launch = getOffer("launch-program");

export const startupsPage = {
  label: "Bharat SaSarjan startups, with Incubator.in",
  heading: "Build a venture that solves something real",
  text: "A tiffin service, a farm tool, a new medicine. If it solves a problem people truly have, it belongs here. Bharat SaSarjan brings the problems and the people. Incubator.in helps you build.",
  visit: "Visit Venture SaSarjan Studio",
  looking: { label: "I am still looking for an idea", href: "https://incubator.in/ideabank" },
  studio: {
    heading: "Venture SaSarjan Studio",
    text: "Each cohort begins with one lead expert and grows to a panel of five. They listen, question, guide and back you, like co-creators, not critics.",
    tracks: [
      { name: "Incubation", text: "For an idea or early version.", goal: "your first paying customers" },
      { name: "Acceleration", text: "For a venture that already has customers.", goal: "steady growth" },
    ],
    fee: `Application fee ${priceText(getOffer("studio"))}, which includes ${studio.feeIncludes}.`,
  },
  gully: {
    heading: "Twenty kinds of ventures, from simple to daring",
    text: "Think of a cricket journey: gully, club, Ranji, then India. Anyone can begin at any level.",
    steps: [
      {
        name: "Start small",
        level: "Gully",
        items: [
          "Neighbourhood shops and services",
          "Home and very small businesses",
          "Franchises and dealerships",
          "Traditional trades made modern",
          "Rural businesses and cooperatives",
        ],
      },
      {
        name: "Build steadily",
        level: "Club",
        items: [
          "Ready-made service packages",
          "Teaching and training",
          "Brands sold directly to customers",
          "Creators and communities",
          "Enterprises that serve society",
        ],
      },
      {
        name: "Reach more people",
        level: "Ranji",
        items: [
          "Services made easier by technology",
          "Marketplaces",
          "Software for Bharat",
          "Money and payments",
          "Making things in India",
        ],
      },
      {
        name: "Dream big",
        level: "India",
        items: [
          "Roads, energy and other infrastructure",
          "Entirely new kinds of business",
          "New ways of doing old things",
          "Inventions from science",
          "The boldest ideas",
        ],
      },
    ],
  },
  today: {
    heading: "Where are you today?",
    items: [
      {
        say: "I have no idea yet.",
        text: "The Idea Bank has 200 ideas, ten free to read.",
        link: { label: "Open the Idea Bank", href: "https://incubator.in/ideabank" },
      },
      {
        say: "I have an idea.",
        text: "Share it and see the seven stages, or apply for Incubation when applications are open.",
        link: { label: "See the seven stages", href: "https://incubator.in/i2ii" },
      },
      {
        say: "I have customers.",
        text: "The Acceleration track of the Studio is meant for you.",
        link: { label: "Look at Acceleration", href: studio.url },
      },
    ],
  },
  launch: {
    heading: "Have a team, but nothing launched yet?",
    text: `The Launch Program gives a team of up to five a hundred days to put an idea in front of real people. It is virtual, on Discord, and costs ${priceText(launch).split(" ")[0]} for the whole team.`,
    link: { label: "See the Launch Program", href: "/programs#launch-program" },
  },
  desk: {
    heading: "A desk near home",
    text: "As Kendras open, founders could find a desk, a guide and honest company close to home.",
    link: { label: "About the Kendra", href: "/kendra" },
  },
  experts: {
    heading: "Pull up a chair",
    text: "Your experience could light the way for a young team. Guide a cohort, open a door, or back a venture.",
    button: "Join as a panelist or CoCreator",
  },
  end: "Starting a venture carries risk, and it is not right for everyone. Begin small, and learn cheaply.",
};
