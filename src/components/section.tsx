import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  /** One line under the title that says what the section holds. */
  intro?: ReactNode;
  children: ReactNode;
};

/**
 * A homepage section, set like an entry in a notebook: a heavy ink rule,
 * the title in the left column and the content in the right column. The
 * columns stack on narrow screens.
 */
export function Section({ id, title, intro, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="wrap">
      <div className="grid grid-cols-12 gap-x-6 gap-y-10 border-t-2 border-ink pt-6 pb-20 md:pb-28">
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <h2 id={titleId} className="face-condensed text-title">
            {title}
          </h2>
          {intro ? <p className="mt-4 max-w-[28ch] text-graphite">{intro}</p> : null}
        </div>
        <div className="col-span-12 md:col-span-8 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}
