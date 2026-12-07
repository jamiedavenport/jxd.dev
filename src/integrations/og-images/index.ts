// Astro integration: after the build, draws an Open Graph card for every page that links one.
// Layout.astro points og:image at /og/<path>.png; this reads each built page for that link, its
// og:title, its hue (<body data-hue>) and the drawing in its first panel, then writes the PNG
// beside the pages. Page data stays in the pages, and nothing reaches the browser.
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import sharp from "sharp";
import { hueBlocks, tokenHex } from "../../lib/colour.ts";
import { decodeEntities } from "../../lib/html.ts";
import { defaultHue, type Hue, isHue } from "../../lib/hues.ts";
import { drawings, type DrawnLine } from "../../lib/isometric.ts";
import { ogHeading } from "../../lib/og.ts";
import { site as siteConfig } from "../../lib/site.ts";
import { cardSvg, type Palette } from "./card.ts";
import { loadTypesetter } from "./type.ts";

const root = new URL("../../../", import.meta.url);
const fromRoot = (path: string) => fileURLToPath(new URL(path, root));

export default function ogImages(): AstroIntegration {
  let site = "";
  return {
    name: "og-images",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = (config.site ?? "").replace(/\/$/, "");
      },
      "astro:build:done": async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const [type, css, logo, files] = await Promise.all([
          loadTypesetter(fromRoot("public/fonts/AlloVariable.woff2")),
          readFile(fromRoot("src/styles/global.css"), "utf8"),
          readFile(fromRoot("public/images/jxd.svg"), "utf8"),
          htmlFiles(out),
        ]);
        const palettes = readPalettes(css);
        const mark = /\sd="([^"]+)"/.exec(logo)?.[1];
        if (!mark) {
          throw new Error("og-images: no path in public/images/jxd.svg");
        }

        const pages = await Promise.all(
          files.map(async (file) => readPage(await readFile(file, "utf8"))),
        );
        // One card per image URL: pages that share a canonical address share a card.
        const cards = new Map<string, Page>();
        for (const page of pages) {
          if (!page) {
            continue;
          }
          if (!page.image.startsWith(`${site}/og/`)) {
            throw new Error(`og-images: ${page.path} links ${page.image}, outside ${site}/og/`);
          }
          cards.set(page.image, page);
        }

        await Promise.all(
          [...cards].map(async ([image, page]) => {
            const path = new URL(image).pathname;
            const svg = cardSvg(type, {
              heading: ogHeading(page.title, siteConfig.name),
              path: page.path,
              palette: palettes[page.hue],
              drawing: page.drawing,
              mark,
            });
            const file = join(out, path);
            await mkdir(dirname(file), { recursive: true });
            // A palette PNG: the cards use a handful of inks, so this halves the size with no visible change.
            const png = await sharp(Buffer.from(svg))
              .png({ palette: true, colours: 128, effort: 10, compressionLevel: 9 })
              .toBuffer();
            await writeFile(file, png);
          }),
        );
        logger.info(`Drew ${cards.size} Open Graph cards`);
      },
    },
  };
}

type Page = { image: string; title: string; path: string; hue: Hue; drawing: DrawnLine[] };

async function htmlFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => join(entry.parentPath, entry.name));
}

function readPage(html: string): Page | undefined {
  const meta = new Map<string, string>();
  for (const [tag] of html.matchAll(/<meta\s[^>]*>/g)) {
    const key = /\s(?:property|name)="([^"]+)"/.exec(tag)?.[1];
    const content = /\scontent="([^"]*)"/.exec(tag)?.[1];
    if (key && content !== undefined && !meta.has(key)) {
      meta.set(key, decodeEntities(content));
    }
  }
  const image = meta.get("og:image");
  const title = meta.get("og:title");
  const url = meta.get("og:url");
  if (!image || !title || !url) {
    return undefined;
  }
  const path = new URL(url).pathname;
  const hue = /<body\b[^>]*\sdata-hue="([^"]+)"/.exec(html)?.[1] ?? defaultHue;
  if (!isHue(hue)) {
    throw new Error(`og-images: ${path} has an unknown hue "${hue}"`);
  }
  return { image, title, path, hue, drawing: pageDrawing(html, url) };
}

const drawingList = Object.entries(drawings);

/** The drawing in the page's first panel, so the card matches the page. Otherwise one picked by address. */
function pageDrawing(html: string, url: string): DrawnLine[] {
  let first: { at: number; lines: DrawnLine[] } | undefined;
  for (const [, lines] of drawingList) {
    const d = lines[0]?.d;
    const at = d ? html.indexOf(`d="${d}"`) : -1;
    if (at >= 0 && (!first || at < first.at)) {
      first = { at, lines };
    }
  }
  if (first) {
    return first.lines;
  }
  let hash = 0;
  for (const char of url) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return drawingList[hash % drawingList.length]?.[1] ?? [];
}

/**
 * Reads the brand tokens and the five hues from global.css, so the cards follow any colour change.
 * Throws when a hue has no block there.
 */
function readPalettes(css: string): Record<Hue, Palette> {
  const base = {
    paper: tokenHex(css, "--color-paper"),
    ink: tokenHex(css, "--color-ink"),
    muted: tokenHex(css, "--color-muted"),
  };
  const blocks = hueBlocks(css);
  const palette = (hue: Hue): Palette => {
    const block = blocks.find(({ name }) => name === hue);
    if (!block) {
      throw new Error(`og-images: no [data-hue="${hue}"] colours in global.css`);
    }
    return {
      ...base,
      hue: tokenHex(block.body, "--hue", css),
      deep: tokenHex(block.body, "--hue-deep", css),
    };
  };
  // Listed by name, so a hue added to hues.ts fails type checking here until it has a palette.
  return {
    red: palette("red"),
    blue: palette("blue"),
    green: palette("green"),
    pink: palette("pink"),
    purple: palette("purple"),
  };
}
