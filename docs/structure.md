# Where things live

The files that hold the site's pages, copy, layouts, styles and design system pages.

## Site map and shared copy

`DESIGN.md` routes to the design system rules in `design/`: which tokens, hues and components to use, and how to add pages, components, icons and photos. The files below hold the site map and shared copy.

- `src/pages/index.astro`: homepage, composed from sections in `src/components/home/`.
- `src/lib/home.ts`: homepage copy (mockup copy until the rebrand copy is written).
- The homepage's open source section comes from `src/lib/pages/tools.ts`.
- `src/lib/catalog.ts`: the site map: each section's address, breadcrumb name and hue (`sections`).
- `src/lib/catalog.ts` also holds every page group's slugs, names and summaries, plus the header menus and footer columns.
- Catalog entries carry their own `href`. `trail()` builds breadcrumbs.
- `lookup()` and `pick()` find catalog entries by slug and fail the build on a typo.
- `src/lib/content-types.ts`: the shapes the copy shares (`Heading`, `Hero`, `PageCopy`, `HeroArt`, `Point`, `Step`, `Stat`, `Fact`, `Question`, `Quote`).
- `src/lib/policystack.ts`: PolicyStack config for `/privacy/` and `/cookies/`.
- `public/`: assets copied directly into the build. `public/images/jxd-linkedin-cover.png` is the LinkedIn cover, drawn from the footer skyline.

## Page copy

`src/lib/pages/*.ts` holds the copy for inner pages (mockup copy). Each detail page's data is keyed by its catalog slug and merged with its catalog entry.

- Services, audiences (`/for/`), locations, company pages, stack pages and tools each have their own file.
- The hub pages live in `hubs.ts`, and the Open studio pages in `studio.ts`.

## Blog

`/blog/` lists every post in the `blog` content collection, newest first. [design/adding.md](../design/adding.md) gives the steps to add a post.

- `src/content.config.ts`: the collections and their schemas. `src/content/blog/`: the posts, as MDX.
- `src/content/authors/`: one JSON file per author, with their photo from `src/assets/people/`.
- `src/lib/blog.ts`: the posts to build (no drafts in production), each post's address, dates and reading time.
- `src/pages/blog/`: the hub, one page per post, and `rss.xml`, which `Layout` links from every page.
- `src/components/blog/`: the post list, the byline, and the code block, table and cell each post's Markdown maps to.
- Retired posts from the earlier blog redirect to `/blog/` one by one in `public/_redirects`.

## Layouts

`src/layouts/` holds the page skeletons. Every page renders inside `Layout`.

- `Layout.astro`: shared document, metadata, analytics, and the framed column with `SiteHeader` and `SiteFooter`.
- `Layout.astro` starts OpenPanel, and Borough from `src/lib/telemetry.ts`, in production builds only.
- Pass `Layout` the bare page title; it adds " | JXD".
- `Page.astro`: an inner page. It renders `Layout`, the `PageHero` from the page's `hero` and breadcrumbs.
- `Page.astro` then renders the page's sections and the closing call to action. Sections use `Section.astro`.

## Structured data and share cards

`pageGraph()` in `src/lib/schema.ts` builds WebSite, WebPage, BreadcrumbList, the ProfessionalService that stands for JXD and its founder for every page. No offers or prices in structured data.

Open Graph cards only exist in builds, not in `bun run dev`.

- Inner pages add nodes through `Page`'s `schema` prop, which passes them on to `Layout`.
- The helpers that build them are `serviceSchema()`, `allServicesSchema()`, `locationSchema()` and `toolSchema()`.
- `Layout.astro` links every page to `/og/<path>.png` (`src/lib/og.ts`).
- After the build, `src/integrations/og-images/` draws each card and writes the PNGs into the output.
- A card shows the page title in Allo, the JXD mark, the address and a riso panel in the page's hue.
- The card's panel carries the drawing from the page's first panel.

## Styles and graphics

`src/styles/global.css` holds the Allo typeface, colour tokens, the five hues (`data-hue`, listed in `src/lib/hues.ts`), the type roles, the surfaces and the link utilities.

- Type roles: `type-heading` and its sized roles such as `type-title`, then `type-body` and `type-label`.
- Surfaces: `riso` and `riso-light`. Link utilities: `focus-ring`, `link-fade` and `group-fade`.
- `src/components/Panel.astro` and `src/lib/isometric.ts`: colour panels and their isometric line drawings.
- `src/lib/photos.ts` and `src/assets/photos/`: the placeholder photos printed in collage panels.
- Swap a photo by replacing its file and alt text.
- `src/components/Skyline.astro`: the isometric skyline watermark under the footer.

## Open studio

`/studio/` (`src/pages/studio/`) is the public hub for the design system pages, linked from the Resources menu. They share `src/components/design/` and `src/styles/design.css`.

- `/studio/tokens/` (`tokens.astro`, `src/lib/design-tokens.ts`): every colour and ink, type role, spacing step, breakpoint and surface.
- The tokens page reads them from the source at build time.
- `/studio/components/` (`components.astro`, `src/lib/component-docs.ts`): every component used in five or more files, in a playground.
- Component descriptions, props and use counts come from each component's source.
- A component that reaches five uses needs a playground in the page's `documented` list, or the build fails.
- `/studio/icons/` (`icons.astro`): the icon set, its rules, and the icons drawn for JXD on a keyline grid.
- The custom icons live in `src/lib/custom-icons.ts`. Add icons to `src/lib/icons.ts`.
- `/studio/graphics/` (`graphics.astro`): every graphic rendered live.
- The graphics page shows the isometric drawings and where each is used, the five inks and the print treatments.
- It also shows the photo library, the skyline and share cards (built sites only).
