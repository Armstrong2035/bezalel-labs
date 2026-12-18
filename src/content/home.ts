/**
 * Copy for the homepage sections. The hero, studio and contact copy is in
 * the related component, because it is short and does not repeat.
 *
 * The approach and the process come from the guide "Precise, not popular"
 * in src/content/writing. Keep the two in agreement.
 */

export type Entry = { title: string; body: string };

/** The small drawing beside a principle. See src/components/home/principle-glyph.tsx. */
export type Glyph = "measure" | "section" | "record" | "ladder";

export type Principle = Entry & { glyph: Glyph };

/** A line of work, with the slugs of the projects that show it. */
export type Capability = Entry & { projects: string[] };

export const principles: Principle[] = [
  {
    title: "Precise, not popular",
    glyph: "measure",
    body: "We start from a business goal with a number attached, or from records of how the work really happens. The tool comes last.",
  },
  {
    title: "Look below the interface",
    glyph: "section",
    body: "Customers see a slow reply. The cause usually sits lower, in the data staff need or in the rules that decide what happens next.",
  },
  {
    title: "Write down what experts know",
    glyph: "record",
    body: "Many businesses run on the judgement of a few experienced people. We capture that judgement, so the business keeps it and a system can use it.",
  },
  {
    title: "Climb only as high as the problem needs",
    glyph: "ladder",
    body: "Sometimes the right fix is a simpler process or ordinary software. We use AI where it earns its cost, and we say so when it does not.",
  },
];

export const capabilities: Capability[] = [
  {
    title: "AI products",
    body: "Complete AI applications that we build and run under their own names.",
    projects: ["edos", "product-scout"],
  },
  {
    title: "Systems for companies",
    body: "We audit one workflow against one business goal, then build what the audit supports. Sometimes that is not AI at all.",
    projects: ["curl-concierge"],
  },
  {
    title: "Research",
    body: "Longer work on how people store, search and question what they know.",
    projects: ["poysis"],
  },
  {
    title: "Experiments",
    body: "Small builds that test where AI can help people learn or work.",
    projects: ["business-model", "chess-trainer"],
  },
];

export const processSteps: Entry[] = [
  {
    title: "Set the goal",
    body: "We agree one measure with you: its value today, the target, the deadline and the owner. If the problem is unclear, we start from your records.",
  },
  {
    title: "Map the work",
    body: "We follow one workflow through its interface, its data and its rules. We talk to the people who do the work.",
  },
  {
    title: "Test the options",
    body: "We list options with and without AI. Each one stays a hypothesis until it passes a small test with a threshold set in advance.",
  },
  {
    title: "Build and measure",
    body: "We build what passed the test. Then we measure the payback and check that it holds as the work changes.",
  },
];
