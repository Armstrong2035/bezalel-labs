import type { ReactNode } from "react";

export type Fact = { term: string; value: ReactNode };

type FactsProps = {
  facts: Fact[];
  className?: string;
};

/**
 * A short list of labelled facts, set like the title block of a drawing:
 * an ink frame, one fact to a row.
 */
export function Facts({ facts, className = "" }: FactsProps) {
  return (
    <dl className={`border border-ink bg-plate text-small ${className}`}>
      {facts.map((fact) => (
        <div
          key={fact.term}
          className="grid grid-cols-[8rem_1fr] border-t border-rule first:border-t-0 [&>*]:px-3 [&>*]:py-2"
        >
          <dt className="border-r border-rule text-graphite">{fact.term}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
