import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Colours for generated images. They match the tokens in globals.css. */
export const brandColors = {
  paper: "#ebefe5",
  plate: "#f7f8f3",
  grid: "#e2e8dc",
  rule: "#c6cfbd",
  graphite: "#4b5751",
  ink: "#172131",
  mark: "#2247b0",
  /** A lighter blue for marks on ink, where the normal blue has too little contrast. */
  markOnInk: "#6f8fe8",
};

/** The name of the display face in generated images. */
export const DISPLAY_FONT = "Archivo Condensed";

/** Loads Archivo at its condensed bold instance for the Open Graph images and the app icons. */
export async function loadDisplayFont() {
  const data = await readFile(join(process.cwd(), "assets/fonts/Archivo-CondensedBold.ttf"));
  return { name: DISPLAY_FONT, data, style: "normal" as const, weight: 700 as const };
}
