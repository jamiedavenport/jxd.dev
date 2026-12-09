# Type

The type roles every piece of text takes, the modifiers they allow, and how headings and page titles are written.

## Roles only

Every piece of text takes a type role, and only a role: templates never write a bare `text-*` size, `leading-*` or `tracking-*` (`bun run tokens` fails on them).

The roles live in [src/styles/global.css](../src/styles/global.css), and `/studio/tokens/` shows each one with a real line of copy and its use count. The scale they draw from has 10 sizes: 12, 14, 16, 18, 24, 30, 36, 40, 48 and 64px.

## Which role

| Role              | Size                   | Use for                                                                                                 | Example                                                    |
| ----------------- | ---------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `type-display`    | 36px, 48px md, 64px xl | The homepage title only, one sentence per line.                                                         | [home/Hero.astro](../src/components/home/Hero.astro)       |
| `type-title`      | 30px, 40px md, 48px xl | Page titles (h1).                                                                                       | [PageHero.astro](../src/components/PageHero.astro)         |
| `type-headline`   | 36px, 48px sm          | The closing call to action; big numbers (plan prices, stat panels), with `tabular-nums`.                | [home/Contact.astro](../src/components/home/Contact.astro) |
| `type-section`    | 30px, 36px sm          | Section titles (h2), quotes and block titles.                                                           | [Section.astro](../src/components/Section.astro)           |
| `type-subheading` | 24px                   | Titles inside a section (h3), names and stats.                                                          | [home/About.astro](../src/components/home/About.astro)     |
| `type-item`       | 18px, weight 500       | Card, cell, step, row and question titles; phone menu links.                                            | [PanelCard.astro](../src/components/PanelCard.astro)       |
| `type-lede`       | 18px, leading 1.6      | The paragraph under a page title.                                                                       | `PageHero`                                                 |
| `type-body`       | 16px, leading 1.6      | Paragraphs, answers and descriptions.                                                                   | everywhere                                                 |
| `type-small`      | 14px, leading 1.4      | Buttons, menus, captions, tables, form labels and notes. Add `font-medium` for a small action or label. | [Button.astro](../src/components/Button.astro)             |
| `type-code`       | 14px mono, leading 1.7 | Commands and code examples.                                                                             | [ToolShowcase.astro](../src/components/ToolShowcase.astro) |
| `type-label`      | 12px                   | Weight 500, uppercase, tracked 0.06em: breadcrumbs, tabs, menu and footer headings, table headers.      | `Breadcrumbs`                                              |

Each role with its sizes, what it is for and a file that uses it.

`type-display` and `type-title` grow at `md` and `xl`; `type-headline` and `type-section` grow at `sm`.

## Heading roles

The heading roles (display to subheading) share `type-heading`: weight 500, tracking and leading that tighten as the size grows, balanced wrapping. `Prose` applies it to its headings; templates use a sized role.

## Modifiers and weights

The only modifiers a role takes are `font-medium` (on `type-small` and `type-body`), `tabular-nums` and a colour. Templates use only weights 400 and 500.

- `strong`, `b` and every bold style in prose are 500.
- No italics, no `font-semibold`, no `font-bold`.
- Text is never smaller than 12px.
- Inline code in prose is 0.875em.

## Stylesheets

`src/styles/prose.css` is applied by `Prose` only. `src/styles/design.css` (`ds-h2`, `ds-h3`, `ds-lede`, `ds-meta`) is for the `/studio/` pages only.

## Headings and titles

Headings are one colour, ink, all the way through. Copy still comes as `lead` and `rest` props (`Section`, `PageHero`, `Faq`, `Process`, `Proof`); never add a `text-muted` span to part of a heading.

Page titles (`PageHero` and the homepage `Hero`) print `lead` and `rest` one per line, and each is a short sentence of 24 characters or fewer, so a title sits on exactly two lines beside its panel on screens 375px and wider.

- Section headings run `lead` and `rest` together as one sentence.
- Numbers that line up (dates, prices, stats, ordinals) take `tabular-nums`.
