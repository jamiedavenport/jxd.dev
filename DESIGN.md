# Design system

The rules for building or editing pages on jxd.dev. A quiet off-white page in Allo, square corners, and colour only inside riso-printed panels and small accents. Every rule here comes from the code; when this file and the code disagree, the code wins and this file needs fixing.

Live references, read from the source at build time:

- `/studio/tokens/` ([src/pages/studio/tokens.astro](src/pages/studio/tokens.astro), [src/lib/design-tokens.ts](src/lib/design-tokens.ts)): every colour and ink, type role, spacing step, breakpoint and surface in use.
- `/studio/components/` ([src/pages/studio/components.astro](src/pages/studio/components.astro)): every component used in five or more files, live in a playground: the component beside controls for its options, with its props and use count.
- `/studio/icons/` ([src/pages/studio/icons.astro](src/pages/studio/icons.astro)): the icon set, its rules and the custom icons.
- `/studio/graphics/` ([src/pages/studio/graphics.astro](src/pages/studio/graphics.astro)): every drawing, ink, print treatment, photo, the skyline and share cards, live.

## Principles

| Rule                                                                                                                           | Why                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Square corners everywhere: buttons, panels, blocks, inputs, code, tags, badges and focus rings.                                | Matches the isometric line art and the engineering register. Rounded buttons were rejected.                                     |
| Red leads. Red is the default hue and the brand.                                                                               | It is the signature colour; other hues identify pages, they do not replace the brand.                                           |
| Colour lives in panels and small accents. The page itself stays paper and ink.                                                 | A quiet page makes the colour panels read as images, not decoration.                                                            |
| Images are riso panels with isometric line drawings, built in code ([src/components/Panel.astro](src/components/Panel.astro)). | They use the palette exactly and cost nothing to make. Photos only appear printed as duotones inside a collage panel.           |
| Allo is the only typeface. No monospace except code (code blocks, install commands, package names).                            | Mono labels were replaced by the `type-label` role.                                                                             |
| Sections are separated by space, not lines. Hairlines only between table rows, FAQ questions and the header and footer edges.  | The site was too dense with borders.                                                                                            |
| No labels that only announce a section (no "01 / Services", no eyebrows). Headings say what the section is.                    | Labels stay only where they carry information: breadcrumbs, dates, prices, plan names, stat labels, step timings, client names. |
| Hover fades links to 70% opacity. Nothing changes colour on hover.                                                             | Decided in REBRAND.md section 8. The exceptions are the dropdown swatch and `Button`, whose fill lightens.                      |

## Colour

Use the theme tokens in [src/styles/global.css](src/styles/global.css) as Tailwind utilities (`text-ink`, `bg-paper`, `border-line`, `bg-hue`) or as CSS variables in a `<style>` block (`var(--color-ink)`, `var(--hue)`). Opacity modifiers on a token use the alpha steps below (`bg-ink/85`, `bg-ink/3`, `placeholder:text-muted/70`). Never write a hex, `rgb()` or `oklch()` value in a component, and never add a colour to `@theme` without a decision in REBRAND.md. Where a colour must be a plain value (the `theme-color` meta tag in `Layout`, the Open Graph cards), convert the token with `tokenHex` from [src/lib/colour.ts](src/lib/colour.ts); never copy its hex. In a `<style>` block, a token with opacity is `color-mix(in srgb, var(--color-white) 16%, transparent)` or `--alpha(var(--color-ink) / 3%)`.

Alpha steps. These six are the only opacities, as a colour modifier, an `opacity-*` utility or a percentage in CSS:

| Step | Use for                                                                                  |
| ---- | ---------------------------------------------------------------------------------------- |
| 3    | A tint behind a block: `riso-light`, inline code, the studio example frame (`bg-ink/3`). |
| 10   | Hairlines: the `line` token, ink at 10% on paper and white at 10% inside `riso`.         |
| 16   | Dot grids on `riso` and `riso-light`, text selection, the code scrollbar.                |
| 30   | A dimmed backdrop (`backdrop:bg-ink/30`), a field's hover ring, an underline on ink.     |
| 70   | Secondary text and labels on ink (`text-muted` inside `riso`), placeholders, the fade.   |
| 85   | A `Button`'s hover fill, code text on ink.                                               |

The panel art, grain, dropdown swatch and skyline keep their tuned print settings (REBRAND.md section 8); they are marked `off-scale:` in the source.

