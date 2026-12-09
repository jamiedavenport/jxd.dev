// The theme for every highlighted code block: GitHub's dark theme on a transparent background, so the
// ink block behind the code shows through (ToolShowcase and blog posts). Plain TypeScript with no path
// aliases, so astro.config.mjs can load it too.
import githubDark from "@shikijs/themes/github-dark";
import type { ShikiTransformer } from "@shikijs/types";

// off-scale: a transparent editor background, a Shiki theme value, so the ink block shows through.
export const codeTheme = {
  ...githubDark,
  colors: { ...githubDark.colors, "editor.background": "#00000000" },
};

/**
 * A code fence's `title="…"` becomes `data-title` on its `<pre>`, for the label above a blog post's
 * code block (src/components/blog/CodeBlock.astro): ```sh title="Terminal".
 */
export const codeTitle: ShikiTransformer = {
  name: "code-title",
  pre(node) {
    // Shiki names the fence's raw meta string `__raw`.
    // oxlint-disable-next-line no-underscore-dangle
    const title = /title="([^"]+)"/.exec(this.options.meta?.__raw ?? "")?.[1];
    if (title) {
      node.properties["data-title"] = title;
    }
  },
};
