# Components

Which component to use for each need, and the variants and rules for the main ones. Cards and grids are in [cards.md](cards.md).

## Which component: pages

| Need                                   | Use                                                                                                                                                            | Not                                                        |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Page skeleton, inner page              | [layouts/Page.astro](../src/layouts/Page.astro) with `section` and `page`                                                                                      | `Layout` plus a hand-built hero                            |
| Page skeleton, homepage or studio page | [layouts/Layout.astro](../src/layouts/Layout.astro)                                                                                                            |                                                            |
| Page outside the site map (the 404)    | `Layout` with [PageHero.astro](../src/components/PageHero.astro) and no `breadcrumbs`                                                                          | a hand-built `h1`                                          |
| Legal page                             | [Legal](../src/layouts/Legal.astro)                                                                                                                            | `Page` with `Prose` inside                                 |
| A section with a heading               | [Section.astro](../src/components/Section.astro) (`titleId`, `lead`, `rest`, optional `link`)                                                                  | `<section>` with a hand-built `h2`                         |
| Breadcrumbs                            | `Page` renders them from `section` and the page's entry; use [Breadcrumbs.astro](../src/components/Breadcrumbs.astro) directly only in a layout or page header | a hand-built trail                                         |
| Closing call to action                 | `Page` adds [home/Contact.astro](../src/components/home/Contact.astro); pass `contact={{ lead, rest, body }}` for a page's own words                           | adding `Contact` inside a `Page`, a second hand-built band |

Every component documents itself with an opening comment and a `type Props`; read the file before using it. Variants listed here are the whole set: a variant not in the `Props` union does not exist, and adding one is a design decision, not a fix.

`SiteHeader`, `SiteFooter`, `Skyline` and `Logo` are rendered by `Layout`. Never place them in a page.

## Which component: actions and images

| Need                        | Use                                                | Not                                   |
| --------------------------- | -------------------------------------------------- | ------------------------------------- |
| Main action                 | [Button.astro](../src/components/Button.astro)     | an `<a>` styled as a button           |
| Secondary action, "see all" | [TextLink.astro](../src/components/TextLink.astro) | a second `Button`                     |
| An image                    | [Panel.astro](../src/components/Panel.astro)       | `<img>`, a stock illustration         |
| An icon                     | [Icon.astro](../src/components/Icon.astro)         | a raw `<svg>`, an emoji, a text glyph |

Actions, images and icons each have one component. The sections below give the variants for `Button`, `TextLink` and `Panel`, and [icons.md](icons.md) covers icons.

## Which component: content