| Token       | Use for                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `paper`     | The page (set on `html`; do not set it again). Text on ink blocks (`riso` sets it). Text on `bg-ink` controls: `text-paper`. |
| `ink`       | Default text. `Button` ink fill. The `riso` block. Focus outlines.                                                           |
| `muted`     | Secondary text, body copy under headings and labels. Never part of a heading. Inside `riso` it is paper at 70%.              |
| `line`      | Hairlines (`divide-line`, `border-line`): table rows, FAQ questions, tag rings (`Tag`). Inside `riso` it is white at 10%.    |
| `brand`     | Text selection and the red hue. Not for text: use `brand-ink`.                                                               |
| `brand-ink` | Form errors. Nothing else. Buttons are never red.                                                                            |
| `star`      | The solid star beside a GitHub star count (`Stars`). Nothing else.                                                           |
| `hue`       | Small accents in the page's hue: bullets, step markers, checks, badges (`bg-hue`, `text-hue`).                               |
| `white`     | Line art and labels on colour panels, text on `bg-hue` badges, form fields and code blocks (`bg-white`).                     |

Which text colour:

```
Is it on a riso (ink) block?
 ├── Yes → nothing to add: riso sets paper text. Body and labels text-muted (paper at 70%), rules
 │         border-line (white at 10%), checks on-ink:text-white. Never text-paper/70 by hand
 └── No
      Is it on a colour panel?
       ├── Yes → text-white. On pink, only at 24px or larger (white on pink is 3.4:1)
       └── No
            Is it an error?            → text-brand-ink
            Is it a heading or a title? → text-ink (inherited), the whole heading
            Is it a small accent mark?  → text-hue / bg-hue
            Otherwise                   → text-muted for body and labels, ink for links and titles
```

Which block background:

```
Ink block (featured plan, booking card, code example)        → riso (it sets paper text)
Tinted block (aside, team note, table of contents, install command) → riso-light
An image                                                      → <Panel>
Form field or code block                                      → bg-white
Anything else                                                 → no background (the page)
```

`riso` and `riso-light` set their own background colour, dot grid and grain. `riso` also sets paper text and remaps `muted` and `line` inside it, so the same `text-muted` and `border-line` classes work on paper and on ink; `ink` is not remapped. For anything else that changes on ink, use the `on-ink:` variant (`on-ink:text-white`, as `Checklist` does). Never build a block from `bg-ink` or a tint by hand: blocks drift apart.

## Hues

Five riso inks: `red`, `blue`, `green`, `pink`, `purple` ([src/lib/hues.ts](src/lib/hues.ts)). Each sets `--hue` (panels and accents), `--hue-pale` (dropdown swatch, skyline sides) and `--hue-deep` (duotone photo shadows) under `[data-hue]`. There are exactly five. Adding one means changing both `hues.ts` and `global.css` (the build fails if they disagree), and needs a decision in REBRAND.md first.

A page's hue is `Layout`'s `hue` prop, which sets `data-hue` on `<body>`. `Page` has no `hue` prop: it passes `page.hue ?? sections[section].hue` to `Layout`. Its panels, accents, footer skyline and Open Graph card all print in it.

```
Is it the homepage, a legal page or the 404?
 └── Yes → Layout with no hue prop (red)
Is it a catalog entry's own page (a service, location, technology or tool)?
 └── Yes → Page, with the entry merged into page: it prints in page.hue
Is it a section page (a hub, /pricing/, /process/, /contact/)?
 └── Yes → Page, with no hue in page: it prints in sections.<section>.hue
```

A panel picks its hue:

```
Does the panel stand for another catalog entry (a card linking to it)?
 ├── Yes → <Panel hue={entry.hue}> (EntryGrid and PanelCard do this for you)
 └── No  → leave hue off; it inherits the page's hue
```

New catalog entries take the next hue in menu order (red, blue, green, pink, purple, then red again), as in [src/lib/catalog.ts](src/lib/catalog.ts). Keep small white labels (metric captions, `bg-hue` badges) off pink.

## Type

Every piece of text takes a type role, and only a role: templates never write a bare `text-*` size, `leading-*` or `tracking-*` (`bun run tokens` fails on them). The roles live in [src/styles/global.css](src/styles/global.css), and `/studio/tokens/` shows each one with a real line of copy and its use count. The scale they draw from has 10 sizes: 12, 14, 16, 18, 24, 30, 36, 40, 48 and 64px.

