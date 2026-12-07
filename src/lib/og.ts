// Open Graph cards, shared by the layout (which links each page to its card) and the og-images
// integration (which draws every linked card after the build). Plain TypeScript with no path
// aliases, so astro.config.mjs can load it too.

/** Card size in pixels: the 1.91:1 large card that Open Graph and X both crop to. */
export const ogCard = { width: 1200, height: 630, type: "image/png" } as const;

/** Where a page's card is served: `/` is `/og/index.png`, `/services/mvp/` is `/og/services/mvp.png`. */
export function ogImagePath(pathname: string) {
  const slug = pathname.replace(/\.html$/, "").replace(/^\/+|\/+$/g, "");
  return `/og/${slug || "index"}.png`;
}

/** The card heading: the page title without the site name, which the card already shows. */
export function ogHeading(title: string, siteName: string) {
  const parts = title.split(" | ").filter((part) => part.trim() !== siteName);
  return parts.length ? parts.join(" | ") : title;
}
