/**
 * Company facts for Bezalel Labs.
 *
 * The site shows these values in the footer, the contact section, the legal
 * pages and the structured data for search engines. Set a value only after
 * you verify it. When a value is null, the site does not show the related line.
 */

export type PostalAddress = {
  /** Street lines, for example ["12 Example Street", "Example District"]. */
  street: string[];
  city: string;
  state: string;
  country: string;
};

export type SocialLink = {
  /** The visible label, for example "LinkedIn". */
  label: string;
  href: string;
};

export type CompanyFacts = {
  name: string;
  legalName: string;
  /** The CAC registration number. Set it only after CAC confirms it. */
  registrationNumber: string | null;
  address: PostalAddress | null;
  /** A domain-based address, for example hello@your-domain. */
  email: string | null;
  /** The number in international format, for example "+234 ...". */
  phone: string | null;
  basedIn: string;
  founder: { name: string; url: string | null };
  socials: SocialLink[];
  /** The absolute origin of the site, without a trailing slash. */
  url: string;
  description: string;
};

/**
 * Finds the public origin of the site.
 * Set NEXT_PUBLIC_SITE_URL in production, for example https://your-domain.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site: CompanyFacts = {
  name: "Bezalel Labs",
  legalName: "Bezalel Labs Limited",
  registrationNumber: null,
  address: null,
  email: null,
  phone: null,
  basedIn: "Nigeria",
  founder: {
    name: "Armstrong Olusoji",
    url: "https://www.armstrongolusoji.com",
  },
  socials: [],
  url: resolveSiteUrl(),
  description:
    "Bezalel Labs is an applied AI studio in Nigeria. We build our own AI products, such as Edos, and AI systems for other companies, starting from a business goal.",
};

/** Formats the address as one line, for example for the footer. */
export function formatAddress(address: PostalAddress): string {
  return [...address.street, address.city, address.state, address.country].join(", ");
}

/** Returns the host of a URL without "www.", for example "poysis.com". */
export function displayHost(href: string): string {
  return new URL(href).host.replace(/^www\./, "");
}
