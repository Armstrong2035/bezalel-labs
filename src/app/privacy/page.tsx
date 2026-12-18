import type { Metadata } from "next";
import { CompanyContact, LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.legalName} handles personal data on the ${site.name} website.`,
  alternates: { canonical: "/privacy" },
};

/*
 * Ask a lawyer to review this policy before launch. It describes the site as
 * built: no forms, no cookies and no analytics. Update it if that changes.
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="17 December 2026">
      <p>
        This policy explains how {site.legalName} (“we”) handles personal data on this website. Our products, including
        Edos, have their own privacy policies on their own websites.
      </p>

      <h2>What we collect</h2>
      <p>
        This website has no accounts, contact forms, advertising or analytics, and it sets no cookies. To deliver the
        site and keep it secure, our hosting provider processes technical data, such as your IP address and the type of
        browser you use.
      </p>
      <p>When you email us, we receive your email address and the contents of your message.</p>

      <h2>How we use it</h2>
      <p>
        We use your message to reply to you and to keep a record of our correspondence. We do not sell personal data,
        and we do not use it for advertising.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share personal data only with the service providers that host this website and our email, or when the law
        requires us to.
      </p>

      <h2>How long we keep it</h2>
      <p>We keep correspondence for as long as we need it, or for longer when the law requires it.</p>

      <h2>Your rights</h2>
      <p>
        Under the Nigeria Data Protection Act 2023, you can ask us for a copy of the personal data we hold about you.
        You can also ask us to correct or delete it, or object to how we use it. To make a request, contact us with the
        details below. You can also complain to the Nigeria Data Protection Commission.
      </p>

      <h2>Changes to this policy</h2>
      <p>When we change this policy, we will publish the new version on this page and update the date at the top.</p>

      <h2>Contact</h2>
      <CompanyContact />
    </LegalPage>
  );
}
