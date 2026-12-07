// Reads colours from src/styles/global.css and converts oklch() to sRGB. Shared by the design tokens
// page and the og-images integration. Plain TypeScript with no path aliases, so the integration can
// load it too.

export type Rgb = [number, number, number];

/** The parts of an `oklch(L C H)` or `oklch(L C H / A)` value, or undefined when it is not one. */
export function parseOklch(value: string) {
  const match = /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+)(%?))?\s*\)/.exec(
    value,
  );
  if (!match) {
    return undefined;
  }
  const [, l, lPercent, c, h, alpha, alphaPercent] = match;
  return {
    l: Number(l) / (lPercent ? 100 : 1),
    c: Number(c),
    h: Number(h),
    alpha: alpha === undefined ? undefined : Number(alpha) / (alphaPercent ? 100 : 1),
  };
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Linear sRGB from an oklch() value, clipped to the sRGB gamut. Alpha is ignored. */
export function oklchToLinear(value: string): Rgb | undefined {
  const colour = parseOklch(value);
  if (!colour) {
    return undefined;
  }
  const a = colour.c * Math.cos((colour.h * Math.PI) / 180);
  const b = colour.c * Math.sin((colour.h * Math.PI) / 180);
  const l = (colour.l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (colour.l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (colour.l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

/** An sRGB hex colour such as `#e5484d` from linear sRGB. */
function toHex(linear: Rgb) {
  return `#${linear
    .map((channel) => {
      const encoded = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
      return Math.round(encoded * 255)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
}

/** The `[data-hue="name"] { … }` blocks in a stylesheet, with their declarations. */
export function hueBlocks(css: string) {
  return [...css.matchAll(/\[data-hue="(\w+)"\]\s*\{([^}]*)\}/g)].map(
    ([, name = "", body = ""]) => ({
      name,
      body,
    }),
  );
}

/**
 * A custom property's value in a block of declarations. A `var(--x)` value is followed to the
 * declaration of `--x` in `css`, so `--hue: var(--color-brand)` reads as the brand colour.
 */
export function cssVar(block: string, name: string, css = block): string | undefined {
  // The name must start a declaration, so `--hue` never matches inside `--color-hue`.
  const escaped = name.replaceAll(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const value = new RegExp(`(?<![\\w-])${escaped}\\s*:\\s*([^;}]+)`).exec(block)?.[1]?.trim();
  const reference = value && /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  return reference ? cssVar(css, reference) : value;
}

/**
 * A colour custom property from a stylesheet as an sRGB hex colour, for places that cannot read CSS
 * variables, such as the theme-color meta tag and the Open Graph cards. Throws when the property is
 * missing or is not an oklch() colour, so a renamed token fails the build.
 */
export function tokenHex(block: string, name: string, css = block) {
  const value = cssVar(block, name, css);
  const linear = value && oklchToLinear(value);
  if (!linear) {
    throw new Error(`${name} is missing from global.css or is not an oklch() colour`);
  }
  return toHex(linear);
}
