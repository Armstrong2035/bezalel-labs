import type { Metadata } from "next";
import Guide from "@/content/writing/precise-not-popular.mdx";
import { formatDate, guide } from "@/content/writing";
import { site } from "@/content/site";
import { readOutline } from "@/lib/outline";

const outline = await readOutline(guide.source);

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  authors: [{ name: site.founder.name, url: site.founder.url ?? undefined }],
  alternates: { canonical: guide.path },
  openGraph: {
    type: "article",
    siteName: site.name,
    title: guide.title,
    description: guide.description,
    url: guide.path,
    locale: "en_NG",
    publishedTime: guide.published,
    authors: [site.founder.url ?? site.founder.name],
  },
  twitter: {
    card: "summary_large_image",
    title: guide.title,
    description: guide.description,
  },
};

function ArticleJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${guide.title}: ${guide.subtitle}`,
    description: guide.description,
    datePublished: guide.published,
    inLanguage: "en",
    mainEntityOfPage: `${site.url}${guide.path}`,
    author: {
      "@type": "Person",
      name: site.founder.name,
      ...(site.founder.url ? { url: site.founder.url } : {}),
    },
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
  };

  return (
    <script
      type="application/ld+json"
      // The JSON comes from our own config. The replace stops a "</script>" break-out.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function GuidePage() {
  return (
    <article className="wrap pt-16 pb-24 md:pt-24 md:pb-32">
      <header>
        <h1 className="face-condensed max-w-[12ch] text-statement">{guide.title}</h1>
        <div className="mt-8 grid gap-x-6 gap-y-8 lg:grid-cols-12">
          <p className="max-w-[32ch] text-lead lg:col-span-6">
            {guide.subtitle}. {guide.audience}
          </p>
          {/* The details of the guide, set like the title block of a drawing. */}
          <dl className="grid self-start border border-ink bg-plate text-small sm:grid-cols-3 lg:col-span-6">
            <div className="border-ink px-3 py-2 max-sm:border-b sm:border-r">
              <dt className="text-caption text-graphite">Author</dt>
              <dd>
                {site.founder.url ? (
                  <a href={site.founder.url} rel="author" className="link">
                    {site.founder.name}
                  </a>
                ) : (
                  site.founder.name
                )}
              </dd>
            </div>
            <div className="border-ink px-3 py-2 max-sm:border-b sm:border-r">
              <dt className="text-caption text-graphite">Published</dt>
              <dd>
                <time dateTime={guide.published}>{formatDate(guide.published)}</time>
              </dd>
            </div>
            <div className="px-3 py-2">
              <dt className="text-caption text-graphite">Reading time</dt>
              <dd>About {outline.minutes} minutes</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-14 border-t-2 border-ink pt-10 md:mt-20 md:pt-14">
        {/*
          The browser must not use the sticky contents as its scroll anchor. A chapter
          grows when it shows (see .chapter in globals.css), and the anchor in the text
          keeps the reader at the same line.
        */}
        <nav aria-labelledby="contents-title" className="col-span-12 [overflow-anchor:none] lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <h2 id="contents-title" className="face-narrow text-small">
              Contents
            </h2>
            <ol className="mt-2 border-t border-ink text-small">
              {outline.entries.map((entry) => (
                <li key={entry.id} className="border-b border-rule">
                  <a
                    href={`#${entry.id}`}
                    className="flex gap-3 py-2 transition-colors hover:text-mark lg:py-1.5"
                  >
                    <span className="w-5 shrink-0 text-graphite tabular-nums">{entry.number}</span>
                    <span>{entry.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="article col-span-12 lg:col-span-8 lg:col-start-5">
          <Guide />
        </div>
      </div>

      <ArticleJsonLd />
    </article>
  );
}
