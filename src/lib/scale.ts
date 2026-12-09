// The design scale from design/ (routed from DESIGN.md), shared by the token check (scripts/check-tokens.ts) and the
// tokens page (src/lib/design-tokens.ts), so each step is written down once. Durations are read from
// the `--duration-*` properties in src/styles/global.css. Plain TypeScript with no path aliases, so
// the scripts can load it too.

/** Spacing steps (in Tailwind's 4px units) for padding, margin, gap and inset. */
export const spacingSteps = new Set([
  "0",
  "0.5",
  "1",
  "2",
  "3",
  "4",
  "6",
  "8",
  "10",
  "12",
  "16",
  "24",
  "32",
]);
/** Colour alpha modifiers, such as `bg-ink/3` and `--alpha(... / 16%)`. */
export const alphaSteps = new Set(["3", "10", "16", "30", "70", "85"]);
export const opacitySteps = new Set(["0", "70", "100"]);
export const maxWidths = new Set(["md", "xl", "3xl", "7xl", "prose", "none", "full"]);
/** Stagger and delay values written in CSS beside a var(--duration-*) token. */
export const delays = new Set(["0", "25", "60"]);
export const zIndexes = new Set(["30", "50"]);
export const iconSizes = new Set(["14", "16", "20"]);
export const borderWidths = new Set(["0", "1", "2"]);
export const leadings = new Set(["snug", "normal", "relaxed"]);
/** The phone label column (8rem), the indent column (10rem) and the row title column (16rem). */
export const gridRems = new Set(["8", "10", "16"]);

/** Each `--duration-<name>: <n>ms` in a stylesheet, as its name and milliseconds. */
export function durationTokens(css: string) {
  return [...css.matchAll(/--duration-([\w-]+):\s*(\d+)ms\s*;/g)].map(([, name = "", ms = ""]) => ({
    name,
    ms,
  }));
}
