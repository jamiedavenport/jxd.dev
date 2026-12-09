# Hues

The five riso inks, how a page picks its hue, and when a panel prints in a hue of its own.

## The five inks

Five riso inks: `red`, `blue`, `green`, `pink`, `purple` ([src/lib/hues.ts](../src/lib/hues.ts)). Each sets `--hue` (panels and accents), `--hue-pale` (dropdown swatch, skyline sides) and `--hue-deep` (duotone photo shadows) under `[data-hue]`.

There are exactly five. Adding one means changing both `hues.ts` and `global.css` (the build fails if they disagree), and needs a decision in REBRAND.md first.

## A page's hue

```
Is it the homepage, a legal page or the 404?
 └── Yes → Layout with no hue prop (red)
Is it a catalog entry's own page (a service, location, technology or tool)?
 └── Yes → Page, with the entry merged into page: it prints in page.hue
Is it a section page (a hub, /pricing/, /process/, /contact/)?
 └── Yes → Page, with no hue in page: it prints in sections.<section>.hue
```

A page's hue is `Layout`'s `hue` prop, which sets `data-hue` on `<body>`. `Page` has no `hue` prop: it passes `page.hue ?? sections[section].hue` to `Layout`.

Its panels, accents, footer skyline and Open Graph card all print in it.

## A panel's hue

```
Does the panel stand for another catalog entry (a card linking to it)?
 ├── Yes → <Panel hue={entry.hue}> (EntryGrid and PanelCard do this for you)
 └── No  → leave hue off; it inherits the page's hue
```

A panel prints in the page's hue unless it stands for another catalog entry.

## New entries

New catalog entries take the next hue in menu order (red, blue, green, pink, purple, then red again), as in [src/lib/catalog.ts](../src/lib/catalog.ts). Keep small white labels (metric captions, `bg-hue` badges) off pink.
