// The rules on /studio/icons/: Lucide's own, where we differ, and how to use icons on the site, plus
// how often each icon is named in the code. Read at build time; nothing here ships to the browser.
import { sourceFiles } from "@/lib/source";

const code = sourceFiles
  .filter((file) => /\.(astro|ts)$/.test(file.path))
  .map((file) => file.text)
  .join("\n");

/** How many times an icon is named in the code, as `name="…"`, `icon: "…"` and similar. */
export const iconUses = (name: string) =>
  code.match(new RegExp(`(?:name|icon)\\s*[=:]\\s*\\{?["']${name}["']`, "g"))?.length ?? 0;

// Lucide's icon design guide and specification (lucide.dev/guide/design/icon-design-guide and
// lucide.dev/contribute/icons/specification), in our words. Every icon we draw follows them.
export const guidelines = [
  {
    name: "Canvas",
    value:
      "24 × 24, square. Strokes keep at least 1px from the edge, so paths stay between 2 and 22.",
  },
  {
    name: "Stroke",
    value:
      "One width for the whole icon, centred on the path. Lucide uses 2 with round caps and joins.",
  },
  {
    name: "Corners",
    value:
      "Round almost every corner: radius 2 on shapes 8 or more wide or tall, 1 on smaller shapes, 2.41 where diagonals meet at a right angle, and a small radius on sharp points. Keep corners sharp only where more than two lines meet.",
  },
  {
    name: "Spacing",
    value:
      "At least 2px of visible space between separate elements, and inside most shapes. A 2px circle should fit in any gap. No abrupt cuts where elements join.",
  },
  {
    name: "Weight",
    value: "As heavy as Lucide's circle and square. Blur the icon beside them to compare.",
  },
  {
    name: "Balance",
    value: "Symmetric icons sit on the centre; asymmetric ones may shift a little to look centred.",
  },
  {
    name: "Density",
    value:
      "As much detail as other Lucide icons and no more. Keep only what makes the subject recognisable.",
  },
  {
    name: "Curves",
    value: "Simple arcs and quadratic curves; smooth joins; no extra control points.",
  },
  {
    name: "Pixel grid",
    value: "Coordinates, arc centres and diagonals on the grid where it does not hurt the shape.",
  },
  {
    name: "Variants",
    value: "Reuse the base icon's geometry exactly; keep add-ons in the same place and size.",
  },
  {
    name: "Code",
    value:
      "Only path, line, polyline, polygon, circle, ellipse and rect. No transforms, filters, fills, stroke colours or use. Three decimal places.",
  },
  { name: "Conflicts", value: "Clarity, balance and consistency with the rest of Lucide win." },
];

// Where we differ from Lucide, on purpose.
export const differences = [
  {
    name: "Stroke",
    value:
      "1.5 with square ends and mitred joins, on every icon including Lucide's, to match the square buttons and panel line art. Set by Icon.astro.",
  },
  {
    name: "Pixel grid",
    value:
      "Our icons put coordinates on the 16px pixel grid, at 0.75 + 1.5n (0.75, 2.25, 3.75 …), not on whole units. At 16px the 1.5 stroke is 1px wide, so straight edges land on exact pixels at 1x and 2x instead of smearing across two grey rows, which reads as heavier.",
  },
  {
    name: "Junctions",
    value:
      "A line that ends on another shape meets it at a right angle on a straight edge, so its square end hides inside that shape. Joined outlines are one path. Sharp points get a small radius so mitred joins do not spike.",
  },
  {
    name: "Fills",
    value:
      "The growth stages fill their blocks, because the fill is the meaning: one, two or three blocks filled. The blocks are sized so the heaviest stage stays within the weight of Lucide's icons.",
  },
  {
    name: "Brand marks",
    value:
      "Lucide dropped brand icons, so GitHub and LinkedIn are drawn here. LinkedIn sits on the pixel grid. GitHub keeps Lucide's retired drawing on whole units, because the cat has no straight edge but its legs and moving them breaks the drawing.",
  },
  {
    name: "Big Ben",
    value:
      "The clock stage has a radius of 1, not 2, and 1px of space around its face at 16px. Radius 2 turned the tower into a lantern; Lucide's own tie-break puts clarity first.",
  },
];

export const usage = [
  { name: "Colour", value: "currentColor: icons take the text colour around them" },
  { name: "Sizes", value: "16px in menus and buttons, 14px beside small links, 24px at most" },
  {
    name: "Adding one",
    value:
      "Use Lucide where it fits. Add the icon to src/lib/icons.ts first, so the set stays small. Draw one in src/lib/custom-icons.ts only when Lucide has nothing.",
  },
];
