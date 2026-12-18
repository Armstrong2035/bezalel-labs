import Link from "next/link";
import { projects } from "@/content/projects";
import { guide } from "@/content/writing";
import { HeroDrawing } from "./hero-drawing";

/**
 * The opening: the name of what we are, what we do, the current work, and
 * a drawing of the method. The drawing is the only motion on the page.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="wrap pt-10 pb-20 md:pt-14 md:pb-28">
      <h1 id="hero-title" className="face-condensed text-display">
        Applied AI studio.
      </h1>

      <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-14">
        <div className="col-span-12 md:col-span-5 lg:col-span-4">
          <p className="max-w-[30ch] text-lead">
            We build practical AI applications. Some are our own products. For other companies, we find where AI will
            move a number that matters, then build it.
          </p>
          <p className="mt-5">
            <Link href={guide.path} className="link font-medium">
              Read our guide to finding AI opportunities
            </Link>
          </p>

          <nav aria-labelledby="current-work" className="mt-12">
            <h2 id="current-work" className="face-narrow text-small">
              Current work
            </h2>
            <ol className="mt-2 border-t border-ink">
              {projects.map((project, index) => (
                <li key={project.slug} className="border-b border-rule">
                  <a
                    href={`#${project.slug}`}
                    className="grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-3 py-2 transition-colors hover:text-mark"
                  >
                    <span className="text-caption text-graphite">Fig. {index + 1}</span>
                    <span translate="no">{project.name}</span>
                    <span className="text-caption text-graphite">{project.kind}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="col-span-12 md:col-span-7 lg:col-span-8">
          <HeroDrawing />
        </div>
      </div>
    </section>
  );
}
