// Reads the design tokens, and how often each is used, straight from the source at build time
// (leaving out the design system pages themselves), so the /studio/tokens/ page always shows what
// the code really does. Nothing here ships to the browser.
import { cssVar, hueBlocks, oklchToLinear, parseOklch, type Rgb } from "@/lib/colour";
import { hues, isHue } from "@/lib/hues";
import { sourceFiles } from "@/lib/source";
import globalCss from "@/styles/global.css?raw";

// Classes live in the templates, so only components, layouts and pages count.
const files = sourceFiles.filter((file) => file.path.endsWith(".astro"));
const everything = [globalCss, ...files.map((file) => file.text)].join("\n");

const count = (pattern: RegExp) => everything.match(pattern)?.length ?? 0;

// Colour -------------------------------------------------------------------------------------

/** Linear sRGB for an opaque oklch() colour, or undefined when it has transparency. */
const linearRgb = (value: string) =>
  parseOklch(value)?.alpha === undefined ? oklchToLinear(value) : undefined;
const luminance = ([r, g, b]: Rgb) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function contrast(one: string, two: string) {
  const a = linearRgb(one);
  const b = linearRgb(two);
  if (!a || !b) {
    return undefined;
  }
  const high = Math.max(luminance(a), luminance(b));
  const low = Math.min(luminance(a), luminance(b));
  return (high + 0.05) / (low + 0.05);
}

const themeBlock = globalCss.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";
const themeColours = [...themeBlock.matchAll(/--color-([\w-]+):\s*([^;]+);/g)].map(
  ([, name = "", value = ""]) => ({
    name,
    value: value.trim(),
  }),
);
const paper = themeColours.find((c) => c.name === "paper")?.value ?? "";
const ink = themeColours.find((c) => c.name === "ink")?.value ?? "";

/** The text colour that reads best on a colour: ink on light colours, paper on dark ones. */
export function textOn(value: string): "ink" | "paper" {
  const onInk = contrast(value, ink);
  const onPaper = contrast(value, paper);
  return onInk === undefined || onPaper === undefined || onInk >= onPaper ? "ink" : "paper";
}

/** The theme colours from @theme, such as { name: "ink", value: "oklch(0.21 0.006 90)" }. */
export const colours = themeColours;

export const fonts = {
  sans: themeBlock.match(/--font-sans:\s*([^;]+);/)?.[1]?.trim() ?? "",
  axes:
    globalCss
      .match(/Variable axes: ([^\n]+)/)?.[1]
      ?.trim()
      .replace(/\.$/, "") ?? "",
};

// Type roles ---------------------------------------------------------------------------------

/** The body of every `@utility <name> { ... }` block in global.css, nested blocks included. */
function utilityBlocks(prefix: string) {
  const blocks: { name: string; body: string }[] = [];
  for (const match of globalCss.matchAll(new RegExp(`@utility ${prefix}([\\w-]+)\\s*\\{`, "g"))) {
    let depth = 1;
    let i = (match.index ?? 0) + match[0].length;
    const from = i;
    while (depth > 0 && i < globalCss.length) {
      depth += globalCss[i] === "{" ? 1 : globalCss[i] === "}" ? -1 : 0;
      i += 1;
    }
    blocks.push({ name: match[1] ?? "", body: globalCss.slice(from, i - 1) });
  }
  return blocks;
}

const remToPx = (value: string) =>
  Math.round(Number.parseFloat(value) * (value.endsWith("rem") ? 16 : 1));

/** The text sizes from @theme, such as { sm: 14 }. */
const themeSizes: Record<string, number> = Object.fromEntries(
  [...themeBlock.matchAll(/--text-([\w]+):\s*([\d.]+(?:rem|px));/g)].map(
    ([, name = "", value = ""]) => [name, remToPx(value)],
  ),
);

type Size = { prefix?: string; px: number };

/** The font sizes a role sets: its own, then one per breakpoint. */
function roleSizes(body: string): Size[] {
  const own = body.replace(/@variant[^{]*\{[^}]*\}/g, "");
  const base = own.match(/font-size:\s*([^;]+);/)?.[1]?.trim() ?? "";
  const px = base.startsWith("var(--text-")
    ? themeSizes[base.slice(11, -1)]
    : base
      ? remToPx(base)
      : undefined;
  const variants = [...body.matchAll(/@variant (\w+)\s*\{\s*font-size:\s*([^;]+);/g)].map(
    ([, prefix = "", value = ""]) => ({ prefix, px: remToPx(value.trim()) }),
  );
  return px === undefined ? variants : [{ px }, ...variants];
}

const describeSizes = (sizes: Size[]) =>
  sizes.map(({ prefix, px }) => (prefix ? `${px}px from ${prefix}` : `${px}px`)).join(", ");

const roleBlocks = utilityBlocks("type-");
/** The sizes of each sized type role, such as title: 30px, 40px from md, 48px from xl. */
const sizedRoles = new Map(
  roleBlocks
    .map(({ name, body }) => [name, roleSizes(body)] as const)
    .filter(([, sizes]) => sizes.length > 0),
);

/** Every type role from global.css, with its sizes and declarations. */
export const typeRoleRules = roleBlocks.map(({ name, body }) => ({
  name,
  sizes: describeSizes(sizedRoles.get(name) ?? []),
  /** Class uses in the templates, at any breakpoint or state. */
  uses: count(new RegExp(`(?<![\\w-])(?:[\\w-]+:)*type-${name}(?![\\w-])`, "g")),
  declarations: body
    .replace(/@variant[^{]*\{[^}]*\}/g, "")
    .split(";")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter((line) => line && !line.startsWith("--tw-") && !line.startsWith("font-size")),
}));

// Spacing and breakpoints ----------------------------------------------------------------------

const spacingPattern =
  /(?<![\w-])(?:[a-z]+:)*-?(gap-x|gap-y|space-x|space-y|px|py|pt|pb|pl|pr|mx|my|mt|mb|ml|mr|p|m|gap)-(\d+(?:\.\d+)?)(?![\w.\-/[])/g;
const steps = new Map<number, number>();
for (const [, , step] of everything.matchAll(spacingPattern)) {
  steps.set(Number(step), (steps.get(Number(step)) ?? 0) + 1);
}

/** Each spacing step in use, smallest first, with how often padding, margin and gap use it. */
export const spacing = [...steps.entries()]
  .toSorted((a, b) => a[0] - b[0])
  .map(([step, uses]) => ({ step, px: step * 4, uses }));

export const breakpoints = [
  { name: "sm", px: 640 },
  { name: "md", px: 768 },
  { name: "lg", px: 1024 },
  { name: "xl", px: 1280 },
];

// Hues -----------------------------------------------------------------------------------------

const blocks = hueBlocks(globalCss);
const blockNames = blocks.map((block) => block.name);
if (blockNames.length !== hues.length || !hues.every((hue) => blockNames.includes(hue))) {
  throw new Error(
    `global.css defines the hues ${blockNames.join(", ")}, but src/lib/hues.ts lists ${hues.join(", ")}`,
  );
}

/** The five riso inks from global.css, each with its strong, pale and deep values. */
export const hueTokens = blocks.flatMap(({ name, body }) =>
  isHue(name)
    ? [
        {
          name,
          strong: cssVar(body, "--hue", globalCss) ?? "",
          pale: cssVar(body, "--hue-pale", globalCss) ?? "",
          deep: cssVar(body, "--hue-deep", globalCss) ?? "",
        },
      ]
    : [],
);
