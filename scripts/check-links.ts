// Checks every internal link in a build: `href`, `src`, `srcset`, social image targets and the URLs in
// JSON-LD must resolve to a built file (following `_redirects` and Cloudflare's trailing slash rules),
// and every `#fragment` must exist as an id on the target page. The canonical link, og:url and JSON-LD
// URLs must not redirect at all. Ids must be unique on each page. Every sitemap URL must be a built
// page that search engines may index, and every indexable page must be in the sitemap. Every
// `_redirects` rule must point at something that exists and must not hide a built page or file.
// `http://jxd.dev` links count as internal. External links are not checked.
// Usage: bun run links [dir] (default DIST_DIR, then `dist`).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { decodeEntities } from "../src/lib/html";
import { site } from "../src/lib/site";
import { buildDir, createResolver, isSiteOrigin, routeFor } from "./lib/assets";
import { readSitemaps } from "./lib/sitemap";

type Link = { attribute: string; value: string };
type Page = {
  route: string;
  file: string;
  ids: Set<string>;
  duplicateIds: Set<string>;
  links: Link[];
  noindex: boolean;
  jsonErrors: string[];
};
type Problem = { page: string; link: string; reason: string };

const dir = buildDir(process.argv[2]);
const origin = site.url;

if (!existsSync(dir)) {
  console.error(
    `No build found at ${dir}. Run \`bun run build\` first, or pass the folder to check.`,
  );
  process.exit(1);
}

const resolver = createResolver(dir);

// --- HTML scanning --------------------------------------------------------------------------------

const tagPattern =
  /<([a-z][^\s/>]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/gi;
const attributePattern = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const linkAttributes = new Set(["href", "xlink:href", "src", "poster"]);
const socialImages = new Set(["og:image", "og:url", "twitter:image"]);
// Addresses search engines take as the page's own: they must resolve without a redirect.
const isStrict = (attribute: string) =>
  attribute === "canonical" || attribute === "meta og:url" || attribute.startsWith("json-ld");

/** Every absolute http(s) URL in a JSON-LD value, with the key it sits under. */
function jsonURLs(value: unknown, key = ""): Link[] {
  if (typeof value === "string") {
    return /^https?:\/\//.test(value) ? [{ attribute: `json-ld ${key}`, value }] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => jsonURLs(item, key));
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([name, item]) => jsonURLs(item, name));
  }
  return [];
}

function scan(html: string) {
  const links: Link[] = [];
  const jsonErrors: string[] = [];
  for (const [, json = ""] of html.matchAll(
    /<script\b[^>]*\stype=["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi,
  )) {
    try {
      links.push(...jsonURLs(JSON.parse(json)));
    } catch (error) {
      jsonErrors.push(String(error));
    }
  }
  // Drop comments and the bodies of scripts and styles, so code that mentions markup is not read as links.
  const markup = html
    .replaceAll(/<!--[\s\S]*?-->/g, "")
    .replaceAll(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>")
    .replaceAll(/(<style\b[^>]*>)[\s\S]*?<\/style>/gi, "$1</style>");
  const ids = new Set<string>();
  const duplicateIds = new Set<string>();
  let noindex = false;
  const addId = (id: string) => {
    if (ids.has(id)) {
      duplicateIds.add(id);
    }
    ids.add(id);
  };

  for (const [, tagName = "", rawAttributes = ""] of markup.matchAll(tagPattern)) {
    const tag = tagName.toLowerCase();
    const attributes = new Map<string, string>();
    for (const [, name = "", double, single, bare] of rawAttributes.matchAll(attributePattern)) {
      attributes.set(name.toLowerCase(), decodeEntities(double ?? single ?? bare ?? ""));
    }
    const id = attributes.get("id");
    if (id) {
      addId(id);
    }
    if (tag === "a" && attributes.has("name")) {
      ids.add(attributes.get("name") ?? "");
    }
    if (tag === "base") {
      continue;
    }
    const canonical =
      tag === "link" &&
      (attributes.get("rel") ?? "").toLowerCase().split(/\s+/).includes("canonical");
    for (const [name, value] of attributes) {
      if (linkAttributes.has(name)) {
        links.push({ attribute: canonical && name === "href" ? "canonical" : name, value });
      } else if (name === "srcset" || name === "imagesrcset") {
        for (const candidate of value.split(",")) {
          const url = candidate.trim().split(/\s+/)[0];
          if (url) {
            links.push({ attribute: name, value: url });
          }
        }
      }
    }
    const property = attributes.get("property") ?? attributes.get("name") ?? "";
    if (tag === "meta" && socialImages.has(property) && attributes.has("content")) {
      links.push({ attribute: `meta ${property}`, value: attributes.get("content") ?? "" });
    }
    if (
      tag === "meta" &&
      property === "robots" &&
      /noindex/i.test(attributes.get("content") ?? "")
    ) {
      noindex = true;
    }
  }
  return { ids, duplicateIds, links, noindex, jsonErrors };
}

const builtFiles = readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name));
const htmlFiles = builtFiles.filter((file) => file.endsWith(".html"));

