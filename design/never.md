# Never

Everything the design system rules out on jxd.dev, with what to use instead. `bun run tokens` and `bun run copy` fail on some of these.

## Colour, components and stacking

These break the tokens, hues and components the site is built from.

- A hex, `rgb()` or `oklch()` value in a component or page. Use a token.
- A sixth hue, or a hue set with `style` instead of `data-hue` / the `hue` prop.
- An `<a>` or `<button>` styled as a solid button. Use `Button`.
- A raw `<svg>` icon, an emoji or a text arrow. Use `Icon` or `Chevron`.
- `transition-all`, `transition: all`, or an animation without a reduced-motion fallback.
- A z-index other than the header's `z-30` and the skip link's `z-50`.
- Rounded corners anywhere, including tags, badges and focus rings.

## Lines, lists and code

These break the quiet page: space between things, each set shown once, and readable code.

- The same items listed twice on one page, such as the services as cards and again as a list. Each page shows a set once.
- Lists of rows separated by hairline rules (facts, timelines, included items). Separate rows with space instead.
- Keep rules only for tables, the FAQ and the header and footer edges.
- A border between sections, or a vertical line.
- Code that scrolls sideways or prints without highlighting.
- Code on an ink panel uses `<Code wrap>` with the GitHub Dark theme on a transparent background (`ToolShowcase`).
- Code blocks in prose appear only in blog posts, on an ink block through `blog/CodeBlock.astro`.

## Type, hover and copy

These break the type, hover and copy rules.

- Monospace outside code, or italics and weights other than 400 and 500 outside prose.
- A section number, eyebrow or caption that repeats the heading.
- A colour change on hover.
- Copy with em or en dashes. `bun run copy` fails on them.

## Values off the scale

A value off the scale: an arbitrary value (`text-[22px]`, `mt-[37px]`, `bg-ink/[0.03]`, `aspect-[4/3]`), a `text-*` size above `lg`, a spacing step, alpha step, max width or duration not listed in the design files. `bun run tokens` fails on them.

Arbitrary values are allowed only for grid templates (`grid-cols-[10rem_minmax(0,1fr)]`) and named transition properties. A deliberate exception, such as a tuned print setting, needs an `off-scale:` comment saying why on its line or the line above.
