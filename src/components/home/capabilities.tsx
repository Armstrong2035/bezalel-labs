import { Section } from "@/components/section";
import { capabilities } from "@/content/home";
import { figureNumber, projects } from "@/content/projects";

/** The lines of work, each with references to the figures that show it. */
export function Capabilities() {
  return (
    <Section id="what-we-build" title="What we build">
      <div className="border-y border-ink">
        <div className="hidden grid-cols-12 gap-x-6 py-2 text-caption text-graphite sm:grid">
          <p className="col-span-4">Line of work</p>
          <p className="col-span-5">What it is</p>
          <p className="col-span-3">Shown in</p>
        </div>
        <ul>
          {capabilities.map((capability) => (
            <li
              key={capability.title}
              className="grid grid-cols-12 gap-x-6 gap-y-2 border-t border-rule py-5 first:border-t-0 sm:first:border-t sm:first:border-ink md:py-6"
            >
              <h3 className="face-narrow col-span-12 text-heading sm:col-span-4">{capability.title}</h3>
              <p className="col-span-12 max-w-[40ch] text-graphite sm:col-span-5">{capability.body}</p>
              <ul className="col-span-12 flex flex-wrap gap-x-4 gap-y-1 text-small sm:col-span-3 sm:block sm:space-y-1">
                {capability.projects.map((slug) => {
                  const project = projects.find((entry) => entry.slug === slug);
                  if (!project) return null;
                  return (
                    <li key={slug}>
                      <a href={`#${slug}`} className="link">
                        Fig. {figureNumber(slug)}, <span translate="no">{project.name}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
