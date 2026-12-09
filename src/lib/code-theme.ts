// The theme for every highlighted code block: GitHub's dark theme on a transparent background, so the
// ink block behind the code shows through (ToolShowcase and blog posts). Plain TypeScript with no path
// aliases, so astro.config.mjs can load it too.
import githubDark from "@shikijs/themes/github-dark";

// off-scale: a transparent editor background, a Shiki theme value, so the ink block shows through.
export const codeTheme = {
  ...githubDark,
  colors: { ...githubDark.colors, "editor.background": "#00000000" },
};
