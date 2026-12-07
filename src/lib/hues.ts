// The five riso inks, shared by the site and the og-images integration. Plain TypeScript with no
// path aliases, so astro.config.mjs can load it too. src/styles/global.css defines each ink's colours.

/** The five riso inks. A page prints in its hue: its dropdown swatch, its panels and its skyline. */
export const hues = ["red", "blue", "green", "pink", "purple"] as const;
export type Hue = (typeof hues)[number];

/** The hue of a page that sets none: the brand red. */
export const defaultHue: Hue = "red";

export const isHue = (name: string): name is Hue => (hues as readonly string[]).includes(name);
