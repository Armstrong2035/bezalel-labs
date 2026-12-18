import { Facts, type Fact } from "@/components/facts";
import { Section } from "@/components/section";
import { site } from "@/content/site";

export function Studio() {
  const facts: Fact[] = [
    { term: "Legal name", value: site.legalName },
    ...(site.registrationNumber ? [{ term: "Registration", value: `RC ${site.registrationNumber}` }] : []),
    { term: "Founded by", value: site.founder.name },
    { term: "Based in", value: site.address ? `${site.address.city}, ${site.address.country}` : site.basedIn },
  ];

  return (
    <Section id="studio" title="Studio">
      <div className="grid gap-x-6 gap-y-12 lg:grid-cols-9">
        <div className="lg:col-span-5">
          <p className="max-w-[34ch] text-lead">
            Bezalel Labs is an applied AI studio based in {site.basedIn}. {site.founder.name} founded it and leads its
            product and engineering work.
          </p>
          <p className="mt-6 max-w-[50ch] text-graphite">
            The name comes from Bezalel, the craftsman in the Book of Exodus described as having wisdom, understanding
            and skill for his work. We took the name as a standard for ours.
          </p>
          {site.founder.url ? (
            <p className="mt-6">
              <a href={site.founder.url} className="link font-medium">
                {site.founder.name}’s website
              </a>
            </p>
          ) : null}
        </div>
        <Facts facts={facts} className="self-start lg:col-span-4 lg:col-start-6" />
      </div>
    </Section>
  );
}
