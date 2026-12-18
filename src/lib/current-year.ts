import { cacheLife } from "next/cache";

/**
 * Returns the current year for the copyright line.
 * The cache keeps the page static. The value refreshes once a day.
 */
export async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
