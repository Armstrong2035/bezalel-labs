import Link from "next/link";
import type { ReactNode } from "react";
import { formatAddress, site } from "@/content/site";

type LegalPageProps = {
  title: string;
  /** The date of the latest change, for example "17 December 2026". */
  updated: string;
  children: ReactNode;
};

/** The layout for the Privacy Policy and the Terms of Service. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <article className="wrap pt-16 pb-24 md:pt-24 md:pb-32">
      <header className="max-w-[40rem]">
        <h1 className="face-condensed text-title">{title}</h1>
        <p className="mt-4 text-small text-graphite">Last updated {updated}</p>
      </header>
      <div className="legal mt-12">{children}</div>
    </article>
  );
}

/** The company details that end each legal page. */
export function CompanyContact() {
  return (
    <>
      <p>
        {site.legalName}
        {site.registrationNumber ? `, RC ${site.registrationNumber}` : null}
        {site.address ? (
          <>
            <br />
            {formatAddress(site.address)}
          </>
        ) : null}
      </p>
      {site.email ? (
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      ) : (
        <p>
          Use the contact details on our <Link href="/#contact">homepage</Link>.
        </p>
      )}
    </>
  );
}
