/**
 * The projects in the "Selected work" section.
 *
 * To add a project, add one entry to the list. The homepage shows each
 * "Experiment" in the experiments group and every other kind as a feature.
 * The order of the list is the order on the page.
 *
 * Do not add a URL that is not live. Do not add a screenshot without the
 * permission of its owner.
 */

import type { StaticImageData } from "next/image";

export type ProjectKind = "Product" | "Research" | "Applied AI" | "Experiment";

export type DiagramName = "edos" | "poysis" | "product-scout" | "concierge" | "business-model" | "chess";

export type ProjectVisual =
  | {
      type: "diagram";
      diagram: DiagramName;
      /** Says what the diagram shows. The site adds "Diagram." before it. */
      caption: string;
    }
  | {
      type: "image";
      /** A static import from src/assets gives the best image delivery. */
      src: StaticImageData;
      alt: string;
      caption?: string;
    };

export type Project = {
  /** The anchor on the homepage, for example /#edos. */
  slug: string;
  name: string;
  /** Set to true when the name is not final. */
  workingTitle?: boolean;
  kind: ProjectKind;
  status: string;
  /** One line that says what the project is. */
  summary: string;
  /** Two or three sentences at most. */
  description: string;
  /** The independent public website, when one is live. */
  url?: string;
  /** The legal entity that sells the product, when it has customers. */
  operator?: string;
  visual: ProjectVisual;
};

export const projects: Project[] = [
  {
    slug: "edos",
    name: "Edos",
    kind: "Product",
    status: "First commercial product",
    summary: "A narrative engine for long-form content.",
    description:
      "Edos reads a whole transcript, finds the ideas that matter and how they connect, then turns them into structured content. An idea from minute four and one from minute forty can sit on consecutive slides. Its first use is turning transcripts into social media carousels.",
    // TODO: Add the URL of the Edos website when it is live.
    operator: "Bezalel Labs Limited",
    visual: {
      type: "diagram",
      diagram: "edos",
      caption: "Edos links ideas from across a transcript, then puts them in order for a carousel.",
    },
  },
  {
    slug: "poysis",
    name: "Poysis",
    kind: "Research",
    status: "In development",
    summary: "A knowledge archive that cites its sources.",
    description:
      "Poysis turns a collection of sources, such as documents and videos, into an archive you can search and question. Each answer cites the source it came from. You can build notebooks from what you find.",
    url: "https://www.poysis.com",
    visual: {
      type: "diagram",
      diagram: "poysis",
      caption: "An answer with each claim traced back to the source it came from.",
    },
  },
  {
    slug: "product-scout",
    name: "Product Scout",
    workingTitle: true,
    kind: "Product",
    status: "Working prototype",
    summary: "Guided product search for Shopify stores.",
    description:
      "Product Scout reads a store’s whole catalogue and learns what each product is for. A shopper can describe a problem in their own words and get the products that solve it, each with the reason it fits. Searches for things the store does not stock go to the merchant as ideas for what to stock next.",
    visual: {
      type: "diagram",
      diagram: "product-scout",
      caption: "A shopper’s need matched to three products in a catalogue, each with the reason it fits.",
    },
  },
  {
    slug: "curl-concierge",
    name: "Curl Concierge",
    kind: "Applied AI",
    status: "In development",
    summary: "A diagnostic advisor for hair care.",
    description:
      "Curl Concierge asks about a customer’s hair and concerns, works out what it needs, and recommends a routine and products. It pairs AI reasoning with the knowledge of hair-care specialists.",
    visual: {
      type: "diagram",
      diagram: "concierge",
      caption: "Questions lead to an assessment, and the assessment leads to a routine.",
    },
  },
  {
    slug: "business-model",
    name: "Business Model App",
    workingTitle: true,
    kind: "Experiment",
    status: "Prototype",
    summary: "A thinking tool for founders.",
    description:
      "An AI-assisted application for working through a business model: who the customers are, what they value, which market to focus on, and the commercial assumptions underneath. The aim is to turn that reasoning into practical next steps.",
    visual: {
      type: "diagram",
      diagram: "business-model",
      caption: "The parts of a business model, laid out to work through one by one.",
    },
  },
  {
    slug: "chess-trainer",
    name: "Chess Trainer",
    workingTitle: true,
    kind: "Experiment",
    status: "Early prototype",
    summary: "An experiment in chess education.",
    description:
      "It explores training built on ideas that carry from game to game: piece coordination, pawn structure, opening principles, tactics, and how a piece’s role changes as the position does. The aim is to play well with whatever pieces the board gives you.",
    visual: {
      type: "diagram",
      diagram: "chess",
      caption: "A bishop and a knight that control the same two squares.",
    },
  },
];

/** The figure number of a project on the homepage. Figures follow the order of the list. */
export function figureNumber(slug: string) {
  return projects.findIndex((project) => project.slug === slug) + 1;
}

export const featuredProjects = projects.filter((project) => project.kind !== "Experiment");
export const experiments = projects.filter((project) => project.kind === "Experiment");
