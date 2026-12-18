import type { Project } from "@/content/projects";
import { ProjectFacts } from "./project-facts";
import { ProjectVisual } from "./project-visual";

/** A full-width project entry with a large figure. Used for products, research and applied AI. */
export function ProjectFeature({ project }: { project: Project }) {
  const nameId = `${project.slug}-name`;

  return (
    <article
      id={project.slug}
      aria-labelledby={nameId}
      className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink py-10 md:py-14"
    >
      <ProjectVisual
        project={project}
        sizes="(min-width: 1376px) 750px, (min-width: 1024px) 56vw, 100vw"
        className="col-span-12 lg:col-span-7"
      />
      <div className="col-span-12 lg:col-span-5 lg:pl-4 xl:pl-8">
        <h3 id={nameId} translate="no" className="face-condensed text-title">
          {project.name}
        </h3>
        <p className="mt-3 text-lead font-medium">{project.summary}</p>
        <p className="mt-4 max-w-[48ch] text-graphite">{project.description}</p>
        <ProjectFacts project={project} className="mt-8" />
      </div>
    </article>
  );
}
