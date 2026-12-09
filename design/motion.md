# Motion

Durations, easing, hover and press feedback, the first-screen rise and reduced motion on jxd.dev. Reuse these values and never add new ones.

## How much motion

How much motion is decided in REBRAND.md section 8: the current level, only where it gives feedback or shows a change (the first-screen rise, the header menus, the footer skyline). Reuse the values in this file; do not add new durations or curves.

## Durations

Durations are three `--duration-*` properties in `:root` in [src/styles/global.css](../src/styles/global.css). Use `var(--duration-*)` in CSS and read them with `getComputedStyle` in scripts, as `SiteHeader` does.

- `--duration-fast` 150ms (hover, press, exits; `duration-150` in classes).
- `--duration-enter` 200ms (menus and small pops opening).
- `--duration-arrive` 500ms (the first-screen rise, the skyline).

## Easing

Easing curves are `--ease-*` properties in `:root` in [src/styles/global.css](../src/styles/global.css), each with a comment above it. Never write a `cubic-bezier()` in a component.

- Things that arrive (menus, first-screen content, the skyline) use `var(--ease-out-soft)`.
- Exits are shorter (`--duration-fast`) and may use `ease-in`.

## Hover and press

Hover and press: 150ms `ease-out`.

- Links fade to 70% (`link-fade`, or `group-fade` when the enclosing `.group` link is hovered).
- Icons nudge 2px right (`Chevron`, `Button`).
- Buttons scale to 0.97 on press.

## First-screen rise

First-screen content rises with `.rise` and `style="--i: n"` for its order (`--duration-arrive`, 60ms stagger). Use it only in the first screen.

## Transitions

Name the property: `transition-opacity`, `transition-transform`, `transition-[background-color,scale,opacity]`. Never `transition-all` or `transition: all`; it animates layout and colour by accident.

Animate `opacity` and `transform`. Colour transitions exist only on `Button` backgrounds and the dropdown swatch.

## Reduced motion

Add `motion-reduce:transition-none` to every transform transition. Keyframe animations need a `@media (prefers-reduced-motion: reduce)` block that removes movement; fades of 200ms or less may stay.
