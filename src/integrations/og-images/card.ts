// Draws one Open Graph card as SVG: the JXD mark, the page heading in Allo and the page's address
// on the paper, with a riso panel in the page's hue on the right (dotted grid, an isometric drawing
// with halftone faces, a second ink off register, and grain), as Panel.astro prints them.
import { drawingBox, type DrawnLine } from "../../lib/isometric.ts";
import { ogCard } from "../../lib/og.ts";
import { site } from "../../lib/site.ts";
import { type Typesetter, wrapBalanced } from "./type.ts";

export type Palette = {
  paper: string;
  ink: string;
  muted: string;
  hue: string;
  deep: string;
};

type Card = {
  heading: string;
  /** The page path, printed as its address, for example `/services/mvp/`. */
  path: string;
  palette: Palette;
  drawing: DrawnLine[];
  /** The `d` of the JXD mark, drawn on a 64 unit square. */
  mark: string;
};

const { width: W, height: H } = ogCard;
const MARGIN = 72;
// The panel is a contained block inside the card's margins, as coloured blocks are on the site.
const PANEL = { x: 744, y: 48, w: 408, h: H - 96 };
const TEXT_WIDTH = PANEL.x - MARGIN - 64;
const HEADING_TOP = 196;
const LABEL_BASELINE = H - MARGIN;
// Largest first. The heading takes the first size that fits in its lines, then wraps balanced.
const HEADING_SIZES = [
  { size: 64, lines: 3 },
  { size: 56, lines: 4 },
  { size: 48, lines: 5 },
  { size: 40, lines: 6 },
];
const LABEL = { size: 20, weight: 500, tracking: 20 * 0.06 };

// type-heading in global.css: tracking and leading tighten as the size grows.
const headingStyle = (size: number) => ({ size, weight: 500, tracking: -0.034 * size + 0.3 });
const leading = (size: number) => 0.95 * size + 7;

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function setHeading(type: Typesetter, heading: string) {
  for (const { size, lines: maxLines } of HEADING_SIZES) {
    const style = headingStyle(size);
    const measure = (text: string) => type.measure(text, style);
    const lines = wrapBalanced(heading, TEXT_WIDTH, measure);
    const fits = lines.length <= maxLines && lines.every((line) => measure(line) <= TEXT_WIDTH);
    if (fits) {
      return { style, lines };
    }
  }
  // Too long for any size: the smallest size, cut at its line limit with an ellipsis.
  const last = HEADING_SIZES.at(-1) ?? { size: 40, lines: 6 };
  const style = headingStyle(last.size);
  const lines = wrapBalanced(heading, TEXT_WIDTH, (text) => type.measure(text, style)).slice(
    0,
    last.lines,
  );
  lines[lines.length - 1] = `${lines.at(-1) ?? ""}…`;
  return { style, lines };
}

/** The address label: `JXD.DEV/SERVICES/MVP`, cut short with an ellipsis at the end if it is too wide. */
function setLabel(type: Typesetter, path: string) {
  const full = `${new URL(site.url).host}${path.replace(/\/$/, "")}`.toUpperCase();
  const max = TEXT_WIDTH - 28;
  let label = full;
  while (label.length > 8 && type.measure(label, LABEL) > max) {
    label = label.slice(0, -2);
  }
  return label === full ? label : `${label.slice(0, -1)}…`;
}

function panel(card: Card) {
  const { palette, drawing } = card;
  // Drawings are fitted to the drawing box with a wide margin; scale them up into the panel and centre them.
  const scale = (PANEL.w / drawingBox.width) * 1.22;
  const dx = PANEL.x + (PANEL.w - drawingBox.width * scale) / 2;
  const dy = PANEL.y + (PANEL.h - drawingBox.height * scale) / 2;
  const stroke = 1.9;
  const lines = drawing
    .map((line) => {
      const fill =
        line.fill === "panel" ? "url(#halftone)" : line.fill === "accent" ? palette.paper : "none";
      const dash = line.dashed ? ` stroke-dasharray="4 5"` : "";
      return `<path d="${line.d}" fill="${fill}" stroke="${palette.paper}" stroke-width="${stroke}" stroke-linejoin="round" stroke-linecap="round"${dash}/>`;
    })
    .join("");
  const misregister = drawing
    .map(
      (line) =>
        `<path d="${line.d}" fill="none" stroke="${palette.ink}" stroke-width="${stroke}" stroke-linejoin="round" opacity="0.55"${line.dashed ? ` stroke-dasharray="4 5"` : ""}/>`,
    )
    .join("");

  return `
    <defs>
      <clipPath id="panel"><rect x="${PANEL.x}" y="${PANEL.y}" width="${PANEL.w}" height="${PANEL.h}"/></clipPath>
      <pattern id="dots" x="${PANEL.x}" y="${PANEL.y}" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="1.3" fill="${palette.paper}" opacity="0.5"/>
      </pattern>
      <pattern id="halftone" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="${palette.hue}"/>
        <circle cx="2" cy="2" r="0.8" fill="${palette.paper}" opacity="0.5"/>
      </pattern>
      <filter id="grain" x="${PANEL.x}" y="${PANEL.y}" width="${PANEL.w}" height="${PANEL.h}" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="3" stitchTiles="stitch"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 18 -11.2"/>
      </filter>
    </defs>
    <g clip-path="url(#panel)">
      <rect x="${PANEL.x}" y="${PANEL.y}" width="${PANEL.w}" height="${PANEL.h}" fill="${palette.hue}"/>
      <rect x="${PANEL.x}" y="${PANEL.y}" width="${PANEL.w}" height="${PANEL.h}" fill="url(#dots)"/>
      <g transform="translate(${dx + 3} ${dy + 2.5}) scale(${scale})">${misregister}</g>
      <g transform="translate(${dx} ${dy}) scale(${scale})">${lines}</g>
      <rect x="${PANEL.x}" y="${PANEL.y}" width="${PANEL.w}" height="${PANEL.h}" filter="url(#grain)" opacity="0.16"/>
    </g>`;
}

export function cardSvg(type: Typesetter, card: Card) {
  const { palette } = card;
  const { style, lines } = setHeading(type, card.heading);
  const lineHeight = leading(style.size);
  // First baseline sits one cap height or so below the heading's top edge.
  const heading = lines
    .map((line, i) =>
      type.draw(line, style, MARGIN, HEADING_TOP + style.size * 0.76 + i * lineHeight, palette.ink),
    )
    .join("");
  const label = setLabel(type, card.path);
  const wordmark = type.draw(
    "JXD",
    { size: 34, weight: 600, tracking: -0.5 },
    MARGIN + 60,
    MARGIN + 36,
    palette.ink,
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <title>${escape(card.heading)}</title>
    <rect width="${W}" height="${H}" fill="${palette.paper}"/>
    <g transform="translate(${MARGIN} ${MARGIN}) scale(${48 / 64})"><path d="${card.mark}" fill="${palette.ink}"/></g>
    ${wordmark}
    <clipPath id="text"><rect x="0" y="0" width="${MARGIN + TEXT_WIDTH + 8}" height="${H}"/></clipPath>
    <g clip-path="url(#text)">${heading}</g>
    <rect x="${MARGIN}" y="${LABEL_BASELINE - 14}" width="14" height="14" fill="${palette.hue}"/>
    ${type.draw(label, LABEL, MARGIN + 28, LABEL_BASELINE, palette.muted)}
    ${panel(card)}
  </svg>`;
}
