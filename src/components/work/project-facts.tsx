import { Facts, type Fact } from "@/components/facts";
import type { Project } from "@/content/projects";
import { displayHost } from "@/content/site";

export function ProjectFacts({ project, className }: { project: Project; className?: string }) {
  const facts: Fact[] = [
    { term: "Type", value: project.kind },
    { term: "Status", value: project.status },
  ];

  if (project.workingTitle) {
    facts.push({ term: "Name", value: "Working title" });
  }

  if (project.operator) {
    facts.push({ term: "Operated by", value: project.operator });
  }

  if (project.url) {
    facts.push({
      term: "Website",
      value: (
        <a href={project.url} className="link">
          {displayHost(project.url)}
        </a>
      ),
    });
  }

  return <Facts facts={facts} className={className} />;
}
