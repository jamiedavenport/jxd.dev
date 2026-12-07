// Reads the sitemap a build writes. Shared by the link checker and the browser tests.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { decodeEntities } from "../../src/lib/html";

/** The URLs in a sitemap or sitemap index, decoded. */
export function sitemapLocations(xml: string) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(([, loc = ""]) =>
    decodeEntities(loc),
  );
}

/**
 * Every sitemap a build's sitemap index lists, with its URLs. A listed sitemap that was not built
 * has `locations: undefined`. Undefined when the build has no sitemap index.
 */
export function readSitemaps(dir: string) {
  const index = join(dir, "sitemap-index.xml");
  if (!existsSync(index)) {
    return undefined;
  }
  return sitemapLocations(readFileSync(index, "utf8")).map((url) => {
    const path = new URL(url).pathname;
    const file = join(dir, path);
    return {
      url,
      path,
      locations: existsSync(file) ? sitemapLocations(readFileSync(file, "utf8")) : undefined,
    };
  });
}

/** The path of every page in a build's sitemap, read through its sitemap index. */
export function sitemapPaths(dir: string) {
  const sitemaps = readSitemaps(dir);
  if (!sitemaps) {
    throw new Error(`No sitemap-index.xml in ${dir}. Run \`bun run build\` first.`);
  }
  return sitemaps
    .flatMap((sitemap) => sitemap.locations ?? [])
    .map((location) => new URL(location).pathname);
}