| Need                                                | Use                                                                                                                                                                                  | Not                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| Cards for catalog entries                           | [EntryGrid.astro](../src/components/EntryGrid.astro)                                                                                                                                 | a hand-built grid of `PanelCard`        |
| Cards with extra content (a tool's stars)           | [PanelCard.astro](../src/components/PanelCard.astro) with its `meta` slot, in a [CardGrid.astro](../src/components/CardGrid.astro)                                                   | a new card component, a hand-built grid |
| A menu item or small linked tile with a hue         | [SwatchLink.astro](../src/components/SwatchLink.astro)                                                                                                                               | a hand-styled `menu-surface` link       |
| Short titled points (values, reasons, steps)        | [company/Cells.astro](../src/components/company/Cells.astro)                                                                                                                         | `Rows`                                  |
| Included items, a timeline, steps in a row layout   | [Rows.astro](../src/components/Rows.astro)                                                                                                                                           | `Cells`, rows with rules                |
| A list of short items with checks                   | [Checklist.astro](../src/components/Checklist.astro)                                                                                                                                 | a hand-built `<ul>` of icons            |
| Labelled facts (based in, email, stack)             | [Facts.astro](../src/components/Facts.astro)                                                                                                                                         | a hand-built `<dl>`                     |
| The plan a page recommends, with its price          | [PlanCallout.astro](../src/components/PlanCallout.astro)                                                                                                                             | a hand-built price block                |
| Questions                                           | [home/Faq.astro](../src/components/home/Faq.astro) with `lead`, `rest`, `items`                                                                                                      | a hand-built `<details>` list           |
| Steps with timings                                  | [home/Process.astro](../src/components/home/Process.astro) with `steps` and `aside`                                                                                                  |                                         |
| Headline numbers                                    | [home/Proof.astro](../src/components/home/Proof.astro) with `items`                                                                                                                  |                                         |
| A client quote                                      | [Quote.astro](../src/components/Quote.astro)                                                                                                                                         | a hand-built `<figure>`                 |
| Tags (a list of tools)                              | [Tag.astro](../src/components/Tag.astro) items in a `<ul class="flex flex-wrap gap-2" role="list">`                                                                                  | a hand-styled ring label                |
| Long-form prose (legal pages, policies, blog posts) | [Prose.astro](../src/components/Prose.astro)                                                                                                                                         | Tailwind `prose` classes by hand        |
| A table outside prose                               | `<table>` inside [ScrollRegion.astro](../src/components/ScrollRegion.astro), as on [pricing.astro](../src/pages/pricing.astro); in React, the `scroll-region` utility (`policy.tsx`) | a table that scrolls the page sideways  |

Content blocks each have one component. [cards.md](cards.md) gives the props for the cards, grids, points, rows, checklists, facts and plan callouts.

## Button

```astro
<!-- Correct -->
<Button href={site.bookingURL}>Book a call</Button>
<TextLink href={sections.pricing.href}>See pricing</TextLink>

<!-- Incorrect: a raw link styled as a button, and a second solid button for a secondary action -->
<a href="/pricing/" class="bg-ink px-4 py-2 text-paper">See pricing</a>
<Button href={sections.pricing.href} variant="paper">See pricing</Button>
```

Use for the main action in a block: book a call, submit, start. Use `TextLink` for everything else, and beside a `Button` for the secondary action.

- `variant`: `ink` (default: every main action, including the closing Book a call on every page).
- `variant="paper"` goes on a `riso` block or a colour panel. Buttons are never red.
- `size`: `md` (default, 44px), `sm` (40px, the header).
- `icon`: any `IconName`, default `arrowRight`.
- With `href` it renders a link (external links open in a new tab); without, a `<button type="button">`.
- Pass `type="submit"` in a form.

## TextLink

A text link with a trailing chevron. `size="md"` (default) beside a `Button` or ending a block; `size="sm"` for section header links, menus and lists of links. `tone="paper"` on ink blocks.

Plain navigation links (footer, legal links) are raw `<a>` with `inline-flex min-h-10 items-center focus-ring link-fade`, no chevron. A link inside a sentence outside prose takes `font-medium text-ink underline decoration-line underline-offset-4 focus-ring link-fade`.

## Page and PageHero

`Page` builds an inner page from its section and its copy, and `PageHero` is the opening block it renders. Hubs keep their copy, links and panel in [src/lib/pages/hubs.ts](../src/lib/pages/hubs.ts); company pages in [src/lib/pages/company.ts](../src/lib/pages/company.ts).

- `Page` takes `section` (a key of `sections` in [src/lib/catalog.ts](../src/lib/catalog.ts)) and `page`.
- `page` is the page's copy (`PageCopy`: `title`, `description`, `hero`), plus its catalog entry on an entry's own page.
- From those it sets the hue (`page.hue`, else the section's), the title and the description.
- It sets the breadcrumbs: the section, then the entry when the page has `name` and `href`.
- It sets the hero and its collage panel (`page.drawing` and `page.photo`).
- The hero's calls to action live in the copy: `hero.primary` (Book a call when left out, `false` for none) and `hero.secondary`.
- Content for under the hero's calls to action, such as a tool's notice, goes in `Page`'s `hero` slot (`<p slot="hero">`).
- `contact`: on by default with the homepage words; pass `{ lead, rest, body }` for the page's own.
- `lead` is required, so a `body` alone fails `bun run check`. `contact` is `false` on /contact/ and the studio pages.
- A page has one closing call to action. `PageHero` on its own (legal pages, the 404) takes the same `Hero` fields; `breadcrumbs` is optional.

## Panel

`Panel` prints every image. Every collage panel sits on [Prints](../src/components/Prints.astro): a pale tint turned -4° and a deep-ink halftone turned 3° behind it, so it has depth. Wrap the panel: `<Prints><Panel variant="collage" … /></Prints>`.

- `variant="riso"` (default): dotted grid, line drawing with halftone faces, off-register second ink, grain. Use for cards and in-page images.
- `variant="collage"`: a duotone `photo` cut-out behind the drawing.
- Use `collage` only for prominent images: page heroes, the homepage hero, the founder portrait.
- `sizes` defaults to the hero column (`PageHero` and the homepage hero). Pass it for a panel anywhere else.
- Pass `priority` when a collage panel is in the first screen.
- `drawing`: one of the 29 drawings in [src/lib/isometric.ts](../src/lib/isometric.ts), all shown on `/studio/graphics/`.
- Pick the drawing that matches the page's content (`launch` for MVPs, `bridge` for London, `tree` for React, `crates` for Rust and so on).
- Avoid a drawing a neighbouring card already uses. A new page with no fitting drawing gets a new drawing.
- In a new drawing, boxes and links laid out level (constant x + y) read best.
- `hue`: leave it off to print in the page's hue. Set it only when the panel stands for another catalog entry.

## Panel slot

The default slot overlays the panel (a metric, a frame), positioned `absolute`. Large text there is `text-white type-heading`.

## Quote

`Quote` takes a `quote` from page data: the words, who said them and an optional `photo`, a square portrait from `src/assets/people/` with a 10% ink outline. The marker sits above the quote.

The homepage uses it for `testimonial` from [src/lib/home.ts](../src/lib/home.ts). Only publish a quote, and a photo, the person has approved.

## Tag

`Tag` is one `<li>`: a `type-label` in `text-muted` inside a square, inset `ring-line` hairline. Put the text in the slot and the tags in a `<ul class="flex flex-wrap gap-2" role="list">`.

`/process/` uses it. There is one style; do not restyle a tag in place.