const pages = new Map<string, Page>();
for (const file of htmlFiles) {
  const relativeFile = relative(dir, file);
  pages.set(file, {
    route: routeFor(relativeFile),
    file: relativeFile,
    ...scan(readFileSync(file, "utf8")),
  });
}

// --- Resolution ------------------------------------------------------------------------------------

type Target = { file?: string; hops: string[]; external?: boolean; error?: string };

/** Follows redirects from a pathname until it reaches a file, leaves the site, or fails. */
function follow(start: string): Target {
  const hops: string[] = [];
  let pathname = start;
  for (let step = 0; step < 10; step++) {
    const result = resolver.resolve(pathname);
    if (result.kind === "file") {
      return { file: result.file, hops };
    }
    if (result.kind === "missing") {
      return {
        hops,
        error: hops.length > 0 ? `redirects to ${pathname}, which is not found` : "not found",
      };
    }
    const next = new URL(result.location, `${origin}${pathname}`);
    hops.push(`${result.status} ${next.pathname}${result.rule ? " (_redirects)" : ""}`);
    if (!isSiteOrigin(next.origin)) {
      return { hops, external: true };
    }
    pathname = next.pathname;
  }
  return { hops, error: "redirect loop" };
}

const skippedSchemes = /^(mailto|tel|sms|javascript|data|blob|about):/i;
const errors: Problem[] = [];
const warnings: Problem[] = [];
let checked = 0;

