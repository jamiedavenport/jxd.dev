# jxd.dev

The JXD Ltd website. Built with Astro and Tailwind CSS, managed with Bun, and deployed to Cloudflare Workers as static assets. It mirrors the setup of `jamiedavenport.me`.

## Setup

Install [mise](https://mise.jdx.dev/getting-started.html), then run:

```sh
mise trust
mise install
bun install --frozen-lockfile
bun run dev
```

`mise.toml` pins Bun and Node.js. The development server runs at `http://localhost:4321`.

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

## Checks

CI (`.github/workflows/ci.yml`) runs these on every push and pull request, and `bun run deploy` runs all but the browser tests before it deploys. The link checker, copy checker and browser tests read an existing build, so run `bun run build` first. They read `dist/` by default; set `DIST_DIR` to check another folder.

| Command            | Purpose                                                                       |
| ------------------ | ----------------------------------------------------------------------------- |
| `bun run lint`     | Type-aware linting                                                            |
| `bun run format`   | Formatting                                                                    |
| `bun run tokens`   | Spacing, type, colour, alpha, duration and other values against `DESIGN.md`   |
| `bun run check`    | Astro and TypeScript types                                                    |
| `bun run links`    | Internal links, ids, structured data, the sitemap and `_redirects` in a build |
| `bun run copy`     | Dashes, banned words, retired claims, outside links and meta descriptions     |
| `bun run test:e2e` | Playwright browser tests in `tests/`, against the built site                  |

`bun run tokens` reads the scale from `src/lib/scale.ts` and the durations from `src/styles/global.css`. A deliberate exception needs an `off-scale:` comment with its reason on the line or the line above.

`bun run links` checks every internal `href`, `src` and `srcset`, social image and JSON-LD URL, following `public/_redirects`. It also fails when:

- A canonical link, `og:url` or JSON-LD URL redirects.
- An id appears twice on a page.
- A sitemap URL is not an indexable page, or an indexable page is missing from the sitemap.
- A `_redirects` rule hides a built page or file, or points at something that does not exist.

External links are not checked. `http://jxd.dev` links count as internal and are flagged for using http.

`bun run copy` reads the visible text of every built page (not code, scripts, styles or attribute values) and fails on:

- An em or en dash. PolicyStack's generated text on `/privacy/` and `/cookies/` is exempt.
- A word banned in REBRAND.md section 4 (AI hype, agency cliches, discount words), or a retired claim such as "team hiring". The lists sit at the top of `scripts/check-copy.ts`.
- A Cal.com link other than `site.bookingURL`, or any reference to `jamiedavenport.me`.
- An indexable page whose meta description is missing, outside 120 to 160 characters, or shared with another page.

The browser tests cover:

- The header menus: mouse, touch, keyboard and reduced motion.
- The phone menu, and no horizontal scroll at 375px on every sitemap page.
- Menu descriptions at exactly two lines, and page titles at two sentences of 24 characters or fewer, two lines at every width.
- The skip link, the contact page links, and the weight of the custom icons against Lucide.
- Tool pages: the star count, the highlighted example and the copy button.
- The 404 page and `_redirects` statuses.

They serve the build on port 4400 with `scripts/serve.ts`, which follows the same redirect, trailing slash and 404 rules as Cloudflare. Set `E2E_PORT` to serve on another port. Every test blocks OpenPanel, through `tests/support/fixtures.ts`. Install the browser once with `bunx playwright install chromium`. Open the last report with `bunx playwright show-report`.

## Deployment

`wrangler.jsonc` deploys `dist/` to the Worker named `jxd-dev` with a custom 404 page. `jxd.dev` and `www.jxd.dev` are both custom domains and both serve the site. Canonical links use `https://jxd.dev`. `public/_redirects` sends every URL from earlier versions of the site to its nearest page. Cloudflare follows a redirect even when a page exists at that path, so remove a rule when its page returns.

For noninteractive deployment, set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in `mise.local.toml` (gitignored) or the deployment environment.

## Editing

`DESIGN.md` holds the design system rules: which tokens, hues and components to use, and how to add pages, components, icons and photos.

- `src/pages/index.astro`: homepage, composed from sections in `src/components/home/`
- `src/lib/home.ts`: homepage copy (mockup copy until the rebrand copy is written). The open source section comes from `src/lib/pages/tools.ts`
- `src/lib/catalog.ts`: the site map: each section's address, breadcrumb name and hue (`sections`), every page group's slugs, names and summaries, plus the header menus and footer columns. Entries carry their own `href`; `trail()` builds breadcrumbs and `lookup()`/`pick()` find entries by slug and fail the build on a typo
- `src/lib/pages/*.ts`: copy for services, audiences (`/for/`), locations, company pages, stack pages, tools and the hub pages (`hubs.ts`) (mockup copy). Each detail page's data is keyed by its catalog slug and merged with its catalog entry
- `src/lib/content-types.ts`: the shapes the copy shares (`Heading`, `Hero`, `PageCopy`, `HeroArt`, `Point`, `Step`, `Stat`, `Fact`, `Question`, `Quote`)
- `src/components/Panel.astro` and `src/lib/isometric.ts`: colour panels and their isometric line drawings
- `src/lib/photos.ts` and `src/assets/photos/`: the placeholder photos printed in collage panels. Swap a photo by replacing its file and alt text
- `src/lib/policystack.ts`: PolicyStack config for `/privacy/` and `/cookies/`
- `src/layouts/Layout.astro`: shared document, metadata, analytics, and the framed column with `SiteHeader` and `SiteFooter`. Pass the bare page title; it adds " | JXD"
- `src/layouts/Page.astro`: an inner page: `Layout`, the `PageHero` from the page's `hero` and breadcrumbs, the page's sections, then the closing call to action. Sections use `Section.astro`
- Open Graph cards: `Layout.astro` links every page to `/og/<path>.png` (`src/lib/og.ts`). After the build, `src/integrations/og-images/` draws each card (the page title in Allo, the JXD mark, the address and a riso panel in the page's hue with the drawing from its first panel) and writes the PNGs into the output. Cards only exist in builds, not in `bun run dev`.
- Structured data: `pageGraph()` in `src/lib/schema.ts` builds WebSite, WebPage, BreadcrumbList, the ProfessionalService that stands for JXD and its founder for every page; inner pages add nodes through `Page`'s `schema` prop (passed on to `Layout`), built by the other helpers there (`serviceSchema()`, `allServicesSchema()`, `locationSchema()`, `toolSchema()`). No offers or prices in structured data
- `src/styles/global.css`: the Allo typeface, colour tokens, the five hues (`data-hue`, listed in `src/lib/hues.ts`), the type roles (`type-heading` and its sized roles such as `type-title`, then `type-body` and `type-label`), the `riso` and `riso-light` surfaces, and the link utilities `focus-ring`, `link-fade` and `group-fade`
- `/studio/tokens/` (`src/pages/studio/tokens.astro`, `src/lib/design-tokens.ts`): every colour and ink, type role, spacing step, breakpoint and surface, read from the source at build time
- `/studio/components/` (`src/pages/studio/components.astro`, `src/lib/component-docs.ts`): every component and layout with live examples; descriptions, props and usage come from each component's source. Add a new component to the page's `groups` list, or the page flags it as missing
- `/studio/icons/` (`src/pages/studio/icons.astro`): the icon set, its rules, and the icons drawn for JXD (`src/lib/custom-icons.ts`) on a keyline grid. Add icons to `src/lib/icons.ts`
- `/studio/graphics/` (`src/pages/studio/graphics.astro`): every graphic rendered live: the isometric drawings with where each is used, the five inks, the print treatments (riso, collage, collage on `Prints`), the photo library, the skyline and share cards (built sites only)
- Open studio (`/studio/`, `src/pages/studio/`): the public hub for the design system pages, linked from the Resources menu. They share `src/components/design/` and `src/styles/design.css`
- `src/components/Skyline.astro`: the isometric skyline watermark under the footer
- `public/`: assets copied directly into the build
