/**
 * The long-form writing that the site publishes. The text of each piece is
 * an MDX file in src/content/writing.
 */

export type Writing = {
  /** The URL path of the page. */
  path: string;
  /** The MDX file in src/content/writing. */
  source: string;
  title: string;
  subtitle: string;
  /** The reader that the piece is for. */
  audience: string;
  /** The meta description for search engines and link previews. */
  description: string;
  /** The publication date, as YYYY-MM-DD. */
  published: string;
};

export const guide: Writing = {
  path: "/precise-not-popular",
  source: "precise-not-popular.mdx",
  title: "Precise, not popular",
  subtitle: "How to find AI opportunities in your organisation",
  audience: "A short guide for CEOs and COOs of mid-size companies.",
  description:
    "A guide for CEOs and COOs of mid-size companies. Find where AI can move a business goal, test each option with and without AI, and measure the return.",
  published: "2026-12-17",
};

/** Formats a YYYY-MM-DD date as, for example, "17 December 2026". */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
