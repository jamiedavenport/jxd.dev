// @ts-check
import { execSync } from "node:child_process";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import ogImages from "./src/integrations/og-images/index.ts";
import { site } from "./src/lib/site.ts";
import { codeTheme, codeTitle } from "./src/lib/code-theme.ts";

// The commit the browser sends to Borough, which bh sync uploads the source maps for.
const commit = process.env.BOROUGH_COMMIT ?? execSync("git rev-parse HEAD").toString().trim();

// https://astro.build/config
export default defineConfig({
  site: site.url,
  integrations: [
    // Every page is in the sitemap. A page marked noindex must be filtered out here: `bun run links`
    // fails if one gets in.
    sitemap(),
    react(),
    // Blog posts are MDX, so a post can use the site's components.
    mdx(),
    // Draws the Open Graph card each page links to (src/lib/og.ts) after the build.
    ogImages(),
  ],
  markdown: {
    // Straight quotes and apostrophes, as in the rest of the copy (design/copy.md).
    smartypants: false,
    // Code in blog posts prints on an ink block, highlighted, and long lines wrap. A fence's
    // title="…" labels the block.
    shikiConfig: { theme: codeTheme, wrap: true, transformers: [codeTitle] },
  },
  vite: {
    plugins: [tailwindcss()],
    define: { "import.meta.env.BOROUGH_COMMIT": JSON.stringify(commit) },
    // Maps sit beside their scripts in dist for bh sync. public/.assetsignore keeps them off the site.
    build: { sourcemap: "hidden" },
  },
});
