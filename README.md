# jxd.dev

The JXD Ltd website. Built with Astro and Tailwind CSS, managed with Bun, and deployed to Cloudflare Workers as static assets.

## Setup

```sh
mise trust
mise install
bun install --frozen-lockfile
bun run dev
```

Install [mise](https://mise.jdx.dev/getting-started.html), then run the commands above. `mise.toml` pins Bun and Node.js. The development server runs at `http://localhost:4321`.

The site mirrors the setup of `jamiedavenport.me`.

## Commands

| Command                | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `bun run dev`          | Start the Astro development server                 |
| `bun run check`        | Check Astro and TypeScript files                   |
| `bun run format`       | Check formatting                                   |
| `bun run format:fix`   | Fix formatting                                     |
| `bun run lint`         | Run type-aware linting                             |
| `bun run lint:fix`     | Apply lint fixes                                   |
| `bun run tokens`       | Check every value is on the design scale           |
| `bun run build`        | Build the static site into `dist/`                 |
| `bun run links`        | Check internal links in the build                  |
| `bun run copy`         | Check the copy in the build                        |
| `bun run test:e2e`     | Run the browser tests against the build            |
| `bun run preview`      | Preview the production build locally               |
| `bun run verify`       | Lint, format, tokens, check, build, links and copy |
| `bun run deploy:check` | Verify, then dry-run Cloudflare deployment         |
| `bun run deploy`       | Verify, then deploy to Cloudflare Workers          |
| `md`                   | Check every Markdown file's structure              |

Every script in `package.json`, plus the Markdown check. `md` comes from the global mise config, and `md.toml` turns on `md --fix` here.

## Checks

| Command            | Purpose                                                                       |
| ------------------ | ----------------------------------------------------------------------------- |
| `bun run lint`     | Type-aware linting                                                            |
| `bun run format`   | Formatting                                                                    |
| `bun run tokens`   | Spacing, type, colour, alpha, duration and other values against `design/`     |
| `bun run check`    | Astro and TypeScript types                                                    |
| `bun run links`    | Internal links, ids, structured data, the sitemap and `_redirects` in a build |
| `bun run copy`     | Dashes, banned words, retired claims, outside links and meta descriptions     |
| `bun run test:e2e` | Playwright browser tests in `tests/`, against the built site                  |

CI (`.github/workflows/ci.yml`) runs these on every push and pull request, and `bun run deploy` runs all but the browser tests before it deploys.

The link checker, copy checker and browser tests read an existing build, so run `bun run build` first. They read `dist/` by default; set `DIST_DIR` to check another folder.

- CI does not run `md`, because it installs from a private repository. Run it locally before you push.

## Deployment

`wrangler.jsonc` deploys `dist/` to the Worker named `jxd-dev` with a custom 404 page. `jxd.dev` and `www.jxd.dev` are both custom domains and both serve the site. Canonical links use `https://jxd.dev`.

`public/_redirects` sends every URL from earlier versions of the site to its nearest page.

- Cloudflare follows a redirect even when a page exists at that path, so remove a rule when its page returns.
- For noninteractive deployment, set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- Set them in `mise.local.toml` (gitignored) or the deployment environment.

## Docs

```text
Topic                                   File
--------------------------------------  -------------------
What each check catches, browser tests  docs/checks.md
Where pages, copy and styles live       docs/structure.md
Design system rules                     DESIGN.md
Agent instructions                      AGENTS.md
```

Read the file for the topic you need. `DESIGN.md` routes on to the design rules in `design/`.
