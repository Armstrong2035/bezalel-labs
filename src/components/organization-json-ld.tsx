import { site } from "@/content/site";

/**
 * Structured data that tells search engines which company owns the site.
 * Only verified facts from src/content/site.ts go into it.
 */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/apple-icon`,
    description: site.description,
    founder: {
      "@type": "Person",
      name: site.founder.name,
      ...(site.founder.url ? { url: site.founder.url } : {}),
    },
    ...(site.email ? { email: site.email } : {}),
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.street.join(", "),
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            addressCountry: site.address.country,
          },
        }
      : {}),
    ...(site.socials.length > 0 ? { sameAs: site.socials.map((social) => social.href) } : {}),
  };

  return (
    <script
      type="application/ld+json"
      // The JSON comes from our own config. The replace stops a "</script>" break-out.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
