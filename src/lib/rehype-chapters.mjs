/**
 * A rehype plugin for the long-form writing. It puts each chapter, from one h2
 * to the next h2, in a <section class="chapter">.
 *
 * The CSS gives each chapter `content-visibility: auto`. The browser then does
 * the layout and the paint only for the chapters near the screen, so a long
 * guide opens fast on a slow phone.
 *
 * next.config.ts gives this plugin to MDX by its file path, because Turbopack
 * takes plugins only as strings.
 */
export default function rehypeChapters() {
  return (tree) => {
    const children = [];
    let chapter = null;

    for (const node of tree.children) {
      if (node.type === "element" && node.tagName === "h2") {
        chapter = {
          type: "element",
          tagName: "section",
          properties: { className: ["chapter"] },
          children: [],
        };
        children.push(chapter);
      }

      // Imports and exports of MDX must stay at the top level.
      if (chapter && node.type !== "mdxjsEsm") {
        chapter.children.push(node);
      } else {
        children.push(node);
      }
    }

    tree.children = children;
  };
}
