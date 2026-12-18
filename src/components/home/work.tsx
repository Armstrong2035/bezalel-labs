import { ProjectCompact } from "@/components/work/project-compact";
import { ProjectFeature } from "@/components/work/project-feature";
import { experiments, featuredProjects } from "@/content/projects";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap">
      <div className="border-t-2 border-ink pt-6 pb-8">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <h2 id="work-title" className="face-condensed col-span-12 text-title md:col-span-4 lg:col-span-3">
            Selected work
          </h2>
          <p className="col-span-12 max-w-[34ch] text-lead md:col-span-8 md:pt-1 lg:col-span-6">
            Products, research and experiments, each marked for what it is today.
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          {featuredProjects.map((project) => (
            <ProjectFeature key={project.slug} project={project} />
          ))}
        </div>

        {experiments.length > 0 ? (
          <div className="border-t border-ink py-10 md:py-14">
            <div className="grid grid-cols-12 gap-x-6 gap-y-2">
              <h3 className="face-condensed col-span-12 text-heading md:col-span-4 lg:col-span-3">Experiments</h3>
              <p className="col-span-12 text-graphite md:col-span-8 md:pt-1 lg:col-span-6">
                Early ideas, built far enough to test.
              </p>
            </div>
            <div className="mt-10 grid gap-x-6 md:grid-cols-2 md:gap-x-10">
              {experiments.map((project) => (
                <ProjectCompact key={project.slug} project={project} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
