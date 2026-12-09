# Telemetry

How jxd.dev records page views, events and errors in Borough beside OpenPanel, and how to add an event or a view.

## What runs where

```text
Browser   src/lib/telemetry.ts   @boroughjs/web as jxd/web, started by Layout.astro in production
Worker    worker/index.ts        @boroughjs/server as jxd/server, Borough's route at /borough/*
Borough   .borough/              events, views and source map settings, sent with bh sync
```

The browser posts its records to `/borough/records` on our own domain. The Worker adds the visitor's country and browser, then sends them to Borough with the `BOROUGH_KEY` secret. OpenPanel runs beside it, unchanged.

- `run_worker_first` in `wrangler.jsonc` starts the Worker only for `/borough/*`. Every page and file is a static asset.
- `BOROUGH_ENV` is `production` in `wrangler.jsonc`, since Workers have no `NODE_ENV`.
- The key `jxd` in Borough holds only `records:send`, for `jxd` and the apps under it.

## What the browser records

Page views, errors, each `fetch`, and the events in `.borough/telemetry/events.proto`. `src/lib/telemetry.ts` sends the events from one click listener, so pages need no markup for them.

- `ContactClicked` with `booking` or `email`: a click on `site.bookingURL` or a `mailto:` link.
- `OutboundLinkClicked` with the host: a click or middle click on a link to another site.
- The visitor ID lives in `localStorage`. `src/lib/policystack.ts` discloses it on `/privacy/` and `/cookies/`.

## Add an event

```sh
bh generate
bh sync --app jxd
```

Add the message to `.borough/telemetry/events.proto`, run `bh generate`, and commit `src/telemetry/track.ts`. Then send the definitions with `bh sync`, before the code that sends the event ships, or Borough drops it.

- Never edit `src/telemetry/track.ts` by hand. `bun run telemetry` fails when it is out of date.
- Track from `src/lib/telemetry.ts` with `track.<event>()`.

## Add a view

```sh
bh sync --check --app jxd
bh telemetry views --app jxd
```

A view is a SQL file in `.borough/telemetry/views/`. `bun run deploy` sends it. Check it against Borough first with the commands above.

- Filter by `app = 'jxd/web'`, since a view reads every app.
- Visitors, sources, top pages, countries and devices come ready made: `bh telemetry view web/summary --app jxd`.

## Source maps

The build writes hidden source maps beside their scripts in `dist/_astro`. `bun run deploy` uploads them with `bh sync` for the commit in `BOROUGH_COMMIT`, so a browser error shows our own files and lines.

- `astro.config.mjs` sets the commit from `git rev-parse HEAD`, unless `BOROUGH_COMMIT` is set.
- `public/.assetsignore` keeps the `.map` files off the site.

## Run it locally

```sh
bun run build
bunx wrangler dev
bh telemetry tail --env local --app jxd
```

`wrangler dev` serves the build with the Worker, and reads the key from `.dev.vars` (gitignored), which also sets `BOROUGH_ENV=local`. Records from a laptop are filed as `local`, apart from production.

- `astro dev` never starts Borough, which runs only in the production build.
- Run `bunx wrangler types worker/worker-configuration.d.ts` after changing `wrangler.jsonc`.
- The browser tests answer `/borough/records` themselves, through `tests/support/fixtures.ts`.