| Role              | Size                   | Use for                                                                                                 | Example                                                 |
| ----------------- | ---------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `type-display`    | 36px, 48px md, 64px xl | The homepage title only, one sentence per line.                                                         | [home/Hero.astro](src/components/home/Hero.astro)       |
| `type-title`      | 30px, 40px md, 48px xl | Page titles (h1).                                                                                       | [PageHero.astro](src/components/PageHero.astro)         |
| `type-headline`   | 36px, 48px sm          | The closing call to action; big numbers (plan prices, stat panels), with `tabular-nums`.                | [home/Contact.astro](src/components/home/Contact.astro) |
| `type-section`    | 30px, 36px sm          | Section titles (h2), quotes and block titles.                                                           | [Section.astro](src/components/Section.astro)           |
| `type-subheading` | 24px                   | Titles inside a section (h3), names and stats.                                                          | [home/About.astro](src/components/home/About.astro)     |
| `type-item`       | 18px, weight 500       | Card, cell, step, row and question titles; phone menu links.                                            | [PanelCard.astro](src/components/PanelCard.astro)       |
| `type-lede`       | 18px, leading 1.6      | The paragraph under a page title.                                                                       | `PageHero`                                              |
| `type-body`       | 16px, leading 1.6      | Paragraphs, answers and descriptions.                                                                   | everywhere                                              |
| `type-small`      | 14px, leading 1.4      | Buttons, menus, captions, tables, form labels and notes. Add `font-medium` for a small action or label. | [Button.astro](src/components/Button.astro)             |
| `type-code`       | 14px mono, leading 1.7 | Commands and code examples.                                                                             | [ToolShowcase.astro](src/components/ToolShowcase.astro) |
| `type-label`      | 12px                   | Weight 500, uppercase, tracked 0.06em: breadcrumbs, tabs, menu and footer headings, table headers.      | `Breadcrumbs`                                           |

The heading roles (display to subheading) share `type-heading`: weight 500, tracking and leading that tighten as the size grows, balanced wrapping. `Prose` applies it to its headings; templates use a sized role. `type-display` and `type-title` grow at `md` and `xl`; `type-headline` and `type-section` grow at `sm`.

The only modifiers a role takes are `font-medium` (on `type-small` and `type-body`), `tabular-nums` and a colour. Templates use only weights 400 and 500. `strong`, `b` and every bold style in prose are 500. No italics, no `font-semibold`, no `font-bold`. Text is never smaller than 12px. Inline code in prose is 0.875em.

`src/styles/prose.css` is applied by `Prose` only. `src/styles/design.css` (`ds-h2`, `ds-h3`, `ds-lede`, `ds-meta`) is for the `/studio/` pages only.

Headings are one colour, ink, all the way through. Copy still comes as `lead` and `rest` props (`Section`, `PageHero`, `Faq`, `Process`, `Proof`); never add a `text-muted` span to part of a heading. Page titles (`PageHero` and the homepage `Hero`) print `lead` and `rest` one per line, and each is a short sentence of 24 characters or fewer, so a title sits on exactly two lines beside its panel on screens 375px and wider. Section headings run `lead` and `rest` together as one sentence. Numbers that line up (dates, prices, stats, ordinals) take `tabular-nums`.

## Layout and spacing

Spacing comes from Tailwind's 4px scale, narrowed to 12 steps. Use only these, in padding, margin, gap and position utilities:

| Step | px  | Use for                                                                                              |
| ---- | --- | ---------------------------------------------------------------------------------------------------- |
| 0.5  | 2   | Optical nudges only: an icon on a 14px line (`mt-0.5`), the hover nudge.                             |
| 1    | 4   | Icon to text in links (`gap-1`), list item spacing.                                                  |
| 2    | 8   | Icon to text, title to summary (`mt-2`), tags (`gap-2`), row gaps on phones.                         |
| 3    | 12  | Label to content (`mt-3`), marker or check to text (`gap-3`).                                        |
| 4    | 16  | Marker to title (`mt-4`), compact rows (`py-4`), paragraphs (`space-y-4`), inputs' padding.          |
| 6    | 24  | Panel to card text (`pt-6`), content rows (`py-6`), panel insets (`top-6 left-6`), page gutter.      |
| 8    | 32  | Grid gutters (`gap-x-8`), block padding on phones (`p-8`), hero rhythm (`mt-8`).                     |
| 10   | 40  | Point grid rows (`gap-y-10`), the indent column gap (`md:gap-x-10`), the page gutter from `sm`.      |
| 12   | 48  | Card grid rows (`gap-y-12`), splits (`gap-12`), section heading to content, block padding from `sm`. |
| 16   | 64  | Splits from `lg` (`lg:gap-16`), section heading to content from `sm`, a block's padding from `lg`.   |
| 24   | 96  | Page hero bottom.                                                                                    |
| 32   | 128 | Page hero bottom from `sm`.                                                                          |

