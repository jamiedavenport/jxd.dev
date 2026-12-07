// Serves a build folder on a local port with the same redirect, trailing slash and 404 rules as
// Cloudflare Workers static assets. The browser tests run against it.
// Usage: bun scripts/serve.ts [dir] (or DIST_DIR), on PORT (default 4400).
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname } from "node:path";
import { buildDir, createResolver } from "./lib/assets";

const dir = buildDir(process.argv[2]);
const port = Number(process.env.PORT ?? 4400);

if (!existsSync(dir)) {
  console.error(`No build found at ${dir}. Run \`bun run build\` first, or set DIST_DIR.`);
  process.exit(1);
}

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

const resolver = createResolver(dir);

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", `http://localhost:${port}`);
  let pathname: string;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    pathname = url.pathname;
  }
  const result = resolver.resolve(pathname);

  if (result.kind === "redirect" && result.status !== 200) {
    response.writeHead(result.status, {
      location: result.location + (result.rule ? "" : url.search),
    });
    response.end();
    return;
  }
  // A 200 rule rewrites to its destination without changing the URL.
  const target = result.kind === "redirect" ? resolver.resolve(result.location) : result;
  const file = target.kind === "file" ? target.file : resolver.notFound();
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain" }).end("Not found");
    return;
  }
  response.writeHead(target.kind === "file" ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  response.end(request.method === "HEAD" ? undefined : readFileSync(file));
});

server.listen(port, () => {
  console.log(`Serving ${dir} at http://localhost:${port}/`);
});
