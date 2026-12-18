import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import { slugify } from "@/lib/outline";

/** Joins the text inside a heading, so the heading can get an anchor. */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) return textOf(child.props.children);
      return "";
    })
    .join("");
}

/*
 * The elements that MDX files render. The styles are in the "article" class
 * in globals.css. These components add only what CSS cannot.
 */
const components = {
  // Each chapter gets an anchor for the table of contents.
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,

  // Links inside the site use client navigation.
  a: ({ href = "", children }) =>
    href.startsWith("/") ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>,

  // Wide tables scroll sideways on narrow screens. The region takes focus,
  // so a keyboard user can scroll it too.
  table: ({ children }) => (
    <div className="table-scroll" role="region" aria-label="Table" tabIndex={0}>
      <table>{children}</table>
    </div>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
