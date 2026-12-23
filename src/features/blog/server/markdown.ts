import rehypeShikiFromHighlighter from "@shikijs/rehype/core";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype, { defaultHandlers } from "remark-rehype";
import { createHighlighter } from "shiki/bundle/web";
import { createOnigurumaEngine } from "shiki/engine/oniguruma";
import { unified } from "unified";

const highlighter = await createHighlighter({
  themes: [
    import("@shikijs/themes/github-light"),
    import("@shikijs/themes/github-dark"),
  ],
  langs: [
    import("@shikijs/langs/javascript"),
    import("@shikijs/langs/typescript"),
    import("@shikijs/langs/jsx"),
    import("@shikijs/langs/tsx"),
    import("@shikijs/langs/markdown"),
    import("@shikijs/langs/json"),
    import("@shikijs/langs/css"),
    import("@shikijs/langs/html"),
    import("@shikijs/langs/bash"),
    import("@shikijs/langs/yaml"),
  ],
  engine: createOnigurumaEngine(import("shiki/wasm")),
});

/** Renders a post body to HTML, highlighting code for the light and dark themes. */
export default async function markdownToHtml(
  markdown: string,
): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype, {
      handlers: {
        code(state, node) {
          // Shiki adds tabindex to highlighted blocks. Plain blocks need it too.
          const pre = defaultHandlers.code(state, node);
          pre.properties.tabIndex = 0;
          return pre;
        },
      },
    })
    .use(rehypeShikiFromHighlighter, highlighter, {
      inline: "tailing-curly-colon",
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      // Keep the GitHub palettes while meeting WCAG AA for syntax tokens.
      colorReplacements: {
        "github-light": { "#e36209": "#a75008" },
        "github-dark": { "#6a737d": "#929da7" },
      },
    })
    .use(rehypeStringify)
    .process(markdown);
  return result.toString();
}
