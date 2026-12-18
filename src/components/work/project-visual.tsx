import Image from "next/image";
import { Diagram } from "@/components/diagrams";
import { figureNumber, type Project } from "@/content/projects";

type ProjectVisualProps = {
  project: Project;
  /** The image width on the page, for responsive image delivery. */
  sizes: string;
  className?: string;
};

/**
 * A project figure: a drawing sheet with the diagram or the screenshot, and
 * a title block under it with the figure number, the name and the kind. The
 * caption says "Diagram" so that no one takes a drawing for a screenshot.
 */
export function ProjectVisual({ project, sizes, className = "" }: ProjectVisualProps) {
  const visual = project.visual;

  return (
    <figure className={`plate ${className}`}>
      <div className="relative aspect-[3/2] overflow-hidden">
        {visual.type === "image" ? (
          <Image src={visual.src} alt={visual.alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
        ) : (
          <Diagram name={visual.diagram} />
        )}
      </div>
      <figcaption className="grid grid-cols-[auto_1fr] border-t border-ink bg-plate text-small">
        <span className="face-narrow border-r border-ink px-3 py-2">Fig. {figureNumber(project.slug)}</span>
        <span className="px-3 py-2 text-graphite">
          {visual.type === "diagram" ? <span className="font-medium text-ink">Diagram. </span> : null}
          {visual.caption}
        </span>
      </figcaption>
    </figure>
  );
}