- `Layout` sets the column: `max-w-7xl` (1280px) with `px-6 sm:px-10` gutters. Never add another container or gutter inside a page.
- Every section uses `section-y` (48px padding, 64px from `sm`, so 96px and 128px between sections). `Section`, `Quote` and `Contact` already apply it.
- Page tops: `pt-12 sm:pt-16` on every hero and page header.
- Section heading to content is `mb-12 sm:mb-16`, set by `Section`.
- Grids: the column gutter is always `gap-x-8`. Card grids add `gap-y-12`; point grids (`Cells`, steps, outcomes) add `gap-y-10`. Two-part splits: `gap-12 lg:gap-16` with `lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`. Equal halves are `grid-cols-2`.
- Blocks (`riso`, `riso-light`): `p-8 sm:p-12`; blocks across the full column add `lg:p-16`.
- Rows are separated by space, not rules. `Rows` is `grid gap-y-4` with `py-4` rows; `Facts` and `Checklist` are tighter, `grid gap-y-4` with no row padding (`gap-y-3` for `Checklist size="sm"`). Tables and FAQ questions keep hairlines (`border-line`, `divide-line`). Row grids indent with a `10rem` first column and `gap-x-10` from `md` (`md:grid-cols-[10rem_...]`), so ordinals, dates and quote markers line up down the page. Row title columns are `16rem`; label columns on phones `8rem`.
- Measures, the only max widths: `max-w-md` (short copy in blocks and cards), `max-w-xl` (ledes), `max-w-prose` (body copy, 65ch, as `Prose` uses), `max-w-3xl` (headings and quotes) and the `max-w-7xl` container.
- Panels: `aspect-panel` (4:3) by default, `aspect-stat` (5:4) for stats, `aspect-portrait` (4:5) for a portrait.
- Markers: `size-2` squares for bullets and steps, `size-3` for the quote marker.
- Heading levels: one `h1` per page (`PageHero` or the layout). Sections are `h2`. Cards under a section are `h3`; cards straight under the page title take `headingLevel="h2"`.

## Motion

- Durations are three `--duration-*` properties in `:root` in [src/styles/global.css](src/styles/global.css): `--duration-fast` 150ms (hover, press, exits; `duration-150` in classes), `--duration-enter` 200ms (menus and small pops opening) and `--duration-arrive` 500ms (the first-screen rise, the skyline). Use `var(--duration-*)` in CSS and read them with `getComputedStyle` in scripts, as `SiteHeader` does.
- Hover and press: 150ms `ease-out`. Links fade to 70% (`link-fade`, or `group-fade` when the enclosing `.group` link is hovered). Icons nudge 2px right (`Chevron`, `Button`). Buttons scale to 0.97 on press.
- Things that arrive (menus, first-screen content, the skyline) use `var(--ease-out-soft)`. Exits are shorter (`--duration-fast`) and may use `ease-in`.
- Easing curves are `--ease-*` properties in `:root` in [src/styles/global.css](src/styles/global.css), each with a comment above it. Never write a `cubic-bezier()` in a component.
- First-screen content rises with `.rise` and `style="--i: n"` for its order (`--duration-arrive`, 60ms stagger). Use it only in the first screen.
- Name the property: `transition-opacity`, `transition-transform`, `transition-[background-color,scale,opacity]`. Never `transition-all` or `transition: all`; it animates layout and colour by accident.
- Animate `opacity` and `transform`. Colour transitions exist only on `Button` backgrounds and the dropdown swatch.
- Reduced motion: add `motion-reduce:transition-none` to every transform transition. Keyframe animations need a `@media (prefers-reduced-motion: reduce)` block that removes movement; fades of 200ms or less may stay.
- How much motion is decided in REBRAND.md section 8: the current level, only where it gives feedback or shows a change (the first-screen rise, the header menus, the footer skyline). Reuse the values above; do not add new durations or curves.

## Focus, hover and touch

- Every link and control takes `focus-ring` (2px ink outline, 2px out). Rows and full-width items add `focus-visible:-outline-offset-2`; whole-card links add `focus-visible:outline-offset-4`; on ink blocks add `focus-visible:outline-white` (or `TextLink tone="paper"`, `Facts tone="paper"`).
- Never remove an outline without replacing it.
- Tap targets are at least 40px tall (`min-h-10`), 44px (`min-h-11`) for primary-size links and icon buttons (`size-11`).
- Hover-only effects sit behind `(hover: hover)`; Tailwind's `hover:` already does this.
- Stacking: the header is `z-30`, the skip link `z-50`. No other z-index. For local layering, use `isolation: isolate` as `.menu-surface` and `.panel-photo` do.

## Components

Every component documents itself with an opening comment and a `type Props`; read the file before using it. Variants listed here are the whole set: a variant not in the `Props` union does not exist, and adding one is a design decision, not a fix.

### Which component

