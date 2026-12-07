// Sets Allo as SVG paths for the Open Graph cards. The site ships Allo as a variable WOFF2;
// HarfBuzz shapes it (kerning included) at any point on its axes, so the cards match the site's
// type exactly without a second font file. Text becomes outlines, so the renderer needs no fonts.
import { readFile } from "node:fs/promises";
import * as hb from "harfbuzzjs";
import decompress from "wawoff2/decompress.js";

type TypeStyle = {
  /** Font size in pixels. */
  size: number;
  weight: number;
  /** Letter spacing in pixels. */
  tracking?: number;
};

type Glyph = { id: number; x: number; advance: number };

export type Typesetter = {
  /** Width of a single line in pixels, without trailing letter spacing. */
  measure: (text: string, style: TypeStyle) => number;
  /** One line as a filled SVG group, with its baseline at `y`. */
  draw: (text: string, style: TypeStyle, x: number, y: number, fill: string) => string;
};

export async function loadTypesetter(woff2Path: string): Promise<Typesetter> {
  const ttf = await decompress(await readFile(woff2Path));
  const face = new hb.Face(new hb.Blob(ttf));
  const upem = face.upem;
  const fonts = new Map<string, hb.Font>();
  const outlines = new Map<string, string>();

  // Optical size follows the font size, as it does in the browser; roundness stays at 0, as on the site.
  const fontFor = ({ size, weight }: TypeStyle) => {
    const opsz = Math.min(32, Math.max(9, size));
    const key = `${weight}/${opsz}`;
    let font = fonts.get(key);
    if (!font) {
      font = new hb.Font(face);
      font.setVariations([
        new hb.Variation("wght", weight),
        new hb.Variation("opsz", opsz),
        new hb.Variation("ROND", 0),
      ]);
      fonts.set(key, font);
    }
    return { font, key };
  };

  const shape = (text: string, style: TypeStyle) => {
    const { font, key } = fontFor(style);
    const buffer = new hb.Buffer();
    buffer.addText(text);
    buffer.guessSegmentProperties();
    hb.shape(font, buffer);
    const scale = style.size / upem;
    const tracking = style.tracking ?? 0;
    const positions = buffer.getGlyphPositions();
    let x = 0;
    const glyphs: Glyph[] = buffer.getGlyphInfos().map((info, i) => {
      const position = positions[i];
      const advance = (position?.xAdvance ?? 0) * scale;
      const glyph = { id: info.codepoint, x: x + (position?.xOffset ?? 0) * scale, advance };
      x += advance + tracking;
      return glyph;
    });
    const width = glyphs.length ? x - tracking : 0;
    return { font, key, glyphs, width, scale };
  };

  const outline = (font: hb.Font, key: string, id: number) => {
    const cacheKey = `${key}/${id}`;
    let d = outlines.get(cacheKey);
    if (d === undefined) {
      d = font.glyphToPath(id);
      outlines.set(cacheKey, d);
    }
    return d;
  };

  return {
    measure: (text, style) => shape(text, style).width,
    draw: (text, style, x, y, fill) => {
      const { font, key, glyphs, scale } = shape(text, style);
      const paths = glyphs
        .map((glyph) => ({ glyph, d: outline(font, key, glyph.id) }))
        .filter(({ d }) => d)
        .map(
          ({ glyph, d }) =>
            `<path transform="translate(${(x + glyph.x).toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${d}"/>`,
        );
      return `<g fill="${fill}">${paths.join("")}</g>`;
    },
  };
}

/** A piece of text that may start a new line; `space` says whether a space comes before it. */
type Token = { text: string; space: boolean };

/** Break opportunities as a browser finds them: at spaces, and after hyphens. */
function tokenize(text: string): Token[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) =>
      word.split(/(?<=-)(?=.)/).map((part, i) => ({ text: part, space: i === 0 })),
    );
}

/** Greedy line breaking. Tokens wider than the measure stay on a line of their own. */
function wrap(tokens: Token[], maxWidth: number, measure: (text: string) => number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const token of tokens) {
    const candidate = line ? `${line}${token.space ? " " : ""}${token.text}` : token.text;
    if (line && measure(candidate) > maxWidth) {
      lines.push(line);
      line = token.text;
    } else {
      line = candidate;
    }
  }
  if (line) {
    lines.push(line);
  }
  return lines;
}

/** Balanced wrapping, like `text-wrap: balance`: the narrowest measure that keeps the line count. */
export function wrapBalanced(
  text: string,
  maxWidth: number,
  measure: (text: string) => number,
): string[] {
  const tokens = tokenize(text);
  const greedy = wrap(tokens, maxWidth, measure);
  if (greedy.length < 2) {
    return greedy;
  }
  let low = maxWidth / greedy.length;
  let high = maxWidth;
  let best = greedy;
  while (high - low > 2) {
    const mid = (low + high) / 2;
    const lines = wrap(tokens, mid, measure);
    const fits = lines.length === greedy.length && lines.every((l) => measure(l) <= mid);
    if (fits) {
      best = lines;
      high = mid;
    } else {
      low = mid;
    }
  }
  return best;
}
