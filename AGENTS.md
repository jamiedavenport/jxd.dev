# Agent instructions

How to work in the jxd.dev repository: tooling, checks, copy and where the design rules live.

## Git

Commit and push directly to the `main` branch. Write conventional commit messages.

## Tooling

Use Bun for dependencies and scripts, with tooling versions managed by mise. `md` comes from the global mise config.

Linting and formatting use Oxfmt and type-aware Oxlint, matching `~/jamiedavenport.me`. Run `bun run format` and `bun run lint` to check, or their `:fix` variants to apply fixes.

- Do not add Prettier or ESLint.
- Keep `.astro` template formatting consistent manually; Oxfmt does not support these files.

## Checks

```sh
bun run format
bun run lint
bun run check
bun run tokens
bun run telemetry
bun run build
bun run links
bun run copy
md
```

Run these after every change. If you changed anything rendered or the tests, also run `bun run test:e2e`.

## Dev server

```sh
astro dev --background
```

Start the dev server in background mode. Manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

## Markdown

```sh
md rules
md --fix <path>
```

Every Markdown file follows the structure `md` checks, turned on by `md.toml`. Read `md rules` before writing Markdown, then format and check each file you change.

## Writing

Copy rules for every page. `bun run copy` checks the build for dashes, banned words and meta description length.

- Write as "we", in concise and direct copy.
- Never use em or en dashes.
- Page titles are two sentences, one per line, each 24 characters or fewer.
- Each title sentence ends in a full stop, question mark or exclamation mark (`tests/page-titles.spec.ts`).
- Follow the copy rules in `design/copy.md`.

## Design

Before building or editing a page or component, read `DESIGN.md`. It routes to the tokens, hues, components and checks to use.

Design and copy feedback is general unless it names one page. When the owner asks for a change while looking at one page, apply it to every page and component with the same pattern.

- Examples of such feedback: heading colour, title length, panel depth and copy claims.
- Write the rule into the matching file in `design/`.

## Astro

Read the [Astro documentation](https://docs.astro.build) for framework questions.

[//]: # "borough:start"

## When something breaks

This repo's programs record their requests, queries, errors and logs in Borough. When a test fails, something errors or crashes, or you are asked why something happened, look at the records with `bh` before guessing.

The `borough` skill, in `.agents/skills/borough/SKILL.md`, has the rules and the commands.

- After a local run: `bh telemetry tail --env local --trace last --app jxd`.
- For problems in every environment: `bh telemetry problems --env all --app jxd`.
- Records from a laptop are `local`, and every command shows `production` unless given `--env`.
- `bh agents install` wrote this section. Running it again replaces it.

[//]: # "borough:end"