| Need                                              | Use                                                                                                                                                                            | Not                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| Page skeleton, inner page                         | [layouts/Page.astro](src/layouts/Page.astro) with `section` and `page`                                                                                                         | `Layout` plus a hand-built hero                            |
| Page skeleton, homepage or studio page            | [layouts/Layout.astro](src/layouts/Layout.astro)                                                                                                                               |                                                            |
| Page outside the site map (the 404)               | `Layout` with [PageHero.astro](src/components/PageHero.astro) and no `breadcrumbs`                                                                                             | a hand-built `h1`                                          |
| Legal page                                        | [Legal](src/layouts/Legal.astro)                                                                                                                                               | `Page` with `Prose` inside                                 |
| A section with a heading                          | [Section.astro](src/components/Section.astro) (`titleId`, `lead`, `rest`, optional `link`)                                                                                     | `<section>` with a hand-built `h2`                         |
| Main action                                       | [Button.astro](src/components/Button.astro)                                                                                                                                    | an `<a>` styled as a button                                |
| Secondary action, "see all"                       | [TextLink.astro](src/components/TextLink.astro)                                                                                                                                | a second `Button`                                          |
| An image                                          | [Panel.astro](src/components/Panel.astro)                                                                                                                                      | `<img>`, a stock illustration                              |
| Cards for catalog entries                         | [EntryGrid.astro](src/components/EntryGrid.astro)                                                                                                                              | a hand-built grid of `PanelCard`                           |
| Cards with extra content (a tool's stars)         | [PanelCard.astro](src/components/PanelCard.astro) with its `meta` slot, in a [CardGrid.astro](src/components/CardGrid.astro)                                                   | a new card component, a hand-built grid                    |
| A menu item or small linked tile with a hue       | [SwatchLink.astro](src/components/SwatchLink.astro)                                                                                                                            | a hand-styled `menu-surface` link                          |
| Short titled points (values, reasons, steps)      | [company/Cells.astro](src/components/company/Cells.astro)                                                                                                                      | `Rows`                                                     |
| Included items, a timeline, steps in a row layout | [Rows.astro](src/components/Rows.astro)                                                                                                                                        | `Cells`, rows with rules                                   |
| A list of short items with checks                 | [Checklist.astro](src/components/Checklist.astro)                                                                                                                              | a hand-built `<ul>` of icons                               |
| Labelled facts (based in, email, stack)           | [Facts.astro](src/components/Facts.astro)                                                                                                                                      | a hand-built `<dl>`                                        |
| The plan a page recommends, with its price        | [PlanCallout.astro](src/components/PlanCallout.astro)                                                                                                                          | a hand-built price block                                   |
| Questions                                         | [home/Faq.astro](src/components/home/Faq.astro) with `lead`, `rest`, `items`                                                                                                   | a hand-built `<details>` list                              |
| Steps with timings                                | [home/Process.astro](src/components/home/Process.astro) with `steps` and `aside`                                                                                               |                                                            |
| Headline numbers                                  | [home/Proof.astro](src/components/home/Proof.astro) with `items`                                                                                                               |                                                            |
| A client quote                                    | [Quote.astro](src/components/Quote.astro)                                                                                                                                      | a hand-built `<figure>`                                    |
| Tags (a list of tools)                            | [Tag.astro](src/components/Tag.astro) items in a `<ul class="flex flex-wrap gap-2" role="list">`                                                                               | a hand-styled ring label                                   |
| Long-form prose (legal pages, policies)           | [Prose.astro](src/components/Prose.astro)                                                                                                                                      | Tailwind `prose` classes by hand                           |
| A table outside prose                             | `<table>` inside [ScrollRegion.astro](src/components/ScrollRegion.astro), as on [pricing.astro](src/pages/pricing.astro); in React, the `scroll-region` utility (`policy.tsx`) | a table that scrolls the page sideways                     |
| An icon                                           | [Icon.astro](src/components/Icon.astro)                                                                                                                                        | a raw `<svg>`, an emoji, a text glyph                      |
| Breadcrumbs                                       | `Page` renders them from `section` and the page's entry; use [Breadcrumbs.astro](src/components/Breadcrumbs.astro) directly only in a layout or page header                    | a hand-built trail                                         |
| Closing call to action                            | `Page` adds [home/Contact.astro](src/components/home/Contact.astro); pass `contact={{ lead, rest, body }}` for a page's own words                                              | adding `Contact` inside a `Page`, a second hand-built band |
| Form fields                                       | Copy the `label`, `box` and `error` classes in [src/pages/contact.astro](src/pages/contact.astro). There is no field component.                                                | new field styles                                           |

`SiteHeader`, `SiteFooter`, `Skyline` and `Logo` are rendered by `Layout`. Never place them in a page.

### Button

Use for the main action in a block: book a call, submit, start. Use `TextLink` for everything else, and beside a `Button` for the secondary action.

- `variant`: `ink` (default: every main action, including the closing Book a call on every page), `paper` (on a `riso` block or a colour panel). Buttons are never red.
- `size`: `md` (default, 44px), `sm` (40px, the header).
- `icon`: any `IconName`, default `arrowRight`.
- With `href` it renders a link (external links open in a new tab); without, a `<button type="button">`. Pass `type="submit"` in forms.

```astro
<!-- Correct -->
<Button href={site.bookingURL}>Book a call</Button>
<TextLink href={sections.pricing.href}>See pricing</TextLink>

<!-- Incorrect: a raw link styled as a button, and a second solid button for a secondary action -->
<a href="/pricing/" class="bg-ink px-4 py-2 text-paper">See pricing</a>
<Button href={sections.pricing.href} variant="paper">See pricing</Button>
```

### TextLink

A text link with a trailing chevron. `size="md"` (default) beside a `Button` or ending a block; `size="sm"` for section header links, menus and lists of links. `tone="paper"` on ink blocks.

Plain navigation links (footer, table of contents, legal links) are raw `<a>` with `inline-flex min-h-10 items-center focus-ring link-fade`, no chevron. A link inside a sentence outside prose takes `font-medium text-ink underline decoration-line underline-offset-4 focus-ring link-fade`.

### Page and PageHero

- `Page` takes `section` (a key of `sections` in [src/lib/catalog.ts](src/lib/catalog.ts)) and `page`: the page's copy (`PageCopy`: `title`, `description`, `hero`), plus its catalog entry on an entry's own page. From those it sets the hue (`page.hue`, else the section's), the breadcrumbs (the section, then the entry when the page has `name` and `href`), the title, the description, the hero and its collage panel (`page.drawing` and `page.photo`). Hubs keep their copy, links and panel in [src/lib/pages/hubs.ts](src/lib/pages/hubs.ts); company pages in [src/lib/pages/company.ts](src/lib/pages/company.ts).
- The hero's calls to action live in the copy: `hero.primary` (Book a call when left out, `false` for none) and `hero.secondary`.
- Content for under the hero's calls to action, such as a tool's notice, goes in `Page`'s `hero` slot (`<p slot="hero">`).
- `contact`: on by default with the homepage words; pass `{ lead, rest, body }` for the page's own (`lead` is required, so a `body` alone fails `bun run check`); `false` on /contact/ and its thanks page. A page has one closing call to action.
- `PageHero` on its own (legal pages, the 404) takes the same `Hero` fields; `breadcrumbs` is optional.

### Panel

- `variant="riso"` (default): dotted grid, line drawing with halftone faces, off-register second ink, grain. Use for cards and in-page images.
- `variant="collage"`: a duotone `photo` cut-out behind the drawing. Use only for prominent images: page heroes, the homepage hero, the founder portrait. Every collage panel sits on [Prints](src/components/Prints.astro): a pale tint turned -4° and a deep-ink halftone turned 3° behind it, so it has depth. Wrap the panel: `<Prints><Panel variant="collage" … /></Prints>`. `sizes` defaults to the hero column (`PageHero` and the homepage hero); pass it for a panel anywhere else, and `priority` when it is in the first screen.
- `drawing`: one of the 29 drawings in [src/lib/isometric.ts](src/lib/isometric.ts), all shown on `/studio/graphics/`. Pick the one that matches the page's content (`launch` for MVPs, `bridge` for London, `tree` for React, `crates` for Rust and so on), and avoid one a neighbouring card already uses. A new page with no fitting drawing gets a new drawing: boxes and links laid out level (constant x + y) read best.
- `hue`: leave it off to print in the page's hue. Set it only when the panel stands for another catalog entry.
- The default slot overlays the panel (a metric, a frame), positioned `absolute`. Large text there is `text-white type-heading`.

### Cards and grids

- `CardGrid`: the card grid itself. One column on phones, two from `sm`, `columns` `3` (default) or `4` from `lg`, or `2` throughout. Put one `<li class="flex">` per card in the slot.
- `EntryGrid`: `entries` from the catalog in a `CardGrid`, `columns` `3` (default) or `2`, `headingLevel` `h3` (default) or `h2`, and the `cta` text (required).
- `PanelCard`: the whole card is the link. `cta` is required. One slot, `meta`, above the title (a tool's stars).
- `SwatchLink`: a link that fades in a riso swatch in its `hue` on hover, with `title`, an optional `meta` slot above it (an icon, stars) and the description in the default slot. The header menus and the homepage's other tools use it.
- A GitHub star count prints only from 5 up: `Stars` and the tool showcase read it through `getShownStars` in [src/lib/github.ts](src/lib/github.ts), so a new tool never shows "0 stars"; it keeps an invisible line in its place so titles in a row line up. Sorting tools by stars uses the real count.
- `Cells`: `columns` `2`, `3` (default) or `4`; `marker` `number`, `dot` or none; `ordered` for steps. Points without markers are the default. Use `marker="number"` only for real sequences, where order matters.
- `Rows`: rows separated by space, with no rules. Each item has a `title` and `body`, an optional `label` in the indent column (a date, a timing), an optional `note` in a right-hand column (a step's outcome) and an optional `href`, which makes the whole row a link with a chevron. Add `ordered` for an ordered list (the same prop as `Cells`), only for real sequences.
- `Checklist`: short items after a check in the page's hue, white inside `riso`. `columns` `1` (default) or `2`; `size` `md` (default) or `sm` for small text in cards.
- `Facts`: labelled facts in two columns; a fact with `href` links its value. `tone="paper"` inside `riso`.
- `PlanCallout`: a `plan` from [src/lib/plans.ts](src/lib/plans.ts) with its `note` (name as a label, price as a headline, the note under it), then Book a call and a See pricing link to the plan on `/pricing/`. Page data recommends a plan as `plan: { slug, note }` (`PlanPick`) and resolves it with `lookup(plans, …)`, as `services.ts` and `audiences.ts` do.

### Quote

`Quote` takes a `quote` from page data: the words, who said them and an optional `photo`, a square portrait from `src/assets/people/` with a 10% ink outline. The marker sits above the quote. The homepage uses it for `testimonial` from [src/lib/home.ts](src/lib/home.ts). Only publish a quote, and a photo, the person has approved.

### Tag

`Tag` is one `<li>`: a `type-label` in `text-muted` inside a square, inset `ring-line` hairline. Put the text in the slot and the tags in a `<ul class="flex flex-wrap gap-2" role="list">`. `/process/` uses it. There is one style; do not restyle a tag in place.

## Copy

The voice and the banned words are decided in REBRAND.md section 4. Write as "we", in short, plain sentences with a bold, direct tone.

- Never use AI hype words ("revolutionary", "cutting-edge", "leverage", "10x"), agency cliches ("passionate", "end-to-end", "world-class") or discount words ("cheap", "affordable", "budget"). The full list is in [scripts/check-copy.ts](scripts/check-copy.ts); technical terms such as "performance budgets" are allowed.
- The main call to action is always "Book a call" to `site.bookingURL`. A link to the process page reads "See how we work": use `processLink` from [src/lib/catalog.ts](src/lib/catalog.ts).
- Page titles: two sentences, one per line, each 24 characters or fewer and ending in a full stop, question mark or exclamation mark. Section headings: `lead` and `rest`, read as one sentence.
- Numbers: "10+ years", teams of "1 to 200,000" people ("1 to 200k" only on the homepage proof panel), prices as "£20,000" in copy and "£20k" in form options, "30-minute call".
- Ranges are "X to Y" ("6 to 10 weeks", "£20k to £50k"). No em or en dashes anywhere, including ranges.
- The start promise is "onboarded within 24 hours of agreement", with the first change in production within hours.
- Name places as "London and Leeds, working worldwide" (`site.location`).
- Straight apostrophes and quotes in copy (`it's`, not `it’s`).
- Meta descriptions are 120 to 160 characters and unique to the page.

## Icons

- Use `<Icon name="..." />`. Names come from [src/lib/icons.ts](src/lib/icons.ts); the type rejects anything else.
- Sizes: 16px (default) in menus, buttons and lists; 14px beside small links; 20px for the header's icon buttons; never above 24px.
- A trailing chevron that nudges on hover is `<Chevron />`: 14px, no props. To place or colour it, wrap it, as `Rows` does.
- Icons take `currentColor` and are `aria-hidden`. An icon-only button needs an `aria-label`.
- The only raw `<svg>` allowed is panel art inside `Panel` and its slot (the `Proof` frame), and the `Skyline`.

## Adding things

### A page in a section

1. Add an entry to the section's list in [src/lib/catalog.ts](src/lib/catalog.ts): `slug`, `name`, `summary`, `drawing`, `hue` (next in menu order), `icon` for sections with a header menu (services, audiences, locations require it), and `photo` for the hero collage.
2. Add the page's copy to `details` in `src/lib/pages/<section>.ts`, keyed by the slug. Each detail type extends `PageCopy` ([src/lib/content-types.ts](src/lib/content-types.ts)), and the `Record<Slug, Detail>` type makes `bun run check` fail until it exists. The export merges entry and details (`{ ...entry, ...details[entry.slug] }`) and adds what every page in the section shares, such as the hero's secondary link.
3. The section's `[slug].astro` route builds one page per entry with `getStaticPaths = () => pathsFor(<section>Pages)` and renders `<Page section="<section>" page={page}>`. `Page` derives the hue, breadcrumbs, title, description, hero and panel.
4. Link to other pages with `lookup(list, slug)`, `pick(list, slugs)`, `except(list, slug)` (every entry but this one) and `sections.<key>.href`, never a typed URL string. A wrong slug fails the build.
5. Menus, the footer, hub grids and the sitemap update themselves. Add structured data with a helper from [src/lib/schema.ts](src/lib/schema.ts) through `Page`'s `schema` prop.
6. The Open Graph card is automatic: the og-images integration draws it after `bun run build` from the title, `<body data-hue>` and the first panel's drawing. It does not exist in `bun run dev`.

### A component

1. Put it in `src/components/` (or a folder for one area: `home/`, `company/`).
2. Start the frontmatter with a `//` comment: what it is, when to use it, what each variant is for. `/studio/components/` prints this comment as the description.
3. Declare `type Props = { ... };` with closed unions for variants and a JSDoc comment on any prop that needs one. The page prints it as the props list.
4. Once a component is used in five or more files, add it to `documented` in [src/pages/studio/components.astro](src/pages/studio/components.astro) with a `<ComponentDoc>` and a `<Playground>`: its options as controls (see [src/lib/playground.ts](src/lib/playground.ts)), one prerendered example per combination of the `case` controls. The build fails while one is missing.
5. Build it only from the tokens, roles and utilities above.

### An icon

1. Find it in Lucide first. Import it in [src/lib/icons.ts](src/lib/icons.ts) and add it to `icons` under a short camelCase name.
2. Only when Lucide has nothing that fits, draw it in [src/lib/custom-icons.ts](src/lib/custom-icons.ts), following the rules at the top of that file: 24px canvas, paths between 2 and 22, coordinates on `0.75 + 1.5n`, at least 2px between elements, only `path`, `line`, `polyline`, `polygon`, `circle`, `ellipse` and `rect`, no transforms, 3 decimal places. Add it to `customIconData` and `customIcons`.
3. Check it on `/studio/icons/` (keyline grid and Visual check), then run `bun run build` and `bun run test:e2e`. [tests/icons.spec.ts](tests/icons.spec.ts) fails when a custom icon's ink is more than 15% outside Lucide's range.

### A photo

1. Drop the original (JPEG or PNG, at least 1600px wide) into `src/assets/photos/`.
2. Import it in [src/lib/photos.ts](src/lib/photos.ts) with alt text and its source in a comment. Astro makes the AVIF, WebP and JPEG files.
3. Use it only through `Panel variant="collage" photo={photos.<name>}` or an entry's `photo`. Panels print it as a duotone, so its colours never show.

## Never

- A hex, `rgb()` or `oklch()` value in a component or page. Use a token.
- A sixth hue, or a hue set with `style` instead of `data-hue` / the `hue` prop.
- An `<a>` or `<button>` styled as a solid button. Use `Button`.
- A raw `<svg>` icon, an emoji or a text arrow. Use `Icon` or `Chevron`.
- `transition-all`, `transition: all`, or an animation without a reduced-motion fallback.
- A z-index other than the header's `z-30` and the skip link's `z-50`.
- Rounded corners anywhere, including tags, badges and focus rings.
- The same items listed twice on one page, such as the services as cards and again as a list. Each page shows a set once.
- Lists of rows separated by hairline rules (facts, timelines, included items). Separate rows with space instead; keep rules only for tables, the FAQ and the header and footer edges.
- Code that scrolls sideways or prints without highlighting. Code on an ink panel uses `<Code wrap>` with the GitHub Dark theme on a transparent background (`ToolShowcase`); there are no code blocks in prose.
- Monospace outside code, or italics and weights other than 400 and 500 outside prose.
- A border between sections, or a vertical line.
- A section number, eyebrow or caption that repeats the heading.
- A colour change on hover.
- A value off the scale: an arbitrary value (`text-[22px]`, `mt-[37px]`, `bg-ink/[0.03]`, `aspect-[4/3]`), a `text-*` size above `lg`, a spacing step, alpha step, max width or duration not listed here. `bun run tokens` fails on them. Arbitrary values are allowed only for grid templates (`grid-cols-[10rem_minmax(0,1fr)]`) and named transition properties. A deliberate exception, such as a tuned print setting, needs an `off-scale:` comment saying why on its line or the line above.
- Copy with em or en dashes. `bun run copy` fails on them.

## Checks

Run these before finishing. `bun run links` and `bun run test:e2e` read the build, so build first.

```sh
bun run lint
bun run format
bun run tokens
bun run check
bun run build
bun run links
bun run copy
bun run test:e2e
```

`bun run copy` reads the build's visible text and fails on em and en dashes, banned words, retired claims, Cal.com links other than the booking link, any reference to jamiedavenport.me, and meta descriptions outside 120 to 160 characters or shared by two pages.

The browser tests cover the header menus (mouse, touch, keyboard, reduced motion), the phone menu, horizontal scroll at 375px on every page, menu descriptions at exactly two lines, page titles at two short sentences on two lines, the skip link, the contact page (a call and an email, no form), tool pages (no star count under 5, code, the copy button), the 404 status and `_redirects`, and the custom icon weights. Install the browser once with `bunx playwright install chromium`.
