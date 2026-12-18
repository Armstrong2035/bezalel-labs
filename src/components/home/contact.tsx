import { formatAddress, site } from "@/content/site";

/** The five parts of a complete goal, with the worked example from the guide. */
const GOAL = [
  { term: "Measure", example: "Median time to resolve a support request" },
  { term: "Baseline", example: "18 hours" },
  { term: "Target", example: "12 hours" },
  { term: "Deadline", example: "End of next quarter" },
  { term: "Owner", example: "The COO" },
];

function goalEmail(email: string) {
  const body = GOAL.map((part) => `${part.term}: `).join("\n");
  return `mailto:${email}?subject=${encodeURIComponent("Our goal")}&body=${encodeURIComponent(`${body}\n`)}`;
}

/**
 * The closing section. It shows only the contact details that are set in
 * src/content/site.ts, so the page never shows a placeholder. The goal sheet
 * shows what to send.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 border-t-2 border-ink pt-6 pb-20 md:pb-28">
        <h2 id="contact-title" className="face-condensed col-span-12 max-w-[13ch] text-statement lg:col-span-10">
          Which number do you want to move?
        </h2>

        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <p className="max-w-[34ch] text-lead">
            Tell us the goal and the workflow behind it. We will tell you whether AI is the right tool, and how we would
            test it.
          </p>
          <p className="mt-5 max-w-[40ch] text-graphite">You can also write to us about our products or a partnership.</p>

          <div className="mt-10 space-y-6">
            {site.email ? (
              <div>
                <h3 className="text-caption text-graphite">Email</h3>
                <a href={`mailto:${site.email}`} className="link mt-1 inline-block text-lead">
                  {site.email}
                </a>
              </div>
            ) : null}

            {site.phone ? (
              <div>
                <h3 className="text-caption text-graphite">Phone</h3>
                <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="link mt-1 inline-block">
                  {site.phone}
                </a>
              </div>
            ) : null}

            {site.address ? (
              <div>
                <h3 className="text-caption text-graphite">Address</h3>
                <address className="mt-1 not-italic">
                  {site.legalName}
                  <br />
                  {formatAddress(site.address)}
                </address>
              </div>
            ) : null}

            {site.socials.length > 0 ? (
              <div>
                <h3 className="text-caption text-graphite">Elsewhere</h3>
                <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                  {site.socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} className="link" rel="me noopener">
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <section
          aria-labelledby="goal-sheet-title"
          className="plate col-span-12 self-start md:col-span-6 lg:col-span-6 lg:col-start-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-ink bg-plate px-4 py-2.5">
            <h3 id="goal-sheet-title" className="face-narrow text-lead">
              A complete goal
            </h3>
            <p className="face-note text-small">Filled in with the example from our guide</p>
          </div>
          <dl>
            {GOAL.map((part) => (
              <div key={part.term} className="grid grid-cols-[6.5rem_1fr] items-end gap-x-4 px-4 pt-5 pb-2">
                <dt className="text-small text-graphite">{part.term}</dt>
                <dd className="face-note border-b border-ink pb-1 text-lead">{part.example}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 border-t border-ink bg-plate px-4 py-2.5 text-small text-graphite">
            Send these five facts about your own goal.
            {site.email ? (
              <>
                {" "}
                <a href={goalEmail(site.email)} className="link font-medium text-ink">
                  Email your goal
                </a>
              </>
            ) : null}
          </p>
        </section>
      </div>
    </section>
  );
}
