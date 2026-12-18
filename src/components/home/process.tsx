import { Section } from "@/components/section";
import { processSteps } from "@/content/home";

/** The index of the step that decides whether to build. Its node is a decision diamond. */
const DECISION_STEP = 2;

/**
 * The process as a track with four stations. The test is a decision point,
 * so its station is a diamond, as in a flowchart.
 */
export function Process() {
  return (
    <Section id="process" title="Process" intro="How we work with a company, from the goal to the launch.">
      <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
        {processSteps.map((step, index) => (
          <li key={step.title} className="relative border-t-2 border-ink pt-7">
            {index === DECISION_STEP ? (
              <span
                aria-hidden="true"
                className="absolute -top-[7px] left-0 size-3 rotate-45 border-2 border-mark bg-paper"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute -top-[7px] left-0 size-3 rounded-full border-2 border-ink bg-paper"
              />
            )}
            <span aria-hidden="true" className="face-condensed block text-title leading-none text-graphite">
              {index + 1}
            </span>
            <h3 className="face-narrow mt-4 text-heading">{step.title}</h3>
            <p className="mt-3 max-w-[36ch] text-graphite">{step.body}</p>
            {index === DECISION_STEP ? (
              <p className="face-note mt-3 text-small">Only an option that passes goes on to the build.</p>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
