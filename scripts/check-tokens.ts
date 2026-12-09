// Fails when a component, layout, page or stylesheet uses a value off the design scale in design/ (routed from DESIGN.md):
// arbitrary values (`text-[22px]`, `mt-[37px]`, `bg-ink/[0.03]`), font sizes, leading, tracking and
// weights outside the type scale, spacing steps, alpha steps, max widths, border widths, durations,
// z-indexes, icon sizes and raw colours that are not on it.
// Tailwind's default palette (`bg-gray-100`, `text-blue-500`) and colour functions other than oklch
// in a token are off the scale too. The scale lives in src/lib/scale.ts; durations come from global.css.
// A line is skipped when it, or the line above, says `off-scale:` followed by why. The studio pages
// that show raw values as specimens are allowed those values below.
// Usage: bun run tokens
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import {
  alphaSteps,
  borderWidths,
  delays,
  durationTokens,
  gridRems,
  iconSizes,
  leadings,
  maxWidths,
  opacitySteps,
  spacingSteps,
  zIndexes,
} from "../src/lib/scale.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const globalCss = readFileSync(join(root, "src/styles/global.css"), "utf8");
const durations = new Set(durationTokens(globalCss).map(({ ms }) => ms));
// Arbitrary values that describe structure, not a scale step.
const arbitraryAllowed = new Set(["grid-cols", "grid-rows", "transition"]);

