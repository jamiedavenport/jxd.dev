// Icons drawn for JXD where Lucide has nothing that fits, drawn to Lucide's icon design guide
// (lucide.dev/guide/design/icon-design-guide), summarised on /studio/icons/:
// - a 24 x 24 canvas, with paths between 2 and 22 so strokes keep 1px from the edge;
// - corners rounded, a small radius on sharp points, sharp only where more than two lines meet;
// - at least 2px of visible space between elements;
// - only path, line, polyline, polygon, circle, ellipse and rect; no transforms; 3 decimal places.
// Where we differ, on purpose (all listed on /studio/icons/):
// - Icon.astro draws every icon, Lucide's included, with a 1.5 stroke, square ends and mitred joins.
// - Coordinates sit on the 16px pixel grid, at 0.75 + 1.5n (0.75, 2.25, 3.75 ...), not on whole units.
//   At 16px, our main size, the 1.5 stroke is 1px wide, so every straight edge lands on exact pixels
//   at 1x and 2x instead of smearing across two grey rows. Measured on /studio/icons/ under Visual check.
// - Lines that end on another shape meet it at a right angle on a straight edge, so square ends hide
//   inside it rather than poking out.
// - The growth stages use fills, which Lucide forbids, because the filled blocks are the meaning.
import { createLucideIcon, type LucideIconData, type LucideIconNode } from "@lucide/astro";

// Three stacked blocks; filled blocks show how far a company has grown. At 16px each block is
// 8 x 3 pixels with 2px gaps, which keeps the heaviest stage inside the weight range of Lucide's icons.
const block = (y: number, filled: boolean): LucideIconNode => [
  "rect",
  {
    x: "6.75",
    y: String(y),
    width: "10.5",
    height: "3",
    rx: "1",
    ...(filled ? { fill: "currentColor" } : {}),
  },
];
const stack = (name: string, filled: number): LucideIconData => ({
  name,
  size: 24,
  node: [block(3.75, filled >= 3), block(11.25, filled >= 2), block(18.75, filled >= 1)],
});

export const customIconData = {
  /** Startups: the first block filled. */
  stackOne: stack("stack-one", 1),
  /** Scaleups: two blocks filled. */
  stackTwo: stack("stack-two", 2),
  /** Enterprises: all three filled. */
  stackThree: stack("stack-three", 3),
  /**
   * London: Big Ben. A spire whose legs meet the clock stage at right angles, rising on a 2:1 slope
   * to a point with a radius of 0.5; the clock stage with its face; the shaft; the ground line.
   * 10 x 14 pixels at 16px.
   */
  clockTower: {
    name: "clock-tower",
    size: 24,
    node: [
      ["path", { d: "M9.75 8.25V6.75l1.803-3.606a.5.5 0 0 1 .894 0L14.25 6.75v1.5" }],
      ["rect", { x: "6.75", y: "8.25", width: "10.5", height: "7.5", rx: "1" }],
      ["circle", { cx: "12", cy: "12", r: "1" }],
      ["path", { d: "M8.25 15.75v6" }],
      ["path", { d: "M15.75 15.75v6" }],
      ["path", { d: "M5.25 21.75h13.5" }],
    ],
  },
  /**
   * Leeds: the white rose of Yorkshire. Two rows of five petals, the inner row turned a fifth so
   * each inner petal sits between two outer ones, as on the heraldic rose. The scallops meet at
   * 88 degrees or wider, so mitred joins stay short. 14 x 14 pixels at 16px.
   */
  yorkshireRose: {
    name: "yorkshire-rose",
    size: 24,
    node: [
      [
        "path",
        {
          d: "M7.545 6.368A4.5 4.5 0 0 1 16.455 6.368A4.5 4.5 0 0 1 19.209 14.842A4.5 4.5 0 0 1 12 20.08A4.5 4.5 0 0 1 4.791 14.842A4.5 4.5 0 0 1 7.545 6.368Z",
        },
      ],
      [
        "path",
        {
          d: "M12 8.963A2.25 2.25 0 0 1 15.363 11.407A2.25 2.25 0 0 1 14.079 15.361A2.25 2.25 0 0 1 9.921 15.361A2.25 2.25 0 0 1 8.637 11.407A2.25 2.25 0 0 1 12 8.963Z",
        },
      ],
    ],
  },
} satisfies Record<string, LucideIconData>;

export type CustomIconName = keyof typeof customIconData;

export const customIcons = {
  stackOne: createLucideIcon(customIconData.stackOne),
  stackTwo: createLucideIcon(customIconData.stackTwo),
  stackThree: createLucideIcon(customIconData.stackThree),
  clockTower: createLucideIcon(customIconData.clockTower),
  yorkshireRose: createLucideIcon(customIconData.yorkshireRose),
} satisfies Record<CustomIconName, unknown>;
