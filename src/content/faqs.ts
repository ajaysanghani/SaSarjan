import { siteConfig } from "@/config/site";

export type Faq = {
  id: string;
  question: string;
  answer: string[];
  link?: { label: string; href: string; external?: boolean };
};

const { links, contactEmail } = siteConfig;

/**
 * Frequently asked questions.
 *
 * Answers about status, governance and privacy must state only verified facts
 * and configured policies. Update them as arrangements are confirmed.
 */
export const faqs: Faq[] = [
  {
    id: "purpose",
    question: "What is SaSarjan for?",
    answer: [
      "To bring people, ideas, expertise, organisations and capital to one table, so that problems too big for any one of us can be understood and solved together.",
      "We work through seven initiatives. Each works on one change, and together they are one effort.",
    ],
  },
  {
    id: "who",
    question: "Who can participate?",
    answer: [
      "Anyone who cares about India's future and wants to contribute constructively — across professions, generations, genders, languages and locations. Experienced professionals, researchers, entrepreneurs, public servants, community practitioners, students and curious citizens are all welcome.",
    ],
  },
  {
    id: "qualifications",
    question: "Do I need formal qualifications?",
    answer: [
      "No. Formal qualifications are welcome, but they are not required. Practical experience, demonstrated ability and lived knowledge are valued alongside them.",
    ],
  },
  {
    id: "location",
    question: "Can I contribute from any state or Union Territory?",
    answer: [
      "Yes. We welcome people from every state and Union Territory, from villages, towns and cities alike. The Sprint, Internship and Launch Program are virtual. OpenMinds circles meet in person, and you could begin one where you live.",
    ],
  },
  {
    id: "time",
    question: "Can I participate while studying or working full-time?",
    answer: [
      "Yes. Tell us your approximate availability when you join, and contribute in ways that fit around your other commitments.",
    ],
  },
  {
    id: "language",
    question: "Can I contribute in an Indian language other than English?",
    answer: [
      "Yes, and we encourage it. How well we can support each language will depend on the people who join, so please tell us your preferred languages in the form.",
    ],
  },
  {
    id: "pathways",
    question: "How can I take part?",
    answer: [
      "Begin with what you would like to bring: an idea, a skill, some time, a space or support. The Join page leads you to a page that explains each one before it asks you for anything. You can change how you contribute over time.",
    ],
  },
  {
    id: "after-form",
    question: "What happens after I join?",
    answer: [
      "The organising team reviews each registration to understand your interests, skills and availability, and connects you with relevant conversations and activities.",
      "Joining does not guarantee a particular role, appointment, employment or decision-making responsibility.",
    ],
  },
  {
    id: "transparency",
    question: "How will transparency and accountability be maintained?",
    answer: [
      "Transparency is one of our principles. On the About page we say what runs today, what is being prepared and what is still a hope, with the date we last checked.",
      "We describe our working arrangements openly and refine them based on what we learn.",
    ],
  },
  {
    id: "data",
    question: "How will my information be used?",
    answer: [
      "The information you choose to share when you join is used to understand your interests and to contact you about participation. We ask only for what is useful for that purpose — never for Aadhaar numbers or identity documents. Any demographic questions are optional.",
      "Applications and messages are stored in private Notion databases that only our core organising team can see. Notion is a third-party service, so its own terms and privacy policy also apply.",
      ...(contactEmail
        ? [`For questions about your information, contact ${contactEmail}.`]
        : []),
    ],
    link: { label: "Read the privacy notice", href: links.privacyNoticeUrl, external: !links.privacyNoticeUrl.startsWith("/") },
  },
];