// Studio pages print specimens and raw values. Each file may use only the patterns listed for it.
const allowlist: Record<string, RegExp[]> = {
  "src/pages/studio/tokens.astro": [
    /text-\[96px\]/,
    /text-\[40px\]/,
    /leading-none/,
    /aspect-\[8\/3\]/,
  ],
  "src/pages/studio/icons.astro": [/#1b1a17/, /size=\{24\}/, /max-w-48/],
  "src/pages/studio/components.astro": [/aspect-\[8\/3\]/, /size=\{24\}/],
};

type Rule = {
  name: string;
  pattern: RegExp;
  problem: (match: RegExpMatchArray) => string | undefined;
  /** global.css defines the scale with raw values, so it skips this rule. */
  definesScale?: boolean;
};

const prefix = String.raw`(?<![\w-])(?:[\w-]+:)*`;
// Tailwind's own colours. The site's colours are tokens; white is allowed for hairlines and outlines
// on ink (design/colour.md), black never is.
const palette =
  "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|taupe|mauve|mist|olive";
const rules: Rule[] = [
  {
    name: "arbitrary value",
    pattern: new RegExp(String.raw`${prefix}(-?[a-z][a-z0-9-]*?)-\[([^\]\s]+)\]`, "g"),
    problem: ([, utility = "", value = ""]) => {
      if (!arbitraryAllowed.has(utility)) {
        return "use a token or utility from the scale";
      }
      const rems = [...value.matchAll(/(\d+(?:\.\d+)?)rem/g)].map(([, rem]) => rem ?? "");
      const off = rems.filter((rem) => !gridRems.has(rem));
      return off.length > 0
        ? `grid columns use 8rem, 10rem or 16rem, not ${off.join(", ")}rem`
        : undefined;
    },
  },
  {
    name: "font size",
    // Text takes a type role, never a bare size, leading or tracking, so each kind of text looks the
    // same everywhere. The roles are the only type styles: design/type.md lists them.
    pattern: new RegExp(
      String.raw`${prefix}(?:text-(?:xs|sm|base|lg|xl|[2-9]xl)|leading-[\w-]+|tracking-[\w-]+)(?![\w-])`,
      "g",
    ),
    problem: () => "use a type role (type-display ... type-label)",
  },
  {
    name: "font size",
    pattern: /font-size:\s*[\d.]+(?:px|rem)/g,
    problem: () => "use var(--text-*), an em size or a type role",
    definesScale: true,
  },
  {
    name: "leading",
    pattern: new RegExp(String.raw`${prefix}text-(?:xs|sm|base|lg)\/[\w.[\]]+`, "g"),
    problem: () => "use leading-snug, leading-normal or leading-relaxed",
  },
  {
    name: "leading",
    pattern: new RegExp(String.raw`${prefix}leading-([\w.[\]]+)`, "g"),
    problem: ([, value = ""]) =>
      leadings.has(value) ? undefined : "use leading-snug, leading-normal or leading-relaxed",
  },
  {
    name: "leading",
    pattern: /line-height:\s*[\d.]+(?:px|rem|em)?\s*;/g,
    problem: () => "use var(--leading-*)",
    definesScale: true,
  },
  {
    name: "tracking",
    pattern: new RegExp(String.raw`${prefix}tracking-[\w.[\]-]+`, "g"),
    problem: () => "type roles set tracking; use type-label or a heading role",
  },
  {
    name: "tracking",
    pattern: /letter-spacing:\s*([^;]+);/g,
    problem: ([, value = ""]) =>
      value.trim() === "0.06em" || value.startsWith("calc(")
        ? undefined
        : "only the label tracking, 0.06em",
  },
  {
    name: "weight",
    pattern: new RegExp(
      String.raw`${prefix}font-(thin|extralight|light|semibold|bold|extrabold|black|\[[^\]]+\])(?![\w-])`,
      "g",
    ),
    problem: () => "weights are 400 (font-normal) and 500 (font-medium)",
  },
  {
    name: "weight",
    pattern: /font-weight:\s*(\d+)(\s+\d+)?/g,
    problem: ([, weight = "", range]) =>
      range || weight === "400" || weight === "500" ? undefined : "weights are 400 and 500",
  },
  {
    name: "spacing",
    pattern: new RegExp(
      String.raw`${prefix}-?(gap-x|gap-y|space-x|space-y|inset-x|inset-y|scroll-mt|scroll-pt|px|py|pt|pb|pl|pr|ps|pe|mx|my|mt|mb|ml|mr|ms|me|gap|inset|top|right|bottom|left|p|m)-(\d+(?:\.\d+)?)(?![\w.-])`,
      "g",
    ),
    problem: ([, utility, step = ""]) =>
      spacingSteps.has(step)
        ? undefined
        : `${utility}-${step} is off the spacing scale (${[...spacingSteps].join(", ")})`,
  },
  {
    name: "alpha",
    pattern: new RegExp(
      String.raw`${prefix}(?:bg|text|border(?:-[trblxy])?|ring|outline|fill|stroke|decoration|divide|from|via|to|shadow|caret|accent)-([a-z][\w-]*)\/(\d+|\[[^\]]+\])`,
      "g",
    ),
    problem: ([, colour = "", alpha = ""]) =>
      /^(xs|sm|base|lg)$/.test(colour) || alphaSteps.has(alpha)
        ? undefined
        : `/${alpha} is off the alpha scale (${[...alphaSteps].join(", ")})`,
  },
  {
    name: "alpha",
    pattern: new RegExp(String.raw`${prefix}opacity-(\d+|\[[^\]]+\])`, "g"),
    problem: ([, value = ""]) => (opacitySteps.has(value) ? undefined : "opacity is 0, 70 or 100"),
  },
  {
    name: "alpha",
    pattern: /(?:--alpha\([^/;]+\/|color-mix\([^;]*?\s|oklch\([^)/]+\/)\s*([\d.]+)%/g,
    problem: ([, alpha = ""]) =>
      alphaSteps.has(alpha)
        ? undefined
        : `${alpha}% is off the alpha scale (${[...alphaSteps].join(", ")})`,
  },
  {
    name: "max width",
    pattern: new RegExp(String.raw`${prefix}max-w-([\w.]+)`, "g"),
    problem: ([, value = ""]) =>
      maxWidths.has(value)
        ? undefined
        : `max-w-${value} is not a measure (${[...maxWidths].join(", ")})`,
  },
  {
    name: "border width",
    pattern: new RegExp(
      String.raw`${prefix}(?:border(?:-[trblxy])?|ring|outline|divide-[xy])-(\d+)(?![\w.-])`,
      "g",
    ),
    problem: ([, width = ""]) => (borderWidths.has(width) ? undefined : "borders are 1px or 2px"),
  },
  {
    name: "duration",
    pattern: new RegExp(String.raw`${prefix}duration-(\d+)`, "g"),
    problem: ([, ms = ""]) =>
      durations.has(ms) ? undefined : `durations are ${[...durations].join(", ")}ms`,
  },
  {
    name: "duration",
    pattern: /(?:animation|transition)(?:-duration)?:[^;]*?(?<![\w-])(\d+)ms/g,
    problem: ([, ms = ""]) =>
      delays.has(ms) ? undefined : "use var(--duration-fast|enter|arrive)",
  },
  {
    name: "duration",
    pattern: /\bduration:\s*\d+/g,
    problem: () => "read the duration from a --duration-* property",
  },
  {
    name: "z-index",
    pattern: new RegExp(String.raw`${prefix}-?z-(\d+|\[[^\]]+\])`, "g"),
    problem: ([, z = ""]) =>
      zIndexes.has(z) ? undefined : "only z-30 (header) and z-50 (skip link)",
  },
  {
    name: "z-index",
    pattern: /z-index:\s*(-?\d+)/g,
    problem: ([, z = ""]) => (z === "-1" ? undefined : "only -1, inside an isolated surface"),
  },
  {
    name: "icon size",
    pattern: /<(?:Icon|Chevron)\b[^>]*?\bsize=\{(\d+)\}/g,
    problem: ([, size = ""]) => (iconSizes.has(size) ? undefined : "icons are 14, 16 or 20px"),
  },
  {
    name: "palette colour",
    pattern: new RegExp(
      String.raw`${prefix}(?:bg|text|border(?:-[trblxy])?|ring|outline|fill|stroke|divide|from|via|to|shadow|caret|accent|decoration)-(?:(?:${palette})-\d+|black)(?![\w-])`,
      "g",
    ),
    problem: () => "use a colour token (ink, paper, muted, line, brand) or the page hue",
  },
];

// Raw colours belong in global.css only.
const colourRule: Rule = {
  name: "raw colour",
  pattern: /#[\da-fA-F]{3,8}(?![\w-])|(?<![\w-])(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\(/g,
  problem: () => "use a colour token",
};

// An exception needs a reason: `off-scale:` and at least a few words, on the line or the line above.
const exception = /off-scale:\s*\S+(?:\s+\S+){2}/;
const bareException = /off-scale:(?!\s*\S+(?:\s+\S+){2})/;

const roots = ["src/components", "src/layouts", "src/pages", "src/styles"].map((dir) =>
  join(root, dir),
);
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory()
      ? walk(path)
      : /\.(astro|css|tsx)$/.test(name)
        ? [path]
        : [];
  });

const problems: string[] = [];
for (const file of roots.flatMap(walk)) {
  const path = relative(root, file);
  const lines = readFileSync(file, "utf8").split("\n");
  const fileRules =
    path === "src/styles/global.css"
      ? rules.filter((rule) => !rule.definesScale)
      : [...rules, colourRule];
  const allowed = allowlist[path] ?? [];
  lines.forEach((line, i) => {
    if (bareException.test(line)) {
      problems.push(`${path}:${i + 1}  off-scale: (say why the value is off the scale)`);
    }
    if (exception.test(line) || exception.test(lines[i - 1] ?? "")) {
      return;
    }
    for (const rule of fileRules) {
      for (const match of line.matchAll(rule.pattern)) {
        const reason = rule.problem(match);
        if (reason && !allowed.some((pattern) => pattern.test(match[0]))) {
          problems.push(`${path}:${i + 1}  ${rule.name}: ${match[0].trim()}  (${reason})`);
        }
      }
    }
  });
}

if (problems.length > 0) {
  console.error(`${problems.length} off-scale ${problems.length === 1 ? "value" : "values"}:\n`);
  console.error(problems.join("\n"));
  console.error(
    "\nSee the scale in design/ (routed from DESIGN.md). Mark a deliberate exception with an `off-scale:` comment.",
  );
  process.exit(1);
}
console.log("Every value is on the design scale.");
