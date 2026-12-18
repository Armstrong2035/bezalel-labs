import type { Project } from "@/content/projects";
import { ProjectFacts } from "./project-facts";
import { ProjectVisual } from "./project-visual";

/**
 * A half-width project entry. Used for experiments, which sit two to a row.
 * The entry fills five rows of the parent grid (figure, name, summary,
 * description, facts). The subgrid aligns each row with the entry next to it.
 */
export function ProjectCompact({ project }: { project: Project }) {
  const nameId = `${project.slug}-name`;

  return (
    <article
      id={project.slug}
      aria-labelledby={nameId}
      className="row-span-5 grid grid-rows-subgrid gap-y-0 max-md:[&:not(:first-child)]:mt-16"
    >
      <ProjectVisual project={project} sizes="(min-width: 1376px) 620px, (min-width: 768px) 46vw, 100vw" />
      <h4 id={nameId} translate="no" className="face-condensed mt-7 text-heading">
        {project.name}
      </h4>
      <p className="mt-2 font-medium">{project.summary}</p>
      <p className="mt-3 max-w-[52ch] text-graphite">{project.description}</p>
      <ProjectFacts project={project} className="mt-6" />
    </article>
  );
}
