import { joinLink } from "./topics";

/** Copy for /together. The river itself reads src/content/initiatives.ts. */

export const togetherPage = {
  heading: "Seven streams, one river",
  opening: [
    "India's oldest songs speak of a land of seven rivers. We like that picture. Each river begins small and far away, and each waters its own fields. Where they meet, they can change a landscape.",
    "We are building seven streams. One cares for children. One turns us inward. One teaches by doing. One serves the street outside. One helps an idea begin. One helps good organisations last. And one looks at the whole.",
  ],
  see: {
    heading: "What is worth changing",
    text: [
      "A child has a good school, and no one to talk to in the evening. A graduate has a degree, and nothing to show for it. A street has a hundred people who see the problem, and no one who begins. A notebook holds a good idea, and the page stays closed.",
      "None of these is anyone's fault. Each is a gap between people who would gladly help one another, if only they could meet.",
    ],
  },
  river: {
    heading: "The river",
    name: "Collective Prosperity",
    line: "From waiting for a better India to making one.",
  },
  meet: {
    heading: "What happens when they meet",
    label: "An imagined example",
    text: "In a small town, milk spoils before it reaches the market.",
    steps: [
      { brand: "sevapremi", text: "Neighbours and farmers sit together and find out where the milk is lost." },
      { brand: "talentexcel", text: "Students study the route and map the delays, as real work." },
      { brand: "incubator", text: "Two of them see an answer, and build a small cooling service." },
      { brand: "10xgrowth", text: "The service learns to run well in ten villages, not one." },
      {
        brand: "nanha-sitara",
        text: "Fresh milk reaches the children, and parents learn what growing bodies need.",
      },
      {
        brand: "inner-technology",
        text: "The team stops to ask what is enough, and who should share in the gain.",
      },
      {
        brand: "sasarjan",
        text: "What worked is written down and shared, so another district need not start again.",
      },
    ],
    closing: "No one did everything. Everyone did something.",
  },
  asha: {
    heading: "Meet Asha, who is not real yet",
    label: "An imagined life. A hope, not a forecast.",
    /** Text, or a brand id in braces that becomes a link to that initiative. */
    story:
      "Asha is born this year. Her neighbours know her name, because {nanha-sitara} taught her street how to care for a child together. At fifteen she sits with a question for a week, and {inner-technology} lets her take her time. At nineteen she learns a trade by doing it, with {talentexcel}. With {sevapremi} she helps bring her ward's old well back to life. At twenty-four she has an idea, and {incubator} gives it room. At thirty-two her company runs well without her, thanks to {10xgrowth}, so she is home for dinner. At forty she sits at {sasarjan}'s table, helping her district plan its water. Across the lane, a child is born. Asha already knows the name.",
  },
  waters: {
    heading: "What the river waters",
    items: [
      {
        name: "People",
        text: "who know themselves and can stand on their own feet.",
        brands: ["nanha-sitara", "inner-technology", "talentexcel"],
      },
      { name: "Organisations", text: "that do good work and last.", brands: ["incubator", "10xgrowth"] },
      { name: "Communities", text: "that solve what is in front of them.", brands: ["sevapremi", "sasarjan"] },
      { name: "Nature", text: "that gets back what we have taken.", brands: [] },
    ] as { name: string; text: string; brands: string[] }[],
    open: "No stream of ours carries this yet. It is the one we most hope someone will begin with us.",
    button: { label: "Start the conversation", href: joinLink("share-a-problem") },
  },
  place: {
    heading: "Which line sounds most like you today?",
    note: "You can move to another whenever you are ready. Most of us belong to more than one.",
  },
  end: {
    text: "Not sure yet? Come and sit with us first. It is free.",
    button: "Find an OpenMinds circle",
    href: "/openminds",
  },
};
