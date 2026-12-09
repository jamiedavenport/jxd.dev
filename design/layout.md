# Layout and spacing

The spacing scale, the page column, section rhythm, grids, blocks, rows, measures, panels, markers and heading levels on jxd.dev.

## Spacing scale

| Step | px  | Use for                                                                                              |
| ---- | --- | ---------------------------------------------------------------------------------------------------- |
| 0.5  | 2   | Optical nudges only: an icon on a 14px line (`mt-0.5`), the hover nudge.                             |
| 1    | 4   | Icon to text in links (`gap-1`), list item spacing.                                                  |
| 2    | 8   | Icon to text, title to summary (`mt-2`), tags (`gap-2`), row gaps on phones.                         |
| 3    | 12  | Label to content (`mt-3`), marker or check to text (`gap-3`).                                        |
| 4    | 16  | Marker to title (`mt-4`), compact rows (`py-4`), paragraphs (`space-y-4`).                           |
| 6    | 24  | Panel to card text (`pt-6`), content rows (`py-6`), panel insets (`top-6 left-6`), page gutter.      |
| 8    | 32  | Grid gutters (`gap-x-8`), block padding on phones (`p-8`), hero rhythm (`mt-8`).                     |
| 10   | 40  | Point grid rows (`gap-y-10`), the indent column gap (`md:gap-10`), the page gutter from `sm`.        |
| 12   | 48  | Card grid rows (`gap-y-12`), splits (`gap-12`), section heading to content, block padding from `sm`. |
| 16   | 64  | Splits from `lg` (`lg:gap-16`), section heading to content from `sm`, a block's padding from `lg`.   |
| 24   | 96  | Page hero bottom.                                                                                    |
| 32   | 128 | Page hero bottom from `sm`.                                                                          |

Spacing comes from Tailwind's 4px scale, narrowed to 12 steps. Use only these, in padding, margin, gap and position utilities.

## Column and sections

`Layout` and the section components set the page column and the vertical rhythm, so a page never sets its own.

- `Layout` sets the column: `max-w-7xl` (1280px) with `px-6 sm:px-10` gutters.
- Never add another container or gutter inside a page.
- Every section uses `section-y` (48px padding, 64px from `sm`, so 96px and 128px between sections).
- `Section`, `Quote` and `Contact` already apply `section-y`.
- Page tops: `pt-12 sm:pt-16` on every hero and page header.
- Section heading to content is `mb-12 sm:mb-16`, set by `Section`.

## Grids and blocks

Grids: the column gutter is always `gap-x-8`. Row gaps and split columns depend on the kind of grid.

- Card grids add `gap-y-12`; point grids (`Cells`, steps, outcomes) add `gap-y-10`.
- Two-part splits: `gap-12 lg:gap-16` with `lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`.
- Equal halves are `grid-cols-2`.
- Blocks (`riso`, `riso-light`): `p-8 sm:p-12`; blocks across the full column add `lg:p-16`.

## Rows

Rows are separated by space, not rules. Tables and FAQ questions keep hairlines (`border-line`, `divide-line`).

- `Rows` is `grid gap-y-4` with `py-4` rows.
- `Facts` and `Checklist` are tighter, `grid gap-y-4` with no row padding (`gap-y-3` for `Checklist size="sm"`).
- Row grids indent with a `10rem` first column and `md:gap-10` from `md` (`md:grid-cols-[10rem_...]`).
- The indent makes ordinals, dates and quote markers line up down the page.
- Row title columns are `16rem`; label columns on phones `8rem`.

## Measures, panels and markers

Measures are the only max widths. Panels and markers take the fixed shapes and sizes below.

- Measures: `max-w-md` (short copy in blocks and cards), `max-w-xl` (ledes).
- Measures: `max-w-prose` (body copy, 65ch, as `Prose` uses), `max-w-3xl` (headings and quotes) and the `max-w-7xl` container.
- Panels: `aspect-panel` (4:3) by default, `aspect-stat` (5:4) for stats, `aspect-portrait` (4:5) for a portrait.
- Markers: `size-2` squares for bullets and steps, `size-3` for the quote marker.

## Heading levels

One `h1` per page (`PageHero` or the layout). Sections are `h2`. Cards under a section are `h3`; cards straight under the page title take `headingLevel="h2"`.
