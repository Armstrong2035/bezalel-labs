import Link from "next/link";
import type { ReactNode } from "react";
import { currentYear } from "@/lib/current-year";
import { formatAddress, site } from "@/content/site";
import { guide } from "@/content/writing";

/** One cell of the title block: a small label over its value. */
function Cell({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`bg-plate px-4 py-3 ${className}`}>
      <p className="text-caption text-graphite">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/**
 * The footer is the title block of the drawing: the company details in a
 * frame of cells. The 1px gaps show the ink behind the cells, so the lines
 * stay correct at every breakpoint. A cell shows only when its fact is set.
 */
export async function SiteFooter() {
  const year = await currentYear();
  const hasSocials = site.socials.length > 0;

  return (
    <footer className="wrap pb-10 md:pb-14">
      <div className="grid gap-px border-2 border-ink bg-ink text-small sm:grid-cols-2 lg:grid-cols-12">
        <div className="bg-plate px-4 py-4 sm:col-span-2 lg:col-span-4 lg:row-span-2">
          <Link href="/" translate="no" className="face-condensed text-title leading-none transition-colors hover:text-mark">
            {site.name}
          </Link>
          <p className="mt-3 max-w-[30ch] text-graphite">An applied AI studio in {site.basedIn}.</p>
        </div>

        <Cell label="Company" className="lg:col-span-3">
          {site.legalName}
          {site.registrationNumber ? <span className="block">RC {site.registrationNumber}</span> : null}
        </Cell>

        <Cell label={site.address ? "Address" : "Based in"} className="lg:col-span-3">
          {site.address ? <address className="not-italic">{formatAddress(site.address)}</address> : site.basedIn}
        </Cell>

        <Cell label="Copyright" className="lg:col-span-2">
          © {year} {site.legalName}
        </Cell>

        <Cell label="Pages" className="lg:col-span-3">
          <ul className="space-y-0.5">
            <li>
              <Link href={guide.path} className="link">
                {guide.title}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="link">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="link">
                Terms of Service
              </Link>
            </li>
          </ul>
        </Cell>

        <Cell label="Contact" className={hasSocials ? "lg:col-span-3" : "sm:col-span-2 lg:col-span-5"}>
          {site.email ? (
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          ) : (
            <Link href="/#contact" className="link">
              Contact section
            </Link>
          )}
        </Cell>

        {hasSocials ? (
          <Cell label="Elsewhere" className="lg:col-span-2">
            <ul className="space-y-0.5">
              {site.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} className="link" rel="me noopener">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Cell>
        ) : null}
      </div>
    </footer>
  );
}
