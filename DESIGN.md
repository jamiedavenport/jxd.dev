# Design system

The rules for building or editing pages on jxd.dev. A quiet off-white page in Allo, square corners, and colour only inside riso-printed panels and small accents.

## Where the rules live

```text
Topic                                        File
-------------------------------------------  ----------------------
Tokens, alpha steps, text and block colours  design/colour.md
The five hues, page and panel hues           design/hues.md
Type roles and heading rules                 design/type.md
Spacing scale, grids, measures, markers      design/layout.md
Durations, easing and reduced motion         design/motion.md
Focus rings, tap targets and stacking        design/focus.md
Which component, and each component's API    design/components.md
Tables in prose and yes or no icons          design/tables.md
Blog post lists on /blog/ and the homepage    design/blog.md
Cards, grids, rows, checklists and facts     design/cards.md
Icons, and how to add one                    design/icons.md
Voice, numbers, ranges, meta descriptions    design/copy.md
Adding a page, component or photo            design/adding.md
Everything that is never allowed             design/never.md
```

Read the file for the part you are building. Read `design/never.md` before finishing any page or component.

Every rule comes from the code. When these files and the code disagree, the code wins and the file needs fixing.

## Live references

The Open studio pages show the system live, read from the source at build time.

- `/studio/tokens/` ([tokens page](src/pages/studio/tokens.astro), [token source](src/lib/design-tokens.ts)): every colour, type role, spacing step and surface in use.
- `/studio/components/` ([components page](src/pages/studio/components.astro)): every component used in five or more files, live in a playground.
- Each playground shows the component beside controls for its options, with its props and use count.
- `/studio/icons/` ([icons page](src/pages/studio/icons.astro)): the icon set, its rules and the custom icons.
- `/studio/graphics/` ([graphics page](src/pages/studio/graphics.astro)): every drawing, ink, print treatment, photo, the skyline and share cards.

## Principles

| Rule                                                                                                                          | Why                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Square corners everywhere: buttons, panels, blocks, inputs, code, tags, badges and focus rings.                               | Matches the isometric line art and the engineering register. Rounded buttons were rejected.                                     |
| Red leads. Red is the default hue and the brand.                                                                              | It is the signature colour; other hues identify pages, they do not replace the brand.                                           |
| Colour lives in panels and small accents. The page itself stays paper and ink.                                                | A quiet page makes the colour panels read as images, not decoration.                                                            |
| Images are riso panels with isometric line drawings, built in code ([Panel.astro](src/components/Panel.astro)).               | They use the palette exactly and cost nothing to make. Photos only appear printed as duotones inside a collage panel.           |
| Allo is the only typeface. No monospace except code (code blocks, install commands, package names).                           | Mono labels were replaced by the `type-label` role.                                                                             |
| Sections are separated by space, not lines. Hairlines only between table rows, FAQ questions and the header and footer edges. | The site was too dense with borders.                                                                                            |
| No labels that only announce a section (no "01 / Services", no eyebrows). Headings say what the section is.                   | Labels stay only where they carry information: breadcrumbs, dates, prices, plan names, stat labels, step timings, client names. |
| Hover fades links to 70% opacity. Nothing changes colour on hover.                                                            | Decided in REBRAND.md section 8. The exceptions are the dropdown swatch and `Button`, whose fill lightens.                      |

Each rule and the reason it holds. The topic files apply them in detail.

## Checks

```sh
bun run lint
bun run format
bun run tokens
bun run check
bun run build
bun run links
bun run copy
bun run test:e2e
md
```

Run these before finishing. `bun run links`, `bun run copy` and `bun run test:e2e` read the build, so build first.

`bun run copy` and the browser tests are described in `docs/checks.md`. Install the browser once with `bunx playwright install chromium`.

- `bun run copy` fails on em and en dashes, banned words, retired claims and Cal.com links other than the booking link.
- It also fails on any reference to jamiedavenport.me, and on meta descriptions outside 120 to 160 characters or shared by two pages.
- The browser tests cover the header menus (mouse, touch, keyboard, reduced motion), the phone menu and horizontal scroll at 375px.
- They also cover menu descriptions at two lines, page titles at two short sentences on two lines, and the skip link.
- They also cover the contact page (a call and an email, no form) and tool pages (no star count under 5, code, the copy button).
- They also cover the 404 status, `_redirects` and the custom icon weights.
