// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import ogImages from "./src/integrations/og-images/index.ts";
import { site } from "./src/lib/site.ts";

// https://astro.build/config
export default defineConfig({
  site: site.url,
  integrations: [
    // Every page is in the sitemap. A page marked noindex must be filtered out here: `bun run links`
    // fails if one gets in.
    sitemap(),
    react(),
    // Draws the Open Graph card each page links to (src/lib/og.ts) after the build.
    ogImages(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
