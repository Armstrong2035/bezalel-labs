import { join } from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/*
 * MDX renders the long-form writing in src/content/writing. Turbopack takes
 * plugins only by name, so give each plugin as a string. The loader resolves a
 * relative path from the folder of each MDX file, so a local plugin gets an
 * absolute path.
 */
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [join(process.cwd(), "src/lib/rehype-chapters.mjs")],
  },
});

export default withMDX(nextConfig);
