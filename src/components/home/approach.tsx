import Link from "next/link";
import { Section } from "@/components/section";
import { principles } from "@/content/home";
import { guide } from "@/content/writing";
import { PrincipleGlyph } from "./principle-glyph";

export function Approach() {
  return (
    <Section
      id="approach"
      title="Approach"
      intro={
        <>
          The short version of our guide,{" "}
          <Link href={guide.path} className="link text-ink">
            {guide.title}
          </Link>
          .
        </>
      }
    >
      {/* One sheet with four views, like a drawing. */}
      <ul className="sheet grid sm:grid-cols-2">
        {principles.map((principle) => (
          <li
            key={principle.title}
            className="border-ink p-5 max-sm:[&:not(:last-child)]:border-b sm:[&:nth-child(-n+2)]:border-b sm:[&:nth-child(odd)]:border-r md:p-7"
          >
            <PrincipleGlyph glyph={principle.glyph} />
            <h3 className="face-narrow mt-5 text-heading">{principle.title}</h3>
            <p className="mt-3 max-w-[44ch] text-graphite">{principle.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
