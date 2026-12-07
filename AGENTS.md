# Git

- Write conventional commit messages.

## Development

Use Bun for dependencies and scripts, with tooling versions managed by mise.

Linting and formatting use Oxfmt and type-aware Oxlint, matching `~/jamiedavenport.me`. Run `bun run format` and `bun run lint` to check, or their `:fix` variants to apply fixes. Do not add Prettier or ESLint. Keep `.astro` template formatting consistent manually; Oxfmt does not support these files.

After changes, run `bun run format`, `bun run lint`, `bun run check`, `bun run tokens`, `bun run build`, `bun run links`, `bun run copy` and, if you changed anything rendered or the tests, `bun run test:e2e`.

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Writing

- Write as "we".
- Page titles are two sentences, one per line, each 24 characters or fewer and ending in a full stop, question mark or exclamation mark (`tests/page-titles.spec.ts`).
- Follow the copy rules in `DESIGN.md` ("Copy"). `bun run copy` checks the build for dashes, banned words and meta description length.

## Documentation

Before building or editing a page or component, read `DESIGN.md`: the tokens, hues, components and checks to use.

Design and copy feedback is general unless it names one page. When the owner asks for a change while looking at one page (heading colour, title length, panel depth, copy claims), apply it to every page and component with the same pattern, and write the rule into `DESIGN.md`.

Full documentation: https://docs.astro.build
