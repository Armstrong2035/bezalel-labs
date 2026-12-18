import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Makes the anchor for a heading, for example "Chapter 8: Prioritise" gives
 * "chapter-8-prioritise". The MDX headings and the table of contents both
 * use this function, so their links always match.
 */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export type OutlineEntry = {
  id: string;
  /** The chapter number, or null for a part with no number. */
  number: string | null;
  label: string;
};

export type Outline = {
  entries: OutlineEntry[];
  /** The reading time, rounded to five minutes. */
  minutes: number;
};

const WORDS_PER_MINUTE = 230;

/**
 * Reads the "## " headings and the word count of an MDX file in
 * src/content/writing. Call it at build time only.
 */
export async function readOutline(file: string): Promise<Outline> {
  // The fixed folder stops the build from tracing the whole project.
  const source = await readFile(join(process.cwd(), "src/content/writing", file), "utf8");

  const entries = [...source.matchAll(/^## (.+)$/gm)].map(([, heading]) => {
    const chapter = heading.match(/^Chapter (\d+): (.+)$/);
    return {
      id: slugify(heading),
      number: chapter ? chapter[1] : null,
      label: chapter ? chapter[2] : heading.split(":")[0],
    };
  });

  const words = source.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(5, Math.round(words / WORDS_PER_MINUTE / 5) * 5);

  return { entries, minutes };
}