for (const page of pages.values()) {
  const seen = new Set<string>();
  for (const { attribute, value } of page.links) {
    const raw = value.trim();
    const key = `${attribute}=${raw}`;
    if (!raw || skippedSchemes.test(raw) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    const link = `${attribute}="${raw}"`;
    let url: URL;
    try {
      url = new URL(raw, `${origin}${page.route}`);
    } catch {
      errors.push({ page: page.route, link, reason: "is not a valid URL" });
      continue;
    }
    if (!isSiteOrigin(url.origin) || !url.protocol.startsWith("http")) {
      continue;
    }
    checked += 1;
    if (url.protocol === "http:") {
      warnings.push({ page: page.route, link, reason: "uses http; link with https" });
    }

    let pathname = url.pathname;
    try {
      pathname = decodeURIComponent(pathname);
    } catch {
      errors.push({ page: page.route, link, reason: "has an invalid percent-encoding" });
      continue;
    }
    const target = follow(pathname);
    if (target.error) {
      errors.push({ page: page.route, link, reason: target.error });
      continue;
    }
    if (isStrict(attribute) && target.hops.length > 0) {
      errors.push({
        page: page.route,
        link,
        reason: `must not redirect (${target.hops.join(" -> ")})`,
      });
      continue;
    }
    // A redirect from Cloudflare's own trailing slash rules works, but costs a round trip.
    if (target.hops.some((hop) => hop.startsWith("307") && !hop.endsWith("(_redirects)"))) {
      warnings.push({ page: page.route, link, reason: `redirects (${target.hops.join(" -> ")})` });
    }
    // JSON-LD fragments name graph nodes (`#organization`), not ids on the page.
    const fragment = attribute.startsWith("json-ld") ? "" : url.hash.slice(1);
    if (
      !fragment ||
      fragment === "top" ||
      fragment.startsWith(":~:") ||
      target.external ||
      !target.file
    ) {
      continue;
    }
    const linked = pages.get(target.file);
    let id = fragment;
    try {
      id = decodeURIComponent(fragment);
    } catch {
      // Keep the raw fragment; it is reported below if no id matches it.
    }
    if (linked && !linked.ids.has(id)) {
      errors.push({ page: page.route, link, reason: `has no id="${id}" on ${linked.route}` });
    }
  }
}

// --- Page checks -----------------------------------------------------------------------------------

for (const page of pages.values()) {
  for (const id of page.duplicateIds) {
    errors.push({ page: page.route, link: `id="${id}"`, reason: "is used more than once" });
  }
  for (const error of page.jsonErrors) {
    errors.push({
      page: page.route,
      link: "application/ld+json",
      reason: `does not parse: ${error}`,
    });
  }
}

// --- Sitemap ----------------------------------------------------------------------------------------

const sitemaps = readSitemaps(dir);
const inSitemap = new Set<string>();
let sitemapURLs = 0;
if (sitemaps) {
  for (const sitemap of sitemaps) {
    if (!sitemap.locations) {
      errors.push({ page: "/sitemap-index.xml", link: sitemap.url, reason: "is not built" });
      continue;
    }
    for (const loc of sitemap.locations) {
      sitemapURLs += 1;
      const source = sitemap.path;
      let url: URL;
      let pathname: string;
      try {
        url = new URL(loc);
        pathname = decodeURIComponent(url.pathname);
      } catch {
        errors.push({ page: source, link: loc, reason: "is not a valid URL" });
        continue;
      }
      const result = resolver.resolve(pathname);
      if (!isSiteOrigin(url.origin)) {
        errors.push({ page: source, link: loc, reason: `is not on ${new URL(site.url).host}` });
      } else if (result.kind === "redirect") {
        errors.push({ page: source, link: loc, reason: `redirects to ${result.location}` });
      } else if (result.kind !== "file" || !result.file.endsWith(".html")) {
        errors.push({ page: source, link: loc, reason: "is not a built page" });
      } else if (pages.get(result.file)?.noindex) {
        errors.push({
          page: source,
          link: loc,
          reason: "is marked noindex; add it to the sitemap filter in astro.config.mjs",
        });
      } else {
        inSitemap.add(result.file);
      }
    }
  }
  for (const [file, page] of pages) {
    if (!page.noindex && page.route !== "/404" && !inSitemap.has(file)) {
      errors.push({
        page: page.route,
        link: page.file,
        reason: "can be indexed but is missing from the sitemap; add it, or mark it noindex",
      });
    }
  }
} else {
  errors.push({ page: "/", link: "sitemap-index.xml", reason: "is missing from the build" });
}

// --- Redirects ----------------------------------------------------------------------------------------

/** The paths a built file answers at: `about/index.html` at `/about/` and `/about`. */
const servedPaths = builtFiles.flatMap((file) => {
  const route = routeFor(relative(dir, file));
  return route.length > 1 && route.endsWith("/") ? [route, route.slice(0, -1)] : [route];
});
const redirectStatuses = new Set([200, 301, 302, 303, 307, 308]);

for (const rule of resolver.rules) {
  const where = `_redirects line ${rule.line}`;
  const link = `${rule.source} ${rule.destination}`;
  if (!redirectStatuses.has(rule.status)) {
    errors.push({ page: where, link, reason: `has an unknown status ${rule.status}` });
  }
  const shadowed = servedPaths.filter((path) => rule.pattern.test(path));
  if (shadowed.length > 0) {
    errors.push({
      page: where,
      link,
      reason: `hides ${shadowed.join(", ")}, which the build serves; Cloudflare redirects before serving files`,
    });
  }
  // Destinations with placeholders depend on the request; anything else must exist.
  if (/:\w/.test(rule.destination.replace(/^https?:/, ""))) {
    continue;
  }
  const destination = new URL(rule.destination, origin);
  if (!isSiteOrigin(destination.origin)) {
    continue;
  }
  const target = follow(decodeURIComponent(destination.pathname));
  if (target.error) {
    errors.push({
      page: where,
      link,
      reason: `points at ${destination.pathname}: ${target.error}`,
    });
  } else if (target.hops.length > 0) {
    warnings.push({
      page: where,
      link,
      reason: `points at a redirect (${target.hops.join(" -> ")}); point at the final page`,
    });
  }
}

// --- Report -------------------------------------------------------------------------------------------

/** Groups problems that share a link and reason, since one bad header link appears on every page. */
function report(title: string, problems: Problem[]) {
  const groups = new Map<string, string[]>();
  for (const problem of problems) {
    const key = `${problem.link} ${problem.reason}`;
    groups.set(key, [...(groups.get(key) ?? []), problem.page]);
  }
  console.log(`\n${title} (${problems.length})`);
  for (const [key, where] of groups) {
    const shown = where.slice(0, 5).join(", ");
    const more = where.length > 5 ? ` and ${where.length - 5} more` : "";
    console.log(`  ${key}\n    on ${shown}${more}`);
  }
}

const shownDir = relative(process.cwd(), dir);
console.log(
  `Checked ${checked} internal links on ${pages.size} pages and ${sitemapURLs} sitemap URLs in ${shownDir.startsWith("..") ? dir : shownDir || "."}`,
);
if (warnings.length > 0) {
  report("Warnings", warnings);
}
if (errors.length > 0) {
  report("Errors", errors);
  console.log(`\nFailed: ${errors.length} ${errors.length === 1 ? "error" : "errors"}.`);
  process.exit(1);
}
console.log("\nAll internal links resolve and every check passes.");
