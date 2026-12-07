// Resolves request paths against a build folder the way Cloudflare Workers static assets serve it:
// `_redirects` first, then the default `auto-trailing-slash` HTML handling, then the 404 page.
// Shared by the link checker and the local server the browser tests run against.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { site } from "../../src/lib/site";

type Resolution =
  | { kind: "file"; file: string; status: number }
  | { kind: "redirect"; location: string; status: number; rule?: string }
  | { kind: "missing" };

export type RedirectRule = {
  source: string;
  pattern: RegExp;
  destination: string;
  status: number;
  /** The line in `_redirects`, from 1. */
  line: number;
};

const canonical = new URL(site.url);
// Both domains serve the site. Plain http counts too: Cloudflare upgrades it, so the path still has
// to exist.
const siteOrigins = new Set(
  ["https:", "http:"].flatMap((protocol) => [
    `${protocol}//${canonical.host}`,
    `${protocol}//www.${canonical.host}`,
  ]),
);

/** The folder holding the build: the first argument, then `DIST_DIR`, then `dist`. */
export function buildDir(argument?: string) {
  return resolve(argument ?? process.env.DIST_DIR ?? "dist");
}

/** True for URLs that point at this site, whether relative or absolute to a production domain. */
export function isSiteOrigin(origin: string) {
  return siteOrigins.has(origin);
}

function escapeRegExp(text: string) {
  return text.replaceAll(/[.+?^${}()|[\]\\]/g, String.raw`\$&`);
}

function parseRedirects(dir: string): RedirectRule[] {
  const file = join(dir, "_redirects");
  if (!existsSync(file)) {
    return [];
  }
  return readFileSync(file, "utf8")
    .split("\n")
    .flatMap((text, index) => {
      const line = text.trim();
      if (!line || line.startsWith("#")) {
        return [];
      }
      const [source, destination, status] = line.split(/\s+/);
      if (!source || !destination) {
        return [];
      }
      // `*` captures the splat and `:name` captures one segment, as Cloudflare's placeholders do.
      const body = escapeRegExp(source)
        .replaceAll("*", "(?<splat>.*)")
        .replaceAll(/:(\w+)/g, "(?<$1>[^/]+)");
      return [
        {
          source,
          pattern: new RegExp(`^${body}$`),
          destination,
          status: Number(status ?? 302),
          line: index + 1,
        },
      ];
    });
}

function isFile(path: string) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

/** Cloudflare's trailing slash and `.html` rules answer with a temporary redirect. */
function redirect(location: string): Resolution {
  return { kind: "redirect", location, status: 307 };
}

export function createResolver(dir: string) {
  const rules = parseRedirects(dir);

  const local = (pathname: string) => {
    const file = join(dir, pathname);
    // URL parsing already collapses `..`, but never serve anything outside the build folder.
    return file === dir || file.startsWith(dir + sep) ? file : undefined;
  };
  const exists = (pathname: string) => {
    const file = local(pathname);
    return file !== undefined && isFile(file);
  };

  function redirectFor(pathname: string): Resolution | undefined {
    for (const rule of rules) {
      const match = rule.pattern.exec(pathname);
      if (match) {
        const groups = match.groups ?? {};
        const location = rule.destination.replaceAll(
          /:(\w+)/g,
          (all, name: string) => groups[name] ?? all,
        );
        return { kind: "redirect", location, status: rule.status, rule: rule.source };
      }
    }
    return undefined;
  }

  function asset(pathname: string): Resolution {
    const file = (path: string): Resolution => ({
      kind: "file",
      file: local(path) ?? "",
      status: 200,
    });

    if (pathname.endsWith("/")) {
      if (exists(`${pathname}index.html`)) {
        return file(`${pathname}index.html`);
      }
      const bare = pathname.slice(0, -1);
      return bare && exists(`${bare}.html`) ? redirect(bare) : { kind: "missing" };
    }
    if (pathname.endsWith("/index.html") && exists(pathname)) {
      return redirect(pathname.slice(0, -"index.html".length));
    }
    if (pathname.endsWith("/index") && exists(`${pathname}.html`)) {
      return redirect(pathname.slice(0, -"index".length));
    }
    if (pathname.endsWith(".html") && exists(pathname)) {
      return redirect(pathname.slice(0, -".html".length));
    }
    if (exists(pathname)) {
      return file(pathname);
    }
    if (exists(`${pathname}.html`)) {
      return file(`${pathname}.html`);
    }
    if (exists(`${pathname}/index.html`)) {
      return redirect(`${pathname}/`);
    }
    return { kind: "missing" };
  }

  return {
    /** The rules in the build's `_redirects`, in order. */
    rules,
    /** One step of resolution for a decoded pathname: a redirect rule, an asset rule, or a file. */
    resolve(pathname: string): Resolution {
      return redirectFor(pathname) ?? asset(pathname);
    },
    /** The 404 page, served for anything that does not resolve. */
    notFound(): string | undefined {
      return local("/404.html") && exists("/404.html") ? local("/404.html") : undefined;
    },
  };
}

/** The URL path a built HTML file is served at: `about/index.html` is `/about/`, `404.html` is `/404`. */
export function routeFor(relativeFile: string) {
  const path = `/${relativeFile.split(sep).join("/")}`;
  if (path.endsWith("/index.html")) {
    return path.slice(0, -"index.html".length);
  }
  return path.endsWith(".html") ? path.slice(0, -".html".length) : path;
}
