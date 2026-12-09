# Colour

The colour tokens, the six opacities, which text colour and block background to use, and how riso blocks remap colour on ink.

## Theme tokens

Use the theme tokens in [src/styles/global.css](../src/styles/global.css) as Tailwind utilities (`text-ink`, `bg-paper`, `border-line`, `bg-hue`) or as CSS variables in a `<style>` block (`var(--color-ink)`, `var(--hue)`).

Opacity modifiers on a token use the alpha steps below (`bg-ink/85`, `bg-ink/3`, `backdrop:bg-ink/30`).

- Never write a hex, `rgb()` or `oklch()` value in a component.
- Never add a colour to `@theme` without a decision in REBRAND.md.
- Where a colour must be a plain value (the `theme-color` meta tag in `Layout`, the Open Graph cards), convert the token with `tokenHex`.
- `tokenHex` lives in [src/lib/colour.ts](../src/lib/colour.ts). Never copy its hex.
- In a `<style>` block, a token with opacity is `color-mix(in srgb, var(--color-white) 16%, transparent)` or `--alpha(var(--color-ink) / 3%)`.

## Alpha steps

| Step | Use for                                                                                       |
| ---- | --------------------------------------------------------------------------------------------- |
| 3    | A tint behind a block: `riso-light`, inline code, the studio example frame (`bg-ink/3`).      |
| 10   | Hairlines: the `line` token, ink at 10% on paper and white at 10% inside `riso`.              |
| 16   | Dot grids on `riso` and `riso-light`, text selection.                                         |
| 30   | A dimmed backdrop (`backdrop:bg-ink/30`), an underline on ink.                                |
| 70   | Secondary text and labels on ink (`text-muted` inside `riso`), the fade, a disabled `Button`. |
| 85   | A `Button`'s hover fill.                                                                      |

These six are the only opacities, as a colour modifier, an `opacity-*` utility or a percentage in CSS.

The panel art, grain, dropdown swatch and skyline keep their tuned print settings (REBRAND.md section 8); they are marked `off-scale:` in the source.

## Tokens

| Token       | Use for                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `paper`     | The page (set on `html`; do not set it again). Text on ink blocks (`riso` sets it). Text on `bg-ink` controls: `text-paper`. |
| `ink`       | Default text. `Button` ink fill. The `riso` block. Focus outlines.                                                           |
| `muted`     | Secondary text, body copy under headings and labels. Never part of a heading. Inside `riso` it is paper at 70%.              |
| `line`      | Hairlines (`divide-line`, `border-line`): table rows, FAQ questions, tag rings (`Tag`). Inside `riso` it is white at 10%.    |
| `brand`     | Text selection and the red hue. Not for text: use `brand-ink`.                                                               |
| `brand-ink` | A failed cell in the visual check on `/studio/icons/`. Nothing else. Buttons are never red.                                  |
| `star`      | The solid star beside a GitHub star count (`Stars`). Nothing else.                                                           |
| `hue`       | Small accents in the page's hue: bullets, step markers, checks, badges (`bg-hue`, `text-hue`).                               |
| `white`     | Line art and labels on colour panels, text on `bg-hue` badges.                                                               |

Each token has one job, listed in its row. Use a token only for that job.

## Which text colour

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

Walk this tree to pick the colour of any piece of text.

## Which block background

```
Ink block (featured plan, booking card, code example, process aside) → riso (it sets paper text)
Tinted block (team note, install command)                           → riso-light
An image                                                             → <Panel>
Anything else                                                        → no background (the page)
```

Pick a block's background from this list. A block that matches none of these has no background.

## Riso blocks

`riso` and `riso-light` set their own background colour, dot grid and grain. `riso` also sets paper text and remaps `muted` and `line` inside it, so the same `text-muted` and `border-line` classes work on paper and on ink.

`ink` is not remapped. For anything else that changes on ink, use the `on-ink:` variant (`on-ink:text-white`, as `Checklist` does).

- Never build a block from `bg-ink` or a tint by hand: blocks drift apart.
