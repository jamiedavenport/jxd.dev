# Icons

How to use, size and add icons on jxd.dev: Lucide first, then icons drawn for JXD to the same weight.

## Using icons

Use `<Icon name="..." />`. Names come from [src/lib/icons.ts](../src/lib/icons.ts); the type rejects anything else.

Icons take `currentColor` and are `aria-hidden`. An icon-only button needs an `aria-label`.

## Sizes

Sizes: 16px (default) in menus, buttons and lists; 14px beside small links; 20px for the header's icon buttons; never above 24px.

A trailing chevron that nudges on hover is `<Chevron />`: 14px, no props. To place or colour it, wrap it, as `Rows` does.

## Raw SVG

The only raw `<svg>` allowed is panel art inside `Panel` and its slot (the `Proof` frame), the `Skyline`, and the keyline grid on `/studio/icons/`.

## Adding an icon

Add an icon in this order: look in Lucide, draw one only when Lucide has nothing that fits, then run the checks.

- Find it in Lucide first. Import it in [src/lib/icons.ts](../src/lib/icons.ts) and add it to `icons` under a short camelCase name.
- Only when Lucide has nothing that fits, draw it in [src/lib/custom-icons.ts](../src/lib/custom-icons.ts), following the rules below.
- Add a drawn icon to `customIconData` and `customIcons`.
- Lucide has no brand icons. GitHub and LinkedIn are drawn there, and GitHub keeps Lucide's retired drawing on whole units.
- Check it on `/studio/icons/` (keyline grid and Visual check), then run `bun run build` and `bun run test:e2e`.
- [tests/icons.spec.ts](../tests/icons.spec.ts) fails when a custom icon's ink is more than 15% outside Lucide's range.

## Drawing rules

A drawn icon follows the rules at the top of [src/lib/custom-icons.ts](../src/lib/custom-icons.ts).

- 24px canvas, paths between 2 and 22.
- Coordinates on `0.75 + 1.5n`.
- At least 2px between elements.
- Only `path`, `line`, `polyline`, `polygon`, `circle`, `ellipse` and `rect`.
- No transforms, 3 decimal places.
