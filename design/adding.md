# Adding pages, components and photos

The steps to add a page in a section, a blog post, a component or a photo. Icons have their own steps in [icons.md](icons.md).

## A page in a section

Follow these steps in order. The catalog entry comes first, because the copy and the route are keyed by its slug.

- Add an entry to the section's list in [src/lib/catalog.ts](../src/lib/catalog.ts): `slug`, `name`, `summary`, `drawing` and `hue` (next in menu order).
- Give the entry an `icon` in sections with a header menu (services, audiences, locations require it), and a `photo` for the hero collage.
- Add the page's copy to `details` in `src/lib/pages/<section>.ts`, keyed by the slug.
- Each detail type extends `PageCopy` ([src/lib/content-types.ts](../src/lib/content-types.ts)).
- The `Record<Slug, Detail>` type makes `bun run check` fail until the page's copy exists.
- The export merges entry and details (`{ ...entry, ...details[entry.slug] }`).
- The export also adds what every page in the section shares, such as the hero's secondary link.
- The section's `[slug].astro` route builds one page per entry with `getStaticPaths = () => pathsFor(<section>Pages)`.
- The route renders `<Page section="<section>" page={page}>`. `Page` derives the hue, breadcrumbs, title, description, hero and panel.

## Linking and sharing a new page

These steps follow the ones above, in order. Most of the wiring is automatic once the entry and its copy exist.

- Link to other pages with `lookup(list, slug)`, `pick(list, slugs)`, `except(list, slug)` (every entry but this one) and `sections.<key>.href`.
- Never link with a typed URL string. A wrong slug fails the build.
- Menus, the footer, hub grids and the sitemap update themselves.
- Add structured data with a helper from [src/lib/schema.ts](../src/lib/schema.ts) through `Page`'s `schema` prop.
- The Open Graph card is automatic: the og-images integration draws it after `bun run build`.
- It draws the card from the title, `<body data-hue>` and the first panel's drawing. It does not exist in `bun run dev`.

## A blog post

```text
src/content/blog/<slug>.mdx         a post with no images
src/content/blog/<slug>/index.mdx   a post with its images beside it
```

A post is an MDX file in the `blog` collection ([src/content.config.ts](../src/content.config.ts)). Its slug is its address under `/blog/`.

- Front matter: `title`, `description` (120 to 160 characters), `lead`, `rest`, `authors`, `publishedAt` and a `drawing`.
- `lead` and `rest` follow the page title rule in [copy.md](copy.md). The build fails on a post that breaks it.
- Optional: `updatedAt`, and `draft: true` to build the post in `astro dev` only.
- Optional: `contact` (`lead`, `rest`, `body`) for a closing call to action in the post's own words.
- `authors` lists ids from `src/content/authors/`. A new author is a JSON file there with a square photo in `src/assets/people/`.
- The byline under the title shows each author's photo and name, the dates and the reading time, counted at 230 words a minute.
- Backticks in `description` print as inline code in the hero and lists, and drop out of the metadata.
- The hub, the homepage's latest posts, the feed, the sitemap, the share card and structured data update themselves.

## Writing a blog post

The body of a post is Markdown, and these parts print in the site's style. Format the file when you finish.

- Write in `##` and `###` headings, paragraphs, lists, tables, links and code fences. Code wraps on an ink block.
- A code block's bar shows its language, or the fence's `title="..."`. Show a command as `$ command` in a `Terminal` block.
- A table cell that reads Yes, No or Partly prints as an icon ([tables.md](tables.md)).
- Run `bun run format:fix` after writing a post: Oxfmt formats MDX.

## A component

Follow these steps in order. `/studio/components/` reads the opening comment and the `Props` type, so write them before the markup.

- Put it in `src/components/` (or a folder for one area: `home/`, `company/`).
- Start the frontmatter with a `//` comment: what it is, when to use it, what each variant is for.
- `/studio/components/` prints this comment as the description.
- Declare `type Props = { ... };` with closed unions for variants and a JSDoc comment on any prop that needs one.
- The page prints `Props` as the props list.
- Once a component is used in five or more files, add it to `documented` in [src/pages/studio/components.astro](../src/pages/studio/components.astro).
- Give it a `<ComponentDoc>` and a `<Playground>`: its options as controls (see [src/lib/playground.ts](../src/lib/playground.ts)).
- The playground needs one prerendered example per combination of the `case` controls. The build fails while one is missing.
- Build it only from the tokens, roles and utilities in the design docs.

## A photo

Follow these steps in order. Panels print every photo as a duotone, so its colours never show.

- Drop the original (JPEG or PNG, at least 1600px wide) into `src/assets/photos/`.
- Import it in [src/lib/photos.ts](../src/lib/photos.ts) with alt text and its source in a comment. Astro makes the AVIF, WebP and JPEG files.
- Use it only through `Panel variant="collage" photo={photos.<name>}` or an entry's `photo`.
