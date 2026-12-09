# Cards and grids

The props and rules for cards, card grids, points, rows, checklists, facts and plan callouts. [components.md](components.md) says which one to use.

## Card grids

`CardGrid`, `EntryGrid`, `PanelCard` and `SwatchLink` show linked entries. `EntryGrid` fills a `CardGrid` from the catalog; use `PanelCard` in a `CardGrid` directly for cards with extra content.

- `CardGrid`: the card grid itself. One column on phones, two from `sm`, `columns` `3` (default) or `4` from `lg`, or `2` throughout.
- Put one `<li class="flex">` per card in the `CardGrid` slot.
- `EntryGrid`: `entries` from the catalog in a `CardGrid`, `columns` `3` (default), `4` or `2`.
- `EntryGrid` also takes `headingLevel` `h3` (default) or `h2`, and the `cta` text (required).
- `PanelCard`: the whole card is the link. `cta` is required. One slot, `meta`, above the title (a tool's stars).
- `SwatchLink`: a link that fades in a riso swatch in its `hue` on hover, with `title`.
- `SwatchLink` has an optional `meta` slot above the title (an icon, stars) and the description in the default slot.
- The header menus and the homepage's other tools use `SwatchLink`.

## Star counts

A GitHub star count prints only from 5 up: `Stars` and the tool showcase read it through `getShownStars` in [src/lib/github.ts](../src/lib/github.ts), so a new tool never shows "0 stars".

Below 5, it keeps an invisible line in its place so titles in a row line up. Sorting tools by stars uses the real count.

## Points and rows

`Cells` and `Rows` lay out titled items with space between them, never rules. Use a numbered or ordered layout only for real sequences, where order matters.

- `Cells`: `columns` `2`, `3` (default) or `4`; `marker` `number`, `dot` or none; `ordered` for steps.
- Points without markers are the default. Use `marker="number"` only for real sequences, where order matters.
- `Rows`: rows separated by space, with no rules. Each item has a `title` and `body`.
- A `Rows` item takes an optional `label` in the indent column (a date, a timing) and an optional `note` in a right-hand column (a step's outcome).
- An optional `href` makes the whole row a link with a chevron.
- Add `ordered` for an ordered list (the same prop as `Cells`), only for real sequences.

## Checklists, facts and plans

`Checklist`, `Facts` and `PlanCallout` hold short items, labelled facts and a recommended plan. Each has the props below.

- `Checklist`: short items after a check in the page's hue, white inside `riso`.
- `Checklist` takes `columns` `1` (default) or `2`, and `size` `md` (default) or `sm` for small text in cards.
- `Facts`: labelled facts in two columns; a fact with `href` links its value. `tone="paper"` inside `riso`.
- `PlanCallout`: a `plan` from [src/lib/plans.ts](../src/lib/plans.ts) with its `note`.
- It prints the name as a label, the price as a headline and the note under it, then Book a call and a See pricing link to the plan on `/pricing/`.
- Page data recommends a plan as `plan: { slug, note }` (`PlanPick`).
- Resolve it with `lookup(plans, …)`, as `services.ts` and `audiences.ts` do.
