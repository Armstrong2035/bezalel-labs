import type { Metadata } from "next";
import { CompanyContact, LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that apply to the use of the ${site.name} website.`,
  alternates: { canonical: "/terms" },
};

/* Ask a lawyer to review these terms before launch. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="17 December 2026">
      <p>
        These terms apply to your use of the {site.name} website. When you use the site, you accept these terms.
      </p>

      <h2>Who we are</h2>
      <p>
        {site.legalName} (“we”) operates this website. We are a company in {site.basedIn}. Our full company details
        are at the end of this page.
      </p>

      <h2>Our products</h2>
      <p>
        Edos and our other products have their own websites and their own terms. Those terms apply to any account,
        subscription or purchase. {site.legalName} is the merchant for purchases of Edos.
      </p>

      <h2>Use of this website</h2>
      <p>
        You can read and share the content of this website for personal and information purposes. Do not use the site
        in a way that breaks the law or interferes with its operation.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Unless we state otherwise, {site.legalName} owns the content, names and marks on this website. Do not copy or
        use them for commercial purposes without our written permission.
      </p>

      <h2>Links to other websites</h2>
      <p>This website links to websites that we do not control. We are not responsible for their content.</p>

      <h2>No warranty</h2>
      <p>
        We provide this website “as is”. We work to keep its information accurate, but we do not guarantee that it is
        complete or current.
      </p>

      <h2>Limitation of liability</h2>
      <p>To the extent that the law permits, we are not liable for any loss that results from your use of this website.</p>

      <h2>Governing law</h2>
      <p>The laws of the Federal Republic of Nigeria govern these terms.</p>

      <h2>Changes to these terms</h2>
      <p>When we change these terms, we will publish the new version on this page and update the date at the top.</p>

      <h2>Contact</h2>
      <CompanyContact />
    </LegalPage>
  );
}
