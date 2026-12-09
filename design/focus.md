# Focus, hover and touch

Focus rings, tap targets, hover-only effects and stacking for every link and control on jxd.dev.

## Focus rings

Every link and control takes `focus-ring` (2px ink outline, 2px out). Never remove an outline without replacing it.

- Rows and full-width items add `focus-visible:-outline-offset-2`.
- Whole-card links add `focus-visible:outline-offset-4`.
- On ink blocks add `focus-visible:outline-white` (or `TextLink tone="paper"`, `Facts tone="paper"`).

## Tap targets and hover

Tap targets are at least 40px tall (`min-h-10`), 44px (`min-h-11`) for primary-size links and icon buttons (`size-11`).

Hover-only effects sit behind `(hover: hover)`; Tailwind's `hover:` already does this.

## Stacking

Stacking: the header is `z-30`, the skip link `z-50`. No other z-index. For local layering, use `isolation: isolate` as `.menu-surface` and `.panel-photo` do.
